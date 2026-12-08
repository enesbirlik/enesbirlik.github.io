/* Telemetry hand-over: a small rocker-bogie rover drives in along the top edge of the stat strip,
   takes a card from the stack on its deck for each empty slot, sets it in, and drives off.
   On the 2×2 layout it does the top row, drives off, and comes back along the row below.
   The default is plain visible cards: without JS, with reduced motion, or if the canvas is
   missing, nothing is hidden and nothing runs. */
(() => {
  const tele = document.querySelector(".telemetry");
  const stats = tele && tele.querySelector(".stats");
  const cards = stats ? [...stats.querySelectorAll(".stat")] : [];
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!cards.length || !ctx || !ctx.roundRect || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* The rover is drawn in its own units, origin at its centre on the floor line (y up is negative),
     then scaled by S onto the page. */
  const S = matchMedia("(max-width: 640px)").matches ? 0.95 : 1.3;
  const ABOVE = Math.ceil(104 * S); // canvas room above the strip: the gripper's highest reach (px)
  const SPEED = 520;              // driving, px/s
  const L = 38;                   // arm link length
  const WHEEL = 8;
  const TILE = { w: 22, h: 7 };   // a card, folded down for transport
  const ARM = { x: 22, y: -46 };  // shoulder
  const DECK = { x: -20, y: -42 };// centre of the card tray, on the body's top
  const REACH = 30;               // shoulder to slot centre when the rover stops
  const GRIP_DY = 7;              // wrist to the top of a held card
  const DEPTH = 14;               // how far (px) the card's top goes into its slot

  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (u) => u * u * u * (10 - 15 * u + 6 * u * u); // minimum-jerk, like a planned move
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // Joint angles (absolute, y down) that put the wrist at (dx, dy) from the shoulder, elbow up.
  function ik(dx, dy) {
    const d = Math.min(Math.hypot(dx, dy), 2 * L - 0.01);
    const phi = Math.atan2(dy, dx), al = Math.acos(d / (2 * L));
    const s = Math.sin(phi - al) < Math.sin(phi + al) ? -1 : 1;
    return [phi + s * al, phi - s * al];
  }
  // Moves are interpolated in joint space, as a real arm would, so the elbow never flips.
  const mixPose = (a, b, u) => [a[0] + wrap(b[0] - a[0]) * u, a[1] + wrap(b[1] - a[1]) * u];

  const tileTop = (k) => DECK.y - (k + 1) * (TILE.h + 1); // k-th card in the tray
  const REST = ik(24, -8);
  const ABOVE_SLOT = ik(REACH, -16 - ARM.y);
  const IN_SLOT = ik(REACH, DEPTH / S - GRIP_DY - ARM.y);
  const atDeck = (k, lift) => ik(DECK.x - ARM.x, tileTop(k) - GRIP_DY - lift - ARM.y);

  let W = 0, H = 0, slots = [], segs = [], t0 = 0, raf = 0;
  let lastX = null, lastT = 0, tilt = 0; // antenna spring

  // Layout position inside .telemetry. Unlike getBoundingClientRect this ignores transforms,
  // so the strip's scroll-reveal slide can't shift the plan.
  function offset(el) {
    let x = 0, y = 0;
    for (let e = el; e && e !== tele; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    return { x, y };
  }

  function measure() {
    W = tele.clientWidth;
    H = ABOVE + stats.offsetHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const top = offset(stats).y;
    canvas.style.top = `${top - ABOVE}px`;
    canvas.style.height = `${H}px`;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    // each slot's centre x, and the line the rover drives on to reach it (the card's top edge)
    slots = cards.map((c) => {
      const o = offset(c);
      return { x: o.x + c.offsetWidth / 2, y: o.y - top + ABOVE };
    });
  }

  // The whole run as a list of segments: each eases the rover's x (page px), the arm pose and the jaws.
  function plan() {
    const out = [], start = -60 * S, away = W + 70 * S;
    let x = start, y = slots[0].y, pose = REST, grip = 0;
    const add = (dur, to = {}) => {
      const next = { x: to.x ?? x, y, pose: to.pose ?? pose, grip: to.grip ?? grip };
      out.push({ dur, from: { x, y, pose, grip }, to: next, ev: to.ev });
      ({ x, pose, grip } = next);
    };
    slots.forEach((slot, i) => {
      if (slot.y !== y) { // next row: drive off, come back in from the left one lane down
        add(clamp((away - x) / SPEED, 0.6, 2.5), { x: away });
        x = start; y = slot.y;
      }
      const stop = slot.x - (REACH + ARM.x) * S, k = cards.length - 1 - i; // top of the stack
      add(clamp(Math.abs(stop - x) / SPEED, 0.5, 1.5), { x: stop });
      add(0.34, { pose: atDeck(k, 12) });
      add(0.16, { pose: atDeck(k, 0) });
      add(0.12, { grip: 1, ev: ["grab", i] });
      add(0.18, { pose: atDeck(k, 12) });
      add(0.42, { pose: ABOVE_SLOT });
      add(0.22, { pose: IN_SLOT });
      add(0.1, { grip: 0, ev: ["drop", i] });
      add(0.15, { pose: ABOVE_SLOT });
      add(0.24, { pose: REST });
    });
    add(clamp((away - x) / SPEED, 0.6, 2.5), { x: away });
    let t = 0;
    for (const s of out) { s.t0 = t; t += s.dur; }
    return out;
  }

  /* ---------- Drawing (blueprint look: panel fill, cyan lines, green joints) ---------- */
  let C = {};
  function path(...pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.stroke();
  }
  function disc(x, y, r, fill, stroke) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function box(x, y, w, h, r = 2) {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = C.panel2; ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.stroke();
  }
  function tile(x, y) { // top-left corner
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.roundRect(x, y, TILE.w, TILE.h, 1.2);
    ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.green; ctx.stroke();
    path(x + 3.5, y + TILE.h / 2, x + 10, y + TILE.h / 2);
    disc(x + TILE.w - 4, y + TILE.h / 2, 0.9, C.green);
  }
  function wheel(x, roll) {
    ctx.lineWidth = 1.3;
    disc(x, -WHEEL, WHEEL, C.panel2, C.cyan);
    disc(x, -WHEEL, WHEEL - 3, null, C.cyan);
    for (let j = 0; j < 8; j++) { // tread lugs
      const a = roll + j * Math.PI / 4;
      path(x + Math.cos(a) * (WHEEL - 3), -WHEEL + Math.sin(a) * (WHEEL - 3), x + Math.cos(a) * WHEEL, -WHEEL + Math.sin(a) * WHEEL);
    }
    disc(x, -WHEEL, 1.6, C.panel2, C.cyan);
  }
  // A link drawn as a hollow bar, a joint as a servo horn that turns with it.
  function link(a, b) {
    ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; path(a.x, a.y, b.x, b.y);
    ctx.lineWidth = 3.4; ctx.strokeStyle = C.panel2; path(a.x, a.y, b.x, b.y);
  }
  function joint(p, r, angle) {
    ctx.lineWidth = 1.4;
    disc(p.x, p.y, r, C.panel2, C.green);
    ctx.strokeStyle = C.green;
    path(p.x - Math.cos(angle) * (r - 1.5), p.y - Math.sin(angle) * (r - 1.5), p.x + Math.cos(angle) * (r - 1.5), p.y + Math.sin(angle) * (r - 1.5));
  }

  function drawRover(time, pose, grip, held, onDeck, moving) {
    const bob = moving ? Math.sin(time * 22) * 0.5 : 0;

    // rocker-bogie: rocker from the rear wheel to the body pivot and on to the bogie pivot,
    // bogie across the middle and front wheels
    const roll = lastX / S / WHEEL;
    for (const wx of [-26, 0, 26]) wheel(wx, roll);
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2;
    path(-26, -WHEEL, -8, -24 + bob, 14, -16);
    path(0, -WHEEL, 14, -16, 26, -WHEEL);
    ctx.lineWidth = 1.2;
    disc(-8, -24 + bob, 2.2, C.panel2, C.cyan);
    disc(14, -16, 2, C.panel2, C.cyan);

    ctx.save();
    ctx.translate(0, bob);

    // body: panel seam, vents, bolts, status LED (amber while carrying)
    ctx.lineWidth = 1.4;
    box(-34, -42, 68, 16, 3);
    ctx.lineWidth = 0.9; ctx.strokeStyle = C.cyan;
    path(6, -40, 6, -28);
    for (const vx of [11, 14, 17]) path(vx, -38, vx, -30);
    for (const [bx, by] of [[-31, -39], [31, -39], [-31, -29], [31, -29]]) disc(bx, by, 0.8, C.cyan);
    ctx.globalAlpha = Math.sin(time * 5) > -0.3 ? 1 : 0.25;
    disc(-26, -34, 1.7, held ? C.amber : C.green);
    ctx.globalAlpha = 1;

    // card tray with side rails
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 1.3;
    path(DECK.x - TILE.w / 2 - 2, DECK.y - 10, DECK.x - TILE.w / 2 - 2, DECK.y, DECK.x + TILE.w / 2 + 2, DECK.y, DECK.x + TILE.w / 2 + 2, DECK.y - 10);
    for (let k = 0; k < onDeck; k++) tile(DECK.x - TILE.w / 2, tileTop(k));

    // antenna, springing back as the rover speeds up and stops
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 1;
    const ax = 31 + Math.sin(tilt) * 20, ay = -42 - Math.cos(tilt) * 20;
    ctx.beginPath(); ctx.moveTo(31, -42); ctx.quadraticCurveTo(31, -52, ax, ay); ctx.stroke();
    disc(ax, ay, 1.5, C.panel2, C.green);

    // arm
    const b = { x: ARM.x, y: ARM.y };
    const e = { x: b.x + Math.cos(pose[0]) * L, y: b.y + Math.sin(pose[0]) * L };
    const w = { x: e.x + Math.cos(pose[1]) * L, y: e.y + Math.sin(pose[1]) * L };

    // camera mast; the head turns to watch the gripper
    ctx.lineWidth = 1.4; ctx.strokeStyle = C.cyan;
    path(1, -42, 1, -60); path(3, -42, 3, -60);
    const look = Math.atan2(w.y + 65, w.x - 2);
    box(-5, -69, 14, 8, 2);
    disc(2 + Math.cos(look) * 3.5, -65 + Math.sin(look) * 1.6, 2, C.panel, C.green);

    box(ARM.x - 7, -48, 14, 6, 2); // shoulder servo
    link(b, e);
    link(e, w);

    // wrist servo, then a parallel gripper whose fingertips curl under the card
    const gap = lerp(TILE.w / 2 + 4, TILE.w / 2 + 1.4, grip);
    ctx.lineWidth = 1.2;
    box(w.x - 4, w.y + 1, 8, 4, 1);
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 1.6;
    path(w.x - gap, w.y + 5, w.x + gap, w.y + 5);
    for (const sgn of [-1, 1]) path(w.x + sgn * gap, w.y + 5, w.x + sgn * gap, w.y + 15, w.x + sgn * (gap - 2.2), w.y + 16.5);
    if (held) tile(w.x - TILE.w / 2, w.y + GRIP_DY);

    joint(b, 4.2, pose[0]);
    joint(e, 3.6, pose[1]);
    joint(w, 2.8, pose[1]);
    ctx.restore();
  }

  function draw(time, x, y, pose, grip, held, onDeck) {
    C = { cyan: css("--cyan"), green: css("--green"), amber: css("--amber"), panel: css("--panel"), panel2: css("--panel-2"), faint: css("--text-faint") };
    const dpr = canvas.width / W;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = ctx.lineJoin = "round";

    // track: the strip's top edge, carried on across the page as a dashed line
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1; ctx.setLineDash([4, 6]);
    path(0, y, W, y);
    ctx.setLineDash([]);

    // antenna spring: leans against the change in speed, then settles
    const dt = Math.max(time - lastT, 1e-3);
    const v = lastX === null ? 0 : (x - lastX) / dt;
    const moving = Math.abs(v) > 5;
    tilt += (clamp(-v / 1400, -0.45, 0.45) - tilt) * Math.min(1, dt * 7);
    lastX = x; lastT = time;

    ctx.translate(x, y);
    ctx.scale(S, S);
    drawRover(time, pose, grip, held, onDeck, moving);
  }

  /* ---------- Run ---------- */
  function frame(now) {
    const t = (now - t0) / 1000;
    let held = false, onDeck = cards.length, seg = segs[segs.length - 1];
    for (const s of segs) {
      if (s.ev && t >= s.t0 + s.dur) {
        const [type, i] = s.ev;
        if (type === "grab") { onDeck--; held = true; }
        if (type === "drop") { held = false; cards[i].classList.add("is-landed"); }
      }
      if (t >= s.t0 && t < s.t0 + s.dur) seg = s;
    }
    const u = ease(clamp((t - seg.t0) / seg.dur, 0, 1));
    const { from: a, to: z } = seg;
    try {
      draw(t, lerp(a.x, z.x, u), a.y, mixPose(a.pose, z.pose, u), lerp(a.grip, z.grip, u), held, onDeck);
    } catch (err) {
      console.warn("rover:", err);
      return finish(); // never leave the cards hidden
    }
    if (t < seg.t0 + seg.dur || seg !== segs[segs.length - 1]) raf = requestAnimationFrame(frame);
    else finish();
  }

  // Only a width change moves the slots; a phone's URL bar showing or hiding does not.
  function onResize() {
    if (tele.clientWidth !== W) finish();
  }

  function finish() {
    cancelAnimationFrame(raf);
    removeEventListener("resize", onResize);
    cards.forEach((c) => c.classList.add("is-landed"));
    stats.classList.remove("is-awaiting");
    canvas.remove();
  }

  function start() {
    canvas.className = "rover";
    canvas.setAttribute("aria-hidden", "true");
    tele.appendChild(canvas);
    measure();
    segs = plan();
    addEventListener("resize", onResize); // the layout moved under the plan: just show the cards
    t0 = performance.now();
    raf = requestAnimationFrame(frame);
  }

  stats.classList.add("is-awaiting");
  new IntersectionObserver(([entry], obs) => {
    if (!entry.isIntersecting) return;
    obs.disconnect();
    setTimeout(start, 400); // let the strip's own scroll-reveal settle first
  }, { threshold: 0.6 }).observe(stats);
})();
