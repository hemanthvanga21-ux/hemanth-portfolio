export const portfolioData = {
  name: 'Vanga Hemanth Reddy',
  role: 'Embedded Systems & IoT Engineer',
  email: 'hemanthvanga21@gmail.com',
  phone: '+91 6303505893',
  location: 'Hyderabad, Telangana, India',
  resumePath: '/resume.pdf',
  profilePath: '/profile.png',
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/hemanthvanga21-ux', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vanga-hemanth-reddy-126aa72a4/', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:hemanthvanga21@gmail.com', icon: 'mail' },
    { label: 'Phone', href: 'tel:+916303505893', icon: 'phone' }
  ],
  education: [
    {
      degree: 'B.Tech in Electronics & Communication Engineering',
      school: 'Vignana Bharathi Institute of Technology',
      location: 'Hyderabad',
      period: '2023–2027',
      result: 'CGPA: 7.8'
    },
    {
      degree: 'Intermediate (MPC)',
      school: 'Sri Gayatri Junior College',
      location: 'Hyderabad',
      period: '2021–2023',
      result: '96% · 9.6 CGPA'
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      school: 'Vikas High School',
      location: '',
      period: '2021',
      result: 'CGPA: 10.0'
    }
  ],
  highlights: [
    { value: '100%', label: 'Internship Score' },
    { value: '12', label: 'Microchip Certs' },
    { value: '2', label: 'Flagship IoT Systems' },
    { value: '1', label: 'IEEE/Intl Conference Paper' }
  ],
  projects: [
    {
      number: '01',
      title: 'Park Sync — IoT Smart Car Parking System',
      category: 'Major Project · 2026',
      status: 'Live Web App + Hardware Schematic',
      statusType: 'cyan',
      summary: 'Staged IoT smart parking management platform combining a live cloud web dashboard with a multi-factor ESP32 hardware architecture.',
      highlights: [
        'Deployed a GitHub Pages web application synced in real time with Firebase Realtime Database for live bay tracking, slot booking, 6-digit OTP generation, fee calculation, and User/Admin dashboards.',
        'Designed ESP32 (WROOM-32D) hardware architecture and custom KiCad schematics integrating SIM800L GSM SMS OTPs, MFRC522 RFID exit verification, a 4×4 keypad, and IR wrong-slot sensors.'
      ],
      technologies: ['ESP32', 'Firebase Realtime DB', 'JavaScript', 'KiCad', 'SIM800L GSM', 'MFRC522 RFID', 'IR Sensors'],
      link: 'https://github.com/hemanthvanga21-ux/parksync',
      linkLabel: 'View Project / Live Demo'
    },
    {
      number: '02',
      title: 'Automatic Smart Ration Material Distribution System',
      category: 'Mini Project · 2025–2026',
      status: 'Validated Hardware Prototype & Published Paper',
      statusType: 'success',
      summary: 'Working physical hardware prototype automating transparent ration dispensing with three-stage multi-factor authentication and real-time weight cutoffs.',
      highlights: [
        'Built on Arduino UNO (ATmega328P), integrating MFRC522 RFID, R307 biometric fingerprint sensor, and SIM800L GSM OTP verification.',
        'Interfaced a 5 kg load cell with an HX711 amplifier for direct weight-based dispensing cutoffs (no DC motors), paired with 16×2 I2C LCD prompts, buzzer fault alerts, and automated SMS receipts.',
        'Verified via Proteus simulation, full BOM, and wooden testbed prototype; presented peer-reviewed conference paper AEDC 2026, Paper ID AEDC-2026_802.'
      ],
      technologies: ['ATmega328P', 'Embedded C', 'MFRC522 RFID', 'R307 Fingerprint', 'SIM800L GSM', 'HX711 Load Cell', 'Proteus'],
      link: 'https://github.com/hemanthvanga21-ux/smart-ration-distribution-system',
      linkLabel: 'GitHub Repository'
    }
  ],
  experience: [
    {
      kind: 'Internship',
      title: 'Microchip Embedded System Developer Intern (Virtual)',
      organization: 'EduSkills Foundation & AICTE · Cohort 19',
      date: 'Oct 2026 – Nov 2026',
      detail: 'Grade O (50/50 – 100%) and 12 Microchip University certifications. Programmed PIC16 and dsPIC in MPLAB X IDE and MCC, and studied FSMs, BLE, IoT Security, and Azure Cloud.'
    },
    {
      kind: 'Conference Paper Presented',
      title: '“Smart Ration Material Distribution Using Three or Two Authentication Stages”',
      organization: 'Hinweis International Online Conference · AEDC 2026',
      date: 'Paper ID: AEDC-2026_802',
      detail: 'Presented research on a secure, transparent ration distribution system using multi-stage authentication and weight-based cutoff control.'
    },
    {
      kind: 'Certifications',
      title: 'Microchip University & Cisco Networking Academy',
      organization: '12 Microchip University Certifications · Programming Essentials in C',
      date: 'Embedded Systems · Programming',
      detail: 'Certifications span PIC16, MPLAB X IDE, Advanced Embedded C, IoT Security, and Azure Cloud, plus Programming Essentials in C from Cisco Networking Academy.'
    }
  ],
  skills: [
    {
      title: 'Programming & HDL',
      icon: 'code',
      items: ['C', 'Embedded C', 'C++', 'Python', 'Verilog', 'VHDL', '8086 Assembly', 'HTML / CSS / JS']
    },
    {
      title: 'Embedded & IoT',
      icon: 'cpu',
      items: ['PIC16', 'dsPIC', 'ESP32', 'ATmega328P', 'MFRC522 RFID', 'SIM800L GSM', 'HX711', 'R307 Fingerprint', 'UART', 'I2C', 'SPI', 'BLE']
    },
    {
      title: 'EDA & Tools',
      icon: 'layers',
      items: ['MPLAB X IDE', 'KiCad', 'Cadence Virtuoso', 'Vivado', 'Multisim', 'MATLAB', 'Firebase', 'Git / GitHub', 'Linux / WSL']
    }
  ]
};
