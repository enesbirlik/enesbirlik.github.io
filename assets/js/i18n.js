/* Turkish translations, keyed by the exact (whitespace-normalized) English text in index.html.
   To add a translation: copy the English text node verbatim as the key. */
window.I18N_TR = {
  // Nav & hero
  "Skip to content": "İçeriğe geç",
  "now": "şimdi",
  "projects": "projeler",
  "experience": "deneyim",
  "skills": "yetenekler",
  "awards": "ödüller",
  "contact": "iletişim",
  "Resume": "CV",
  "Turkey": "Türkiye",
  "status: building": "durum: geliştiriyor",
  "Robotics Software Engineer": "Robotik Yazılım Mühendisi",
  "Navigation": "Navigasyon",
  "Motion Planning": "Hareket Planlama",
  "Embodied AI": "Embodied AI",
  "I build autonomous robots that work": "Sadece simülasyonda değil,",
  "in the field, not just in simulation": "sahada çalışan",
  ": localization, navigation, motion planning, and the embedded systems underneath them. I led a 35+ person team through the European Rover Challenge, won 1st place at TEKNOFEST in 2024 and mentored the 2025 winners.":
    " otonom robotlar geliştiriyorum: lokalizasyon, navigasyon, hareket planlama ve bunların altındaki gömülü sistemler. European Rover Challenge'da 35+ kişilik bir takımı yönettim, TEKNOFEST'te 2024'te birincilik kazandım, 2025'te birinci olan takıma mentorluk yaptım.",
  "See my projects": "Projelerimi gör",
  "Type": "Komutlar için",
  "to see available commands.": "yazın.",
  "try:": "dene:",
  "autocompletes,": "tamamlar,",
  "recalls history": "geçmişi getirir",

  // Telemetry
  "ROS / ROS2 on real robots": "gerçek robotlarda ROS / ROS2",
  "4+ yrs": "4+ yıl",
  "2× 1st": "2× birinci",
  "4 placements in total": "toplam 4 derece",
  "engineers led at KOU ROVER": "KOU ROVER'da yönetilen mühendis",

  // Now building
  "Now Building": "Şu An Geliştirdiğim",
  "In progress": "Devam ediyor",
  "Personal project · 2026": "Kişisel proje · 2026",
  "SO-101 Follower Arm × ROS2 × Embodied AI": "SO-101 Follower Kol × ROS2 × Embodied AI",
  "Building an SO-101 follower arm from scratch and bringing it into ROS 2 through a C++ ros2_control interface. The real goal is hybrid manipulation: classical kinematics and MoveIt handle the easy part quickly, a learned policy (VLA) takes over the precise part, a Behavior Tree orchestrates the two, and I measure the difference.":
    "SO-101 follower kolunu sıfırdan kurup C++ ros2_control arayüzüyle ROS 2'ye bağlıyorum. Asıl hedef hibrit manipülasyon: basit kısmı klasik kinematik ve MoveIt hızlıca çözsün, hassas kısmı öğrenilmiş bir politika (VLA) üstlensin, ikisini bir Behavior Tree orkestre etsin ve farkı ölçeyim.",
  // Roadmap steps are translated in data/roadmap.json, not here
  "progress": "ilerleme",
  "SO-101 digital twin · drag to rotate": "SO-101 dijital ikizi · döndürmek için sürükle",
  "read the full story →": "tüm hikâyeyi oku →",
  "Read the story": "Hikâyesini oku",
  "research question": "araştırma sorusu",
  "When should control pass from a classical planner to a learned policy, and how does that handover change success rate and task time?":
    "Kontrol klasik bir planlayıcıdan öğrenilmiş bir politikaya ne zaman devredilmeli, ve bu devir başarı oranını ve görev süresini nasıl etkiler?",
  "10 entries": "10 kayıt",
  "Open the repo": "Repoyu aç",
  "Full devlog": "Tüm günlük",
  "Photos, videos and the ROS 2 code are in the repo.": "Fotoğraflar, videolar ve ROS 2 kodu repoda.",
  "FIG. 00: SO-101 FOLLOWER": "ŞEKİL 00: SO-101 FOLLOWER",

  // Projects
  "Featured Projects": "Öne Çıkan Projeler",
  "Robots that went from simulation to the field: rovers, manipulators and control rigs.":
    "Simülasyondan sahaya çıkan robotlar: rover'lar, manipülatörler ve kontrol düzenekleri.",
  "Autonomous Mobile Robot Platform": "Otonom Mobil Robot Platformu",
  "Full-stack autonomous navigation": "Uçtan uca otonom navigasyon",
  "Localization & perception pipeline fusing IMU + GPS + LiDAR + ZED2 stereo camera.":
    "IMU + GPS + LiDAR + ZED2 stereo kamerayı birleştiren lokalizasyon ve algılama hattı.",
  "Nav2 + AMCL navigation; mapping with SLAM Toolbox, RTAB-Map and RPLidar scan matching.":
    "Nav2 + AMCL navigasyon; SLAM Toolbox, RTAB-Map ve RPLidar tarama eşleştirme ile haritalama.",
  "Lane detection and a decision state machine for autonomous missions.":
    "Otonom görevler için şerit tespiti ve karar durum makinesi.",
  "Custom Gazebo + Blender sim worlds, remote-ops UI, field testing & electronics assembly.":
    "Özel Gazebo + Blender simülasyon ortamları, uzaktan operasyon arayüzü, saha testi ve elektronik montajı.",
  "Sensor Fusion": "Sensör Füzyonu",
  "Modular 6-DOF Robotic Arm": "Modüler 6-DOF Robotik Kol",
  "ROS2 + MoveIt2 manipulation for ERC missions": "ERC görevleri için ROS2 + MoveIt2 manipülasyon",
  "Full Gazebo simulation with a hardware interface layer via": "Donanım arayüz katmanı dahil tam Gazebo simülasyonu:",
  "Inverse kinematics & motion planning with MoveIt2; joystick teleop over a ROS2 command layer.":
    "MoveIt2 ile ters kinematik ve hareket planlama; ROS2 komut katmanı üzerinden joystick teleoperasyonu.",
  "Camera-based object detection and filtering for mission tasks.":
    "Görevler için kamera tabanlı nesne algılama ve filtreleme.",
  "Real-time digital twin (RViz / MoveIt GUI) for field debugging.":
    "Saha hata ayıklama için gerçek zamanlı dijital ikiz (RViz / MoveIt GUI).",
  "Personal project": "Kişisel proje",
  "Hand-Tracking Robot Arm Control": "El Takibi ile Robot Kol Kontrolü",
  "MuJoCo + computer vision teleoperation": "MuJoCo + bilgisayarla görü ile teleoperasyon",
  "Simulated the ALOHA robotic arm in MuJoCo for motion planning and control research.":
    "Hareket planlama ve kontrol araştırması için ALOHA robot kolu MuJoCo'da simüle edildi.",
  "Real-time camera-based hand tracking drives the joint commands.":
    "Kamera tabanlı gerçek zamanlı el takibi eklem komutlarını yönlendiriyor.",
  "Hand-pose keypoints mapped to joint angles, giving intuitive teleop with no physical controller.":
    "El poz noktaları eklem açılarıyla eşleştirildi; fiziksel kontrolör olmadan sezgisel teleoperasyon.",
  "Computer Vision": "Bilgisayarla Görü",
  "Teleoperation": "Teleoperasyon",
  "ROS2–MATLAB Cart-Pole Control": "ROS2–MATLAB Ters Sarkaç Kontrolü",
  "Hybrid control for inverted-pendulum stabilization": "Ters sarkaç dengeleme için hibrit kontrol",
  "ROS2 hardware interface and actuator communication for a real cart-pole rig.":
    "Gerçek bir ters sarkaç düzeneği için ROS2 donanım arayüzü ve aktüatör haberleşmesi.",
  "Implemented and compared PID, LQR and Fuzzy controllers in MATLAB and Python.":
    "MATLAB ve Python'da PID, LQR ve Fuzzy kontrolörler uygulandı ve karşılaştırıldı.",
  "Real-time closed-loop ROS2 ↔ MATLAB interoperability.":
    "Gerçek zamanlı kapalı döngü ROS2 ↔ MATLAB birlikte çalışabilirliği.",
  "Fuzzy Control": "Bulanık Kontrol",
  "ROS 2, URDF/Xacro, embedded micro-ROS and Nav2/MoveIt 2 tooling for Claude Code: AI-assisted robotics development.":
    "Claude Code için ROS 2, URDF/Xacro, gömülü micro-ROS ve Nav2/MoveIt 2 araçları: yapay zekâ destekli robotik geliştirme.",
  "AI tooling": "YZ araçları",
  "Celestial Tracker": "Gök Cismi Takipçisi",
  "A laser-pointer device that points at celestial objects, built with a PIC16F877A, an ESP32 and a Python web server.":
    "Gök cisimlerini lazerle gösteren bir cihaz; PIC16F877A, ESP32 ve Python web sunucusu ile geliştirildi.",

  // Experience
  "Experience": "Deneyim",
  "R&D Software Engineer": "Ar-Ge Yazılım Mühendisi",
  "Active": "Aktif",
  "Sep 2026 – Present": "Eyl 2026 – Günümüz",
  "Software Engineer Intern": "Yazılım Mühendisi Stajyeri",
  "Jul 2025 – Aug 2025": "Tem 2025 – Ağu 2025",
  "Jul 2024 – Aug 2024": "Tem 2024 – Ağu 2024",
  "I build the software, touchscreen interfaces and test tools of STM32-based industrial machines, and verify every feature on the hardware.": "STM32 tabanlı endüstriyel makinelerin yazılımını, dokunmatik arayüzlerini ve test araçlarını geliştiriyor, her özelliği donanım üzerinde doğruluyorum.",
  "Built cross-platform C++ applications and Qt interfaces for robotic systems, down to the serial link with the hardware.": "Robotik sistemler için çapraz platform C++ uygulamaları ve Qt arayüzleri geliştirdim, donanımla seri haberleşme dahil.",
  "Team Member → Software Lead → Team Leader": "Ekip Üyesi → Yazılım Lideri → Takım Lideri",
  "Oct 2021 – Jun 2025": "Eki 2021 – Haz 2025",
  "team website ↗": "takımın sitesi ↗",
  "Joined as a team member working on SLAM and simulation, then led the software team through its ROS2 navigation stack. As team leader I ran a 35+ person team and its field tests for the European Rover Challenge.": "SLAM ve simülasyon üzerinde çalışan bir ekip üyesi olarak başladım, sonra ROS2 navigasyon yığınını geliştiren yazılım ekibine liderlik ettim. Takım lideri olarak European Rover Challenge için 35+ kişilik takımı ve saha testlerini yönettim.",
  "Built WPF interfaces and LiDAR visualization tools in C# for industrial mobile robots.": "Endüstriyel mobil robotlar için C# ile WPF arayüzleri ve LiDAR görselleştirme araçları geliştirdim.",
  "The full history is in": "Tüm geçmişim",
  "my CV": "CV'mde",

  // Skills
  "Tech Stack": "Teknoloji Yığını",
  "Languages": "Programlama Dilleri",
  "Turkish": "Türkçe",
  "native": "ana dil",
  "English": "İngilizce",
  "upper-intermediate (B2)": "üst-orta seviye (B2)",
  "Robotics": "Robotik",
  "Embedded": "Gömülü",
  "Simulation & UI": "Simülasyon & Arayüz",
  "Tools": "Araçlar",

  // Footer note
  "Anonymous visit counts, no cookies": "Anonim ziyaret sayımı, çerez yok",

  // Awards
  "Awards & Research": "Ödüller & Araştırma",
  "1st": "1.",
  "TEKNOFEST: Digital Technologies in Industry": "TEKNOFEST: Sanayide Dijital Teknolojiler",
  "National robotics competition at Türkiye's largest technology festival.":
    "Türkiye'nin en büyük teknoloji festivalinde ulusal robotik yarışması.",
  "1st · 2024": "Birincilik · 2024",
  "1st · 2025 (mentor)": "Birincilik · 2025 (mentor)",
  "3rd · 2022": "Üçüncülük · 2022",
  "6th · 2023": "Altıncılık · 2023",
  "International participant with the KOU ROVER team.": "KOU ROVER takımıyla uluslararası katılımcı.",
  "R&D": "Ar-Ge",
  "TÜBİTAK 2209-A Research Grants": "TÜBİTAK 2209-A Araştırma Projeleri",
  "Project team member: Humanoid Robot Development · 6-DOF Robotic Arm Development.":
    "Proje ekip üyesi: İnsansı Robot Geliştirme · 6 Eksenli Robotik Kol Geliştirme.",

  // Education & contact
  "Education": "Eğitim",
  "B.Sc. Mechatronics Engineering": "Mekatronik Mühendisliği Lisans",
  "Kocaeli University": "Kocaeli Üniversitesi",
  "GPA": "GNO",
  "Military Service": "Askerlik",
  "Turkish Armed Forces": "Türk Silahlı Kuvvetleri",
  "[✓] completed": "[✓] tamamlandı",
  "Let's build something that moves.": "Hareket eden bir şeyler inşa edelim.",
  "Open to robotics software, autonomy and embodied-AI roles. My inbox is the fastest way to reach me.":
    "Robotik yazılım, otonomi ve embodied-AI pozisyonlarına açığım. Bana ulaşmanın en hızlı yolu e-posta.",
  "Email me": "E-posta gönder",
  "Resume (PDF)": "CV (PDF)",
  "Building robots that perceive, decide, and move.": "Algılayan, karar veren ve hareket eden robotlar geliştiriyorum."
};
