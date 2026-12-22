export type Lang = 'en' | 'id';

export type ProjectCategory = 'software-ai' | 'game-3d' | 'hardware-iot' | 'media-design';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface ProjectLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: LocalizedText;
  year: string;
  role: LocalizedText;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  summary: LocalizedText;
  concept: LocalizedText;
  execution: LocalizedText;
  takeaway: LocalizedText;
  tools: string[];
  evidence?: LocalizedText;
  links: ProjectLink[];
  linkNote?: LocalizedText;
  cover: ProjectImage;
  gallery: ProjectImage[];
}

export interface PhilosophyItem {
  num: string;
  lead: LocalizedText;
  body: LocalizedText;
}

export interface JourneyStep {
  year: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface StatItem {
  num: string;
  label: LocalizedText;
}

export const PROFILE = {
  name: 'Muhammad Nabil Fikri',
  portraitSrc: '/images/hero-portrait.webp',
  university: {
    en: 'Universitas Negeri Semarang',
    id: 'Universitas Negeri Semarang',
  },
  instagramUrl: 'https://www.instagram.com/withnbil/',
  instagramDisplay: '@withnbil',
  email: 'nabilfikri2209@gmail.com',
  emailHref: 'mailto:nabilfikri2209@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nabilfikrii',
  linkedinDisplay: 'linkedin.com/in/nabilfikrii',
  githubUrl: 'https://github.com/justmabion',
  githubDisplay: 'github.com/justmabion',
  location: 'Semarang, Indonesia',
} as const;

export const ABOUT_STATS: StatItem[] = [
  {
    num: '6',
    label: {
      en: 'Projects',
      id: 'Proyek',
    },
  },
  {
    num: '2',
    label: {
      en: 'Awards',
      id: 'Penghargaan',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'burjo-mang-kusnadi',
    index: '01',
    title: {
      en: 'Digital Ordering Website: Burjo Mang Kusnadi',
      id: 'Website Pemesanan Digital: Burjo Mang Kusnadi',
    },
    year: '2026',
    role: {
      en: 'Web Developer',
      id: 'Web Developer',
    },
    category: 'software-ai',
    categoryLabel: {
      en: 'Software & Web',
      id: 'Web & Sistem',
    },
    summary: {
      en: 'Full-stack restaurant ordering and management web app connecting customer QR ordering, 3D seat selection, kitchen queues, and owner sales reports.',
      id: 'Aplikasi web pemesanan dan manajemen restoran yang menyatukan pesan lewat QR meja, pilih kursi 3D, antrean dapur, dan laporan penjualan pemilik.',
    },
    concept: {
      en: 'Website digital ordering and management information system for Burjo Mang Kusnadi, connecting customer ordering, restaurant staff operations, and owner analytics within one web application.',
      id: 'Aplikasi web pemesanan digital dan sistem manajemen untuk Burjo Mang Kusnadi yang menyatukan alur pesan pelanggan, operasional staf, dan laporan pemilik dalam satu aplikasi.',
    },
    execution: {
      en: 'Supports table-based QR ordering and pre-orders, an interactive 3D seat selector, live order tracking, and QRIS sandbox payments. Staff manage kitchen queues, cashier orders, and menu availability, while owners monitor sales, update menus, and generate reports.',
      id: 'Pelanggan bisa memesan lewat QR meja atau pre-order, memilih kursi secara 3D, memantau status pesanan secara real-time, dan mencoba pembayaran QRIS sandbox. Staf mengatur antrean dapur, kasir, serta stok menu, sementara pemilik memantau penjualan, mengubah menu, dan membuat laporan.',
    },
    takeaway: {
      en: 'Built with HTML, CSS, JavaScript, Node.js, and SQLite, using Server-Sent Events for live updates and Three.js for seating visualization to simplify daily restaurant workflows.',
      id: 'Dibangun menggunakan HTML, CSS, JavaScript, Node.js, dan SQLite, dengan Server-Sent Events untuk update real-time serta Three.js untuk denah kursi 3D agar alur operasional restoran lebih praktis.',
    },
    tools: ['Node.js', 'SQLite', 'Three.js', 'SSE', 'HTML/CSS/JS'],
    links: [
      {
        label: {
          en: 'GitHub Repository',
          id: 'Lihat di GitHub',
        },
        url: 'https://github.com/justmabion/webSIM',
      },
    ],
    cover: {
      src: '/images/projects/burjo-overview.webp',
      width: 1331,
      height: 853,
      caption: {
        en: 'Desktop ordering interface, 3D seat selector, staff queue panel, owner sales summary, and mobile QR menu.',
        id: 'Tampilan menu desktop, pilihan kursi 3D, antrean staf, ringkasan penjualan pemilik, dan menu QR di HP.',
      },
      alt: {
        en: 'Screens from Burjo Mang Kusnadi web application showing menu list, 3D seating map, live order tracking, kitchen queue, owner dashboard, and mobile QR menu.',
        id: 'Screenshot aplikasi web Burjo Mang Kusnadi: daftar menu, denah kursi 3D, status pesanan, antrean dapur, dashboard pemilik, dan tampilan mobile.',
      },
    },
    gallery: [
      {
        src: '/images/projects/burjo-overview.webp',
        width: 1331,
        height: 853,
        caption: {
          en: 'System overview across customer, staff, owner, and mobile views.',
          id: 'Tampilan menyeluruh untuk pelanggan, staf, pemilik, dan versi mobile.',
        },
        alt: {
          en: 'Overview of desktop and mobile views for Burjo Mang Kusnadi ordering system.',
          id: 'Tampilan desktop dan mobile sistem pemesanan Burjo Mang Kusnadi.',
        },
      },
      {
        src: '/images/projects/burjo-desktop-3d.webp',
        width: 881,
        height: 290,
        caption: {
          en: 'Desktop menu catalog and interactive Three.js 3D seat selector modal.',
          id: 'Daftar menu desktop dan modal pilih tempat duduk 3D menggunakan Three.js.',
        },
        alt: {
          en: 'Desktop menu view beside the interactive 3D seating plan modal.',
          id: 'Halaman daftar menu desktop di samping modal denah kursi 3D.',
        },
      },
      {
        src: '/images/projects/burjo-ops.webp',
        width: 881,
        height: 555,
        caption: {
          en: 'Live order tracking, staff kitchen queue board, owner sales analytics, and menu editor.',
          id: 'Status pesanan pelanggan, antrean dapur staf, ringkasan penjualan pemilik, dan form edit menu.',
        },
        alt: {
          en: 'Four operational views: customer order tracking, staff kitchen queue, owner sales summary, and menu editor.',
          id: 'Empat tampilan operasional: pelacakan pesanan, antrean dapur, ringkasan penjualan, dan edit menu.',
        },
      },
      {
        src: '/images/projects/burjo-mobile.webp',
        width: 385,
        height: 838,
        caption: {
          en: 'Mobile QR ordering flow with category tabs and cart bar.',
          id: 'Tampilan pesan lewat QR di HP lengkap dengan filter kategori dan keranjang.',
        },
        alt: {
          en: 'Mobile view of Burjo Mang Kusnadi showing table QR toggle, menu items, and active cart.',
          id: 'Tampilan mobile Burjo Mang Kusnadi dengan tab QR di Tempat, daftar menu, dan keranjang.',
        },
      },
    ],
  },
  {
    id: 'game-forest-unity6',
    index: '02',
    title: {
      en: '3D Game Unity 6: Game Forest',
      id: 'Game 3D Unity 6: Game Forest',
    },
    year: '2026',
    role: {
      en: 'Game Developer',
      id: 'Game Developer',
    },
    category: 'game-3d',
    categoryLabel: {
      en: 'Game & 3D',
      id: 'Game & 3D',
    },
    summary: {
      en: 'Ongoing 3D adventure coursework game in Unity 6 URP and Blender, focused on nocturnal forest atmosphere, lighting, and visual storytelling.',
      id: 'Proyek kuliah game petualangan 3D di Unity 6 URP dan Blender dengan fokus pada suasana hutan malam, pencahayaan, dan storytelling lingkungan.',
    },
    concept: {
      en: 'Game Forest is an ongoing university coursework project exploring atmospheric 3D adventure game development in Unity 6, with a focus on nocturnal forest environments and visual storytelling.',
      id: 'Game Forest adalah proyek kuliah yang masih berjalan untuk membuat game petualangan 3D di Unity 6 dengan fokus pada atmosfer hutan malam dan storytelling visual.',
    },
    execution: {
      en: 'The first map features a moonlit forest trail, cabin, broken bridge, player movement and animation, layered fog, and custom wilderness color grading. The second map is in development with sculpted terrain, PBR textures, a flow-mapped river, instanced grass, and animated mist.',
      id: 'Map pertama berisi jalur hutan di bawah sinar bulan, kabin kayu, jembatan putus, kontrol gerak dan animasi karakter, kabut berlapis, serta color grading khusus. Map kedua sedang dikembangkan dengan terrain hasil sculpt, tekstur PBR, sungai flow map, rumput instanced, dan kabut animasi.',
    },
    takeaway: {
      en: 'Combines Unity 6 Universal Render Pipeline and Blender for mesh sculpting, texture baking, and flow maps to balance visual atmosphere with smooth rendering performance.',
      id: 'Memadukan Unity 6 Universal Render Pipeline dan Blender untuk sculpt mesh, baking tekstur, dan flow map agar suasana visual tetap terasa hidup sekaligus ringan dijalankan.',
    },
    tools: ['Unity 6', 'URP', 'Blender', 'PBR Texturing', 'Flow Maps'],
    evidence: {
      en: 'Ongoing coursework: Map 1 playable, Map 2 in development',
      id: 'Masih berjalan: Map 1 sudah bisa dimainkan, Map 2 dalam pengembangan',
    },
    links: [],
    linkNote: {
      en: 'GitHub Repository (Private)',
      id: 'Repositori GitHub (Privat)',
    },
    cover: {
      src: '/images/projects/game-forest-hero.webp',
      width: 1212,
      height: 608,
      caption: {
        en: 'Map 1: moonlit cabin entrance, playable character, layered nocturnal fog, and wilderness color grading.',
        id: 'Map 1: area depan kabin di bawah cahaya bulan, karakter utama, kabut malam berlapis, dan color grading hutan.',
      },
      alt: {
        en: 'Atmospheric 3D nocturnal forest scene in Unity 6 showing a wooden cabin, tall trees in blue mist, grass, and a standing character.',
        id: 'Screenshot game 3D Unity 6 menampilkan kabin kayu, pepohonan dalam kabut biru malam, rumput, dan karakter pemain.',
      },
    },
    gallery: [
      {
        src: '/images/projects/game-forest-hero.webp',
        width: 1212,
        height: 608,
        caption: {
          en: 'Cabin exterior and forest clearing under moonlight in Unity 6 URP.',
          id: 'Area luar kabin dan jalur masuk hutan di bawah sinar bulan pada Unity 6 URP.',
        },
        alt: {
          en: 'Moonlit wooden cabin and character standing in a foggy 3D forest.',
          id: 'Kabin kayu dan karakter pemain berdiri di hutan 3D berkabut.',
        },
      },
      {
        src: '/images/projects/game-forest-trail.webp',
        width: 633,
        height: 353,
        caption: {
          en: 'Dark forest pathway showcasing depth fog and foliage silhouettes.',
          id: 'Jalur hutan malam yang menonjolkan kedalaman kabut dan siluet pepohonan.',
        },
        alt: {
          en: 'Character walking along a dimly lit 3D forest path surrounded by tall trees and mist.',
          id: 'Karakter berjalan di jalur hutan gelap yang dikelilingi pohon tinggi dan kabut.',
        },
      },
      {
        src: '/images/projects/game-forest-bridge.webp',
        width: 634,
        height: 356,
        caption: {
          en: 'Broken wooden bridge overlooking a misty ravine in the first map.',
          id: 'Jembatan kayu yang terputus di tepi jurang berkabut pada map pertama.',
        },
        alt: {
          en: '3D game screenshot of a broken wooden bridge extending into thick blue forest mist.',
          id: 'Tangkapan layar jembatan kayu rusak yang mengarah ke kabut biru tebal.',
        },
      },
    ],
  },
  {
    id: 'sidik-cv',
    index: '03',
    title: {
      en: 'SIDIK: Vehicle & License Plate Recognition',
      id: 'SIDIK: Deteksi Kendaraan & Pelat Nomor',
    },
    year: '2026',
    role: {
      en: 'Team Project',
      id: 'Proyek Tim',
    },
    category: 'software-ai',
    categoryLabel: {
      en: 'AI & Computer Vision',
      id: 'AI & Computer Vision',
    },
    summary: {
      en: 'Collaborative computer vision pipeline identifying vehicle types, body colors, Indonesian license plates, and registration regions from vehicle images.',
      id: 'Proyek computer vision tim untuk mendeteksi jenis kendaraan, warna bodi, pelat nomor Indonesia, dan asal wilayahnya dari foto kendaraan.',
    },
    concept: {
      en: 'A collaborative image processing project that identifies vehicle types, body colors, Indonesian license plate numbers, and registration regions from vehicle images.',
      id: 'Proyek pengolahan citra bersama tim untuk mengenali jenis kendaraan, warna bodi, nomor pelat kendaraan Indonesia, dan kode wilayah registrasinya dari foto kendaraan.',
    },
    execution: {
      en: 'Integrates YOLO-based object detection, EasyOCR, and a ResNet50 color classifier. Preprocessing, augmentation, plate cropping, OCR correction, and spatial matching connect the models into one recognition workflow.',
      id: 'Menggabungkan deteksi objek berbasis YOLO, pembacaan teks EasyOCR, dan klasifikasi warna ResNet50. Preprocessing gambar, augmentasi, crop pelat nomor, koreksi OCR, dan pencocokan posisi menyatukan ketiganya dalam satu alur deteksi.',
    },
    takeaway: {
      en: 'The YOLOv8s license plate detector achieved 96.62% mAP@50 and 74.39% mAP@50-95 on the notebook evaluation, showing how separate vision models can be evaluated and combined into one practical system.',
      id: 'Pada evaluasi notebook, model deteksi pelat YOLOv8s mencatat 96.62% mAP@50 dan 74.39% mAP@50-95, memperlihatkan cara mengevaluasi dan menyatukan beberapa model computer vision ke dalam satu sistem.',
    },
    tools: ['YOLOv8s', 'EasyOCR', 'ResNet50', 'Python', 'Google Colab'],
    evidence: {
      en: '96.62% mAP@50 and 74.39% mAP@50-95 (YOLOv8s plate detector evaluation)',
      id: '96.62% mAP@50 dan 74.39% mAP@50-95 (evaluasi detektor pelat YOLOv8s)',
    },
    links: [],
    linkNote: {
      en: 'Google Colab Notebook (coursework evaluation)',
      id: 'Google Colab Notebook (dokumentasi evaluasi kuliah)',
    },
    cover: {
      src: '/images/projects/sidik-combined.webp',
      width: 1328,
      height: 489,
      caption: {
        en: 'Combined plate, vehicle type, and color detection output alongside ResNet50 color classifier predictions.',
        id: 'Hasil deteksi gabungan pelat nomor, jenis, dan warna kendaraan bersama prediksi warna ResNet50.',
      },
      alt: {
        en: 'Vehicle detection output identifying a yellow truck and license plate next to six ResNet50 car color classification results.',
        id: 'Hasil deteksi truk kuning dan pelat nomornya di samping enam hasil klasifikasi warna mobil ResNet50.',
      },
    },
    gallery: [
      {
        src: '/images/projects/sidik-combined.webp',
        width: 1328,
        height: 489,
        caption: {
          en: 'Combined inference output and ResNet50 vehicle body color predictions.',
          id: 'Contoh hasil deteksi gabungan dan prediksi warna bodi kendaraan oleh ResNet50.',
        },
        alt: {
          en: 'Combined vehicle and license plate detection result with ResNet50 color predictions across six vehicle photos.',
          id: 'Hasil deteksi kendaraan dan pelat nomor bersama prediksi warna ResNet50 pada enam mobil.',
        },
      },
      {
        src: '/images/projects/sidik-metrics.webp',
        width: 1323,
        height: 280,
        caption: {
          en: 'YOLOv8s training curves, normalized confusion matrix, and preprocessing stages.',
          id: 'Grafik training YOLOv8s, confusion matrix, dan tahap preprocessing serta segmentasi gambar.',
        },
        alt: {
          en: 'Training loss and mAP charts for YOLOv8s, normalized confusion matrix, and preprocessing pipeline comparisons.',
          id: 'Grafik loss dan mAP training YOLOv8s, confusion matrix, serta contoh hasil preprocessing gambar.',
        },
      },
    ],
  },
  {
    id: 'video-competition-team',
    index: '04',
    title: {
      en: 'Video Competition Team',
      id: 'Tim Lomba Video Kreatif',
    },
    year: '2025 - 2026',
    role: {
      en: 'Story Writer & Camera Operator',
      id: 'Penulis Cerita & Operator Kamera',
    },
    category: 'media-design',
    categoryLabel: {
      en: 'Media & Film',
      id: 'Video & Film',
    },
    summary: {
      en: 'Self-initiated team for creative video competitions, combining story writing and cinematography. Won 1st Place at Digital Canvas 2025 and PEDITION 2026.',
      id: 'Tim inisiatif sendiri untuk lomba video kreatif yang memadukan penulisan cerita dan sinematografi. Meraih Juara 1 Digital Canvas 2025 dan PEDITION 2026.',
    },
    concept: {
      en: 'A self-initiated group project formed to enter creative video competitions by combining storytelling, visual direction, and cinematography in short-form audiovisual works.',
      id: 'Proyek tim inisiatif sendiri untuk mengikuti lomba video kreatif dengan menyusun konsep cerita, arahan visual, dan sinematografi dalam karya audiovisual pendek.',
    },
    execution: {
      en: 'Focused on story development and cinematography under real production limits such as minimal lighting, changing shoot schedules, and unexpected on-set adjustments while keeping the core message intact.',
      id: 'Bertanggung jawab pada penyusunan alur cerita dan pengambilan gambar. Saat syuting dengan keterbatasan lampu, perubahan jadwal, dan kondisi dadakan di lokasi, naskah serta teknik kamera disesuaikan agar pesan utama tetap terjaga.',
    },
    takeaway: {
      en: 'Strengthened structured storytelling under practical constraints, clear team communication, and fast decision-making on set.',
      id: 'Melatih penyusunan cerita yang rapi meski alat dan waktu terbatas, komunikasi masukan antar anggota tim, serta pengambilan keputusan cepat di lokasi.',
    },
    tools: ['Story Writing', 'Cinematography', 'Camera Operation', 'Visual Direction'],
    evidence: {
      en: '1st Place Digital Canvas 2025 (Kelompok JOS) & 1st Place Short Movie PEDITION 2026',
      id: 'Juara 1 Digital Canvas 2025 (Kelompok JOS) & Juara 1 Short Movie PEDITION 2026',
    },
    links: [
      {
        label: {
          en: 'Instagram Reel 1',
          id: 'Tonton Reel 1',
        },
        url: 'https://www.instagram.com/reel/DZAhhqrK9fUViU2ySEo2UqpSkOfdGtTOpCef3U0/?stkn=Z3ZtbXp1aHRnYzV2',
      },
      {
        label: {
          en: 'Instagram Reel 2',
          id: 'Tonton Reel 2',
        },
        url: 'https://www.instagram.com/reels/DQHkosLCX_M/',
      },
    ],
    cover: {
      src: '/images/projects/video-overview.webp',
      width: 1346,
      height: 803,
      caption: {
        en: 'Award posters for Juara 1 Digital Canvas 2025 and Juara 1 Short Movie PEDITION 2026 alongside film stills.',
        id: 'Poster pengumuman Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026 beserta cuplikan adegan.',
      },
      alt: {
        en: 'Collage of two first-place video competition award posters and four cinematography film stills including JOS Cookies and 2035.',
        id: 'Kolase poster Juara 1 Digital Canvas 2025 dan PEDITION 2026 bersama empat cuplikan film pendek.',
      },
    },
    gallery: [
      {
        src: '/images/projects/video-awards.webp',
        width: 880,
        height: 521,
        caption: {
          en: 'Juara 1 Digital Canvas 2025 (Kelompok JOS) and Juara 1 Short Movie PEDITION 2026 ("404: Humanity Not Found").',
          id: 'Poster Juara 1 Digital Canvas 2025 (Kelompok JOS) dan Juara 1 Short Movie PEDITION 2026 ("404: Humanity Not Found").',
        },
        alt: {
          en: 'Two competition announcement posters awarding first place to Kelompok JOS at Digital Canvas 2025 and PEDITION 2026.',
          id: 'Dua poster pengumuman juara pertama Kelompok JOS di Digital Canvas 2025 dan PEDITION 2026.',
        },
      },
      {
        src: '/images/projects/video-stills-cookies.webp',
        width: 438,
        height: 518,
        caption: {
          en: 'Close-up framing and prop stills from the JOS Cookies sequence.',
          id: 'Cuplikan shot close-up dan adegan properti buklet JOS Cookies.',
        },
        alt: {
          en: 'Two film stills showing a close-up of a JOS Cookies booklet and a person reading it outdoors.',
          id: 'Dua cuplikan adegan yang menampilkan buklet JOS Cookies.',
        },
      },
      {
        src: '/images/projects/video-stills-film.webp',
        width: 1174,
        height: 251,
        caption: {
          en: 'Low-light and monochrome scene studies from competition entries.',
          id: 'Cuplikan pencahayaan rendah pada adegan layar HP 2035 dan shot meja bernuansa monokrom.',
        },
        alt: {
          en: 'Two widescreen film stills: a phone screen labeled 2035 in low light and a monochrome indoor desk scene.',
          id: 'Dua cuplikan film: layar ponsel bertuliskan 2035 dan adegan meja ruangan monokrom.',
        },
      },
    ],
  },
  {
    id: 'sintara-iot',
    index: '05',
    title: {
      en: 'SINTARA: Real-Time IoT Wearable Strap',
      id: 'SINTARA: Wearable IoT Pemantau Aktivitas',
    },
    year: '2025',
    role: {
      en: 'IoT Hardware Engineer',
      id: 'IoT Hardware Engineer',
    },
    category: 'hardware-iot',
    categoryLabel: {
      en: 'Hardware & IoT',
      id: 'Hardware & IoT',
    },
    summary: {
      en: 'IoT wearable chest strap prototype with ESP32 and body sensors paired with a real-time web dashboard to monitor physical activity.',
      id: 'Prototipe wearable IoT model chest strap memakai ESP32 dan sensor tubuh yang terhubung ke dashboard web real-time untuk memantau aktivitas fisik.',
    },
    concept: {
      en: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) is a class group project developing an IoT wearable chest strap to monitor physical condition and activity in real time.',
      id: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) adalah proyek kelas berkelompok yang merancang chest strap IoT untuk memantau kondisi fisik dan aktivitas secara real-time.',
    },
    execution: {
      en: 'Led hardware assembly on the breadboard, sensor wiring, and body placement testing. Resolved wiring errors through iterative tests and diagnosed a faulty ESP32 unit for replacement.',
      id: 'Menangani perakitan hardware di breadboard, wiring sensor, serta pengujian posisi alat di badan. Kami membenahi kesalahan rangkaian lewat pengujian berulang dan melacak unit ESP32 yang rusak untuk diganti.',
    },
    takeaway: {
      en: 'Built hands-on skills in IoT assembly, sensor integration, and troubleshooting while coordinating hardware work with the web dashboard team.',
      id: 'Belajar langsung soal perakitan hardware IoT, integrasi sensor, dan troubleshooting sekaligus koordinasi antara tim alat dan tim dashboard web.',
    },
    tools: ['ESP32', 'Breadboard', 'Body Sensors', 'Troubleshooting', 'Web Dashboard'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Belum ada tautan publik',
    },
    cover: {
      src: '/images/projects/sintara-hardware.webp',
      width: 1342,
      height: 464,
      caption: {
        en: 'Breadboard wiring stages, ESP32 sensor rig, enclosed chest-strap wearable prototype, and project team.',
        id: 'Rangkaian breadboard, wiring ESP32 dan sensor, casing chest strap saat dipakai, serta foto tim proyek.',
      },
      alt: {
        en: 'Four photographs showing SINTARA breadboard wiring, ESP32 close-up, black wearable enclosure mounted on a chest harness, and the four-member student team.',
        id: 'Empat foto dokumentasi SINTARA: rangkaian breadboard, ESP32, kotak alat di chest strap dada, dan foto tim.',
      },
    },
    gallery: [
      {
        src: '/images/projects/sintara-hardware.webp',
        width: 1342,
        height: 464,
        caption: {
          en: 'Hardware progression from breadboard wiring to mounted chest-strap enclosure and team photo.',
          id: 'Tahap perakitan alat dari breadboard, pemasangan casing chest strap di badan, hingga foto tim.',
        },
        alt: {
          en: 'SINTARA hardware photos from breadboard prototype to chest-mounted wearable and group photo.',
          id: 'Foto prototipe hardware SINTARA dari breadboard sampai chest strap terpasang.',
        },
      },
      {
        src: '/images/projects/sintara-dashboard.webp',
        width: 1350,
        height: 260,
        caption: {
          en: 'Companion real-time monitoring web interface, status dashboard, and activity analysis screens.',
          id: 'Tampilan web monitoring real-time, halaman dashboard status, dan grafik analisis data aktivitas.',
        },
        alt: {
          en: 'Three web dashboard screens showing real-time health monitoring, status overview cards, and bar charts for data analysis.',
          id: 'Tiga tampilan dashboard web SINTARA untuk pemantauan kesehatan dan analisis data.',
        },
      },
    ],
  },
  {
    id: 'interface-2025',
    index: '06',
    title: {
      en: 'INTERFACE 2025',
      id: 'INTERFACE 2025',
    },
    year: '2025',
    role: {
      en: 'Volunteer PDD',
      id: 'Volunteer PDD',
    },
    category: 'media-design',
    categoryLabel: {
      en: 'Media & Design',
      id: 'Media & Desain',
    },
    summary: {
      en: 'Photography, videography, and graphic design support for HIMA Ilmu Komputer annual welcome event for incoming students.',
      id: 'Dukungan fotografi, videografi, dan desain grafis publikasi untuk acara tahunan HIMA Ilmu Komputer penyambutan mahasiswa baru.',
    },
    concept: {
      en: 'Participated as a PDD volunteer in Interface, an annual event by HIMA Ilmu Komputer welcoming new Computer Science students through photography, videography, and graphic design.',
      id: 'Berpartisipasi sebagai volunteer PDD di INTERFACE, acara tahunan HIMA Ilmu Komputer untuk menyambut mahasiswa baru lewat dokumentasi foto, video, dan desain grafis.',
    },
    execution: {
      en: 'Covered event photography and videography, designed banners and student guide slides, and organized publication archives while adapting quickly to changing field schedules.',
      id: 'Mengambil dokumentasi foto dan video acara, membuat banner serta slide panduan peserta, dan merapikan arsip publikasi sambil menyesuaikan materi ketika jadwal atau kondisi lapangan berubah.',
    },
    takeaway: {
      en: 'Improved cross-division coordination, working under live event deadlines, and keeping visual deliverables consistent.',
      id: 'Melatih koordinasi antar divisi, kerja rapi di bawah deadline acara langsung, serta menjaga konsistensi materi visual.',
    },
    tools: ['Graphic Design', 'Photography', 'Videography', 'Publication Archives'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Belum ada tautan publik',
    },
    cover: {
      src: '/images/projects/interface-graphics.webp',
      width: 1342,
      height: 578,
      caption: {
        en: 'Event header banners and student orientation infographic slides ("How To Message Lecturer").',
        id: 'Desain banner acara dan slide infografis etika menghubungi dosen ("How To Message Lecturer").',
      },
      alt: {
        en: 'Graphic design set for INTERFACE 2025 including Alergi Makanan and INTERFACE headers and eight pastel educational slides on messaging lecturers.',
        id: 'Desain grafis INTERFACE 2025 berupa banner Alergi Makanan, banner INTERFACE, dan slide panduan menghubungi dosen.',
      },
    },
    gallery: [
      {
        src: '/images/projects/interface-graphics.webp',
        width: 1342,
        height: 578,
        caption: {
          en: 'Visual identity banners and carousel slides designed for new students.',
          id: 'Banner acara dan slide materi publikasi untuk mahasiswa baru.',
        },
        alt: {
          en: 'Collection of INTERFACE 2025 banners and illustrated orientation slides.',
          id: 'Kumpulan banner dan slide materi INTERFACE 2025.',
        },
      },
      {
        src: '/images/projects/interface-docs.webp',
        width: 1336,
        height: 256,
        caption: {
          en: 'Event documentation photography capturing committee and student groups.',
          id: 'Dokumentasi foto panitia dan peserta mahasiswa baru selama acara berlangsung.',
        },
        alt: {
          en: 'Three group photographs documenting committee members and incoming Computer Science students during INTERFACE 2025.',
          id: 'Tiga foto dokumentasi panitia dan mahasiswa baru pada INTERFACE 2025.',
        },
      },
    ],
  },
];

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    num: '01',
    lead: {
      en: 'Adapt to real constraints.',
      id: 'Adaptif di kondisi nyata.',
    },
    body: {
      en: 'Good work comes from adjusting quickly to limits in time, tools, or field conditions without losing sight of the main goal.',
      id: 'Hasil yang baik lahir dari kemampuan menyesuaikan diri terhadap keterbatasan waktu, alat, maupun kondisi lapangan tanpa kehilangan tujuan utama.',
    },
  },
  {
    num: '02',
    lead: {
      en: 'Think in connected systems.',
      id: 'Berpikir secara menyeluruh.',
    },
    body: {
      en: 'Products work best when the interface, underlying logic, and the people using them stay aligned from start to finish.',
      id: 'Sebuah produk bekerja paling baik ketika tampilan, logika di baliknya, dan kebutuhan penggunanya saling terhubung dari awal sampai akhir.',
    },
  },
  {
    num: '03',
    lead: {
      en: 'Test and verify early.',
      id: 'Uji sejak awal.',
    },
    body: {
      en: 'Iterating with real testing catches issues sooner and makes the final outcome far more reliable.',
      id: 'Pengujian berulang membantu menemukan kendala lebih cepat dan membuat hasil akhir jauh lebih bisa diandalkan.',
    },
  },
  {
    num: '04',
    lead: {
      en: 'Clarity over noise.',
      id: 'Utamakan kejelasan.',
    },
    body: {
      en: 'Clean structure, thoughtful visuals, and direct communication make both software and stories easier to follow.',
      id: 'Struktur yang rapi, visual yang terarah, dan komunikasi yang jelas membuat aplikasi maupun cerita lebih mudah dipahami.',
    },
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    year: '2025',
    title: {
      en: 'IoT Hardware Prototyping · SINTARA',
      id: 'Prototipe Hardware IoT · SINTARA',
    },
    desc: {
      en: 'Built and tested the hardware wiring and sensor setup for a real-time wearable activity monitor with a student engineering team.',
      id: 'Merakit dan menguji rangkaian sensor untuk perangkat wearable pemantau aktivitas real-time bersama tim kuliah.',
    },
  },
  {
    year: '2025',
    title: {
      en: 'Event Media & Design · INTERFACE 2025',
      id: 'Media & Desain Acara · INTERFACE 2025',
    },
    desc: {
      en: 'Supported HIMA Ilmu Komputer annual student welcome event through photography, videography, and publication design.',
      id: 'Mendukung acara tahunan HIMA Ilmu Komputer lewat fotografi, videografi, dan desain grafis publikasi.',
    },
  },
  {
    year: '2025 - 2026',
    title: {
      en: 'Creative Video Competitions · Kelompok "JOS"',
      id: 'Kompetisi Video Kreatif · Kelompok "JOS"',
    },
    desc: {
      en: 'Worked as Story Writer and Camera Operator across creative video competitions, winning 1st Place at Digital Canvas 2025 and PEDITION 2026.',
      id: 'Berperan sebagai Penulis Cerita dan Operator Kamera di kompetisi video kreatif, meraih Juara 1 Digital Canvas 2025 dan PEDITION 2026.',
    },
  },
  {
    year: '2026',
    title: {
      en: 'Web, Computer Vision & 3D Game Projects · UNNES',
      id: 'Proyek Web, Computer Vision & Game 3D · UNNES',
    },
    desc: {
      en: 'Shipped a full-stack restaurant ordering web app, co-built a multi-model vehicle recognition pipeline, and began developing an atmospheric 3D forest adventure game.',
      id: 'Membangun aplikasi web pemesanan restoran, ikut merancang sistem deteksi kendaraan multi-model, serta mengembangkan game petualangan 3D.',
    },
  },
];

export const UI_COPY = {
  en: {
    siteTitle: 'Muhammad Nabil Fikri | Portfolio',
    siteDescription:
      'Portfolio of Muhammad Nabil Fikri, Computer Science student at Universitas Negeri Semarang working across web development, computer vision, 3D games, IoT, and visual production.',
    skipLink: 'Skip to main content',
    bootSkip: 'Skip intro',
    navAbout: 'About',
    navWork: 'Work',
    navPhilosophy: 'Approach',
    navJourney: 'Journey',
    navContact: 'Contact',
    menuLabel: 'Menu',
    themeToDark: 'Dark',
    themeToLight: 'Light',
    themeAriaDark: 'Switch to dark theme',
    themeAriaLight: 'Switch to light theme',
    langAria: 'Switch language to Bahasa Indonesia',
    fxPause: 'Pause FX',
    fxPlay: 'Play FX',
    fxAriaPause: 'Pause ambient background animations',
    fxAriaPlay: 'Resume ambient background animations',
    heroTag: 'Computer Science · Universitas Negeri Semarang',
    heroLine: 'Building software, interactive media, and visual work.',
    heroSub:
      'Computer Science student at Universitas Negeri Semarang exploring web development, 3D game creation, computer vision, and visual storytelling.',
    heroScroll: 'Scroll to explore',
    aboutHead: 'About',
    aboutLead:
      'I enjoy working at the intersection of technology and visual craft, turning ideas into functional products and stories.',
    aboutP1:
      'Currently studying Computer Science at Universitas Negeri Semarang, I build web applications, experiment with computer vision and 3D game environments, and work on hardware prototypes.',
    aboutP2:
      'Outside code and engineering, I also take part in short-film production, camera work, and graphic design for campus events and competitions.',
    workHead: 'Selected Work',
    filterAll: 'All',
    filterSoftwareAi: 'Software & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Hardware & IoT',
    filterMediaDesign: 'Media & Design',
    searchLabel: 'Filter projects',
    searchPlaceholder: 'Search projects or tools...',
    showingPrefix: 'Showing',
    showingOf: 'of',
    showingUnit: 'projects',
    emptyTitle: 'No projects match that filter.',
    emptyBody: 'No project matches your current category and keyword. Reset the filter to view all projects.',
    emptyReset: 'Reset Filter',
    readCaseStudy: 'View Details',
    yearLabel: 'Year',
    roleLabel: 'Role',
    linkLabel: 'Link',
    modalClose: 'Close',
    modalConcept: 'Overview',
    modalExecution: 'Role & Process',
    modalTakeaway: 'Key Takeaways',
    modalTools: 'Tech & Tools',
    modalEvidence: 'Highlights',
    modalPlates: 'Gallery',
    modalPrevPlate: 'Previous image',
    modalNextPlate: 'Next image',
    modalLoading: 'Loading image...',
    modalImgError: 'This image failed to load. Refresh the page or select another image below.',
    philosophyHead: 'Approach',
    journeyHead: 'Journey',
    contactHead: "Let's Connect",
    contactLead: 'Open for collaboration and new projects.',
    copyEmail: 'Copy Email',
    copySuccess: 'Email address copied to clipboard.',
    copyError: 'Clipboard access blocked. Copy nabilfikri2209@gmail.com manually.',
  },
  id: {
    siteTitle: 'Muhammad Nabil Fikri | Portofolio',
    siteDescription:
      'Portofolio Muhammad Nabil Fikri, mahasiswa Ilmu Komputer Universitas Negeri Semarang yang bergerak di pengembangan web, computer vision, game 3D, IoT, dan produksi visual.',
    skipLink: 'Langsung ke isi utama',
    bootSkip: 'Lewati intro',
    navAbout: 'Tentang',
    navWork: 'Proyek',
    navPhilosophy: 'Cara Kerja',
    navJourney: 'Perjalanan',
    navContact: 'Kontak',
    menuLabel: 'Menu',
    themeToDark: 'Gelap',
    themeToLight: 'Terang',
    themeAriaDark: 'Ganti ke tema gelap',
    themeAriaLight: 'Ganti ke tema terang',
    langAria: 'Ganti bahasa ke Inggris',
    fxPause: 'Efek: ON',
    fxPlay: 'Efek: OFF',
    fxAriaPause: 'Matikan animasi latar',
    fxAriaPlay: 'Aktifkan animasi latar',
    heroTag: 'Ilmu Komputer · Universitas Negeri Semarang',
    heroLine: 'Membangun software, media interaktif, dan karya visual.',
    heroSub:
      'Mahasiswa Ilmu Komputer di Universitas Negeri Semarang yang aktif di pengembangan web, game 3D, computer vision, dan produksi visual.',
    heroScroll: 'Scroll ke bawah',
    aboutHead: 'Tentang',
    aboutLead:
      'Saya tertarik pada gabungan teknologi dan visual, mengubah ide menjadi produk yang bisa dipakai dan karya yang jelas dinikmati.',
    aboutP1:
      'Saat ini saya menempuh studi Ilmu Komputer di Universitas Negeri Semarang. Fokus saya meliputi pengembangan aplikasi web, eksperimen computer vision dan game 3D, serta prototipe IoT.',
    aboutP2:
      'Di luar pemrograman, saya juga aktif di produksi film pendek, pengambilan gambar, dan desain grafis untuk acara kampus maupun kompetisi.',
    workHead: 'Proyek Pilihan',
    filterAll: 'Semua',
    filterSoftwareAi: 'Web & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Hardware & IoT',
    filterMediaDesign: 'Media & Desain',
    searchLabel: 'Cari proyek',
    searchPlaceholder: 'Cari proyek atau tools...',
    showingPrefix: 'Menampilkan',
    showingOf: 'dari',
    showingUnit: 'proyek',
    emptyTitle: 'Belum ada proyek yang cocok.',
    emptyBody: 'Tidak ditemukan proyek dengan kategori dan kata kunci tersebut. Reset filter untuk melihat semua proyek.',
    emptyReset: 'Reset Filter',
    readCaseStudy: 'Lihat Detail',
    yearLabel: 'Tahun',
    roleLabel: 'Peran',
    linkLabel: 'Tautan',
    modalClose: 'Tutup',
    modalConcept: 'Gambaran Proyek',
    modalExecution: 'Peran & Proses',
    modalTakeaway: 'Yang Dipelajari',
    modalTools: 'Tech & Tools',
    modalEvidence: 'Hasil & Capaian',
    modalPlates: 'Galeri',
    modalPrevPlate: 'Sebelumnya',
    modalNextPlate: 'Berikutnya',
    modalLoading: 'Memuat gambar...',
    modalImgError: 'Gambar gagal dimuat. Coba refresh halaman atau pilih gambar lain di bawah.',
    philosophyHead: 'Cara Kerja',
    journeyHead: 'Perjalanan',
    contactHead: 'Hubungi Saya',
    contactLead: 'Terbuka untuk kolaborasi dan proyek baru.',
    copyEmail: 'Salin Email',
    copySuccess: 'Email berhasil disalin.',
    copyError: 'Gagal menyalin otomatis. Silakan salin nabilfikri2209@gmail.com secara manual.',
  },
} as const;
