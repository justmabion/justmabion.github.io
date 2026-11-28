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
    en: '5th semester student at Universitas Negeri Semarang',
    id: 'Mahasiswa semester 5 Universitas Negeri Semarang',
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
      en: 'Documented Projects',
      id: 'Proyek Portofolio',
    },
  },
  {
    num: '2',
    label: {
      en: '1st Place Video Awards',
      id: 'Juara 1 Lomba Video',
    },
  },
  {
    num: '96.62%',
    label: {
      en: 'YOLOv8s Plate mAP@50',
      id: 'mAP@50 Deteksi Pelat YOLOv8s',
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
      en: 'Digital ordering and management information system with table QR ordering, Three.js 3D seat selection, Server-Sent Events live tracking, kitchen queues, and owner sales analytics.',
      id: 'Web pemesanan dan manajemen restoran dengan pesan lewat QR meja, pilih kursi 3D (Three.js), status pesanan real-time via SSE, antrean dapur, serta laporan penjualan pemilik.',
    },
    concept: {
      en: 'Website digital ordering and management information system for Burjo Mang Kusnadi, connecting customer ordering, restaurant staff operations, and owner analytics within one web application.',
      id: 'Aplikasi web pemesanan digital dan sistem informasi manajemen untuk Burjo Mang Kusnadi. Sistem ini menyatukan alur pesan pelanggan, operasional karyawan, dan laporan pemilik dalam satu aplikasi web.',
    },
    execution: {
      en: 'The application supports table-based QR ordering and pre-orders, an interactive 3D seat selector, live order tracking, and QRIS sandbox payments. Staff can manage kitchen queues, cashier orders, and menu availability, while owners can monitor sales, update menus, and generate reports.',
      id: 'Pelanggan bisa memesan lewat QR di meja atau pre-order, memilih tempat duduk secara 3D, memantau status pesanan secara real-time, dan membayar via sandbox QRIS. Karyawan mengatur antrean dapur, kasir, serta stok menu, sementara pemilik memantau omzet, mengubah menu, dan mencetak laporan.',
    },
    takeaway: {
      en: 'Built with HTML, CSS, JavaScript, Node.js, and SQLite, using Server-Sent Events for real-time updates and Three.js for seating visualization. The project explores how interface design and connected workflows simplify restaurant operations.',
      id: 'Dibangun memakai HTML, CSS, JavaScript, Node.js, dan SQLite, ditambah Server-Sent Events untuk update real-time serta Three.js untuk denah kursi 3D. Proyek ini melatih cara merancang tampilan dan alur kerja yang saling terhubung supaya operasional warung lebih praktis.',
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
        id: 'Tampilan menu desktop, pilihan kursi 3D, antrean karyawan, ringkasan penjualan pemilik, dan menu QR di HP.',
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
          en: 'Full system overview across customer, staff, owner, and mobile interfaces.',
          id: 'Keseluruhan tampilan aplikasi untuk pelanggan, karyawan, pemilik, dan versi mobile.',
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
          id: 'Daftar menu versi desktop dan modal pilih tempat duduk 3D menggunakan Three.js.',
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
          id: 'Status pesanan pelanggan, antrean dapur karyawan, ringkasan penjualan pemilik, dan form edit menu.',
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
      en: 'Ongoing 3D adventure coursework project built in Unity 6 URP and Blender, exploring nocturnal forest lighting, layered fog, custom color grading, and flow-mapped rivers.',
      id: 'Proyek tugas kuliah game petualangan 3D di Unity 6 URP dan Blender. Fokus pada suasana hutan malam, kabut berlapis, color grading khusus, dan aliran sungai berbasis flow map.',
    },
    concept: {
      en: 'Game Forest is an ongoing university coursework project exploring atmospheric 3D adventure game development in Unity 6, with a focus on nocturnal forest environments and visual storytelling.',
      id: 'Game Forest adalah proyek kuliah yang masih berjalan untuk membuat game petualangan 3D di Unity 6, dengan fokus utama pada atmosfer hutan malam dan storytelling lewat lingkungan.',
    },
    execution: {
      en: 'The first map features a moonlit forest trail, a cabin, a broken bridge, player movement and animation, layered fog, and custom wilderness color grading. The second map is in development, with sculpted terrain, PBR textures, a flow-mapped river, instanced grass, and animated mist.',
      id: 'Map pertama berisi jalur hutan di bawah sinar bulan, kabin kayu, jembatan putus, kontrol gerak dan animasi karakter, kabut berlapis, serta color grading khusus. Map kedua sedang dikerjakan dengan terrain hasil sculpt, tekstur PBR, efek aliran sungai (flow map), rumput instanced, dan kabut bergerak.',
    },
    takeaway: {
      en: 'Combines Unity 6 Universal Render Pipeline and Blender for mesh sculpting, texture baking, and flow maps. Investigates how lighting, shaders, environmental composition, and rendering optimization support a playable scene.',
      id: 'Proyek ini memakai Unity 6 Universal Render Pipeline bersama Blender untuk sculpt mesh, baking tekstur, dan membuat flow map. Tujuannya mempelajari bagaimana lighting, shader, komposisi map, dan optimasi rendering bikin suasana game terasa hidup sekaligus lancar dimainkan.',
    },
    tools: ['Unity 6', 'URP', 'Blender', 'PBR Texturing', 'Flow Maps'],
    evidence: {
      en: 'Ongoing coursework: Map 1 playable, Map 2 in active development',
      id: 'Masih berjalan: Map 1 sudah bisa dimainkan, Map 2 dalam tahap pengembangan',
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
          id: 'Jalur hutan malam yang menonjolkan kedalaman kabut dan siluet pohon.',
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
      en: 'Multi-model computer vision pipeline integrating YOLOv8s, EasyOCR, and ResNet50 to detect vehicle types, body colors, Indonesian plates (96.62% mAP@50), and registration regions.',
      id: 'Proyek computer vision tim yang menggabungkan YOLOv8s, EasyOCR, dan ResNet50 untuk mendeteksi jenis kendaraan, warna bodi, pelat nomor Indonesia (96.62% mAP@50), dan asal daerahnya.',
    },
    concept: {
      en: 'A collaborative image processing project that identifies vehicle types, body colors, Indonesian license plate numbers, and registration regions from vehicle images.',
      id: 'Proyek pengolahan citra bersama tim untuk mengenali jenis kendaraan, warna bodi, nomor pelat kendaraan Indonesia, dan kode wilayah registrasinya langsung dari foto kendaraan.',
    },
    execution: {
      en: 'The pipeline integrates YOLO-based object detection, EasyOCR, and a ResNet50 color classifier. Image preprocessing, augmentation, plate cropping, OCR correction, and spatial matching connect the individual models into one combined detection workflow.',
      id: 'Alur kerjanya menggabungkan deteksi objek berbasis YOLO, pembacaan teks EasyOCR, dan klasifikasi warna ResNet50. Proses preprocessing gambar, augmentasi data, crop pelat nomor, koreksi hasil OCR, dan pencocokan posisi objek menyatukan ketiga model tersebut dalam satu alur deteksi.',
    },
    takeaway: {
      en: 'The YOLOv8s license plate detector achieved 96.62% mAP@50 and 74.39% mAP@50-95 on the notebook evaluation, demonstrating how separate computer vision models can be evaluated and integrated into a practical recognition workflow.',
      id: 'Pada evaluasi di notebook, model deteksi pelat YOLOv8s mencatat 96.62% mAP@50 dan 74.39% mAP@50-95. Dari sini terlihat bagaimana beberapa model computer vision yang terpisah bisa diuji performanya lalu disatukan jadi satu sistem pengenalan.',
    },
    tools: ['YOLOv8s', 'EasyOCR', 'ResNet50', 'Python', 'Google Colab'],
    evidence: {
      en: '96.62% mAP@50 and 74.39% mAP@50-95 (YOLOv8s plate detector evaluation)',
      id: '96.62% mAP@50 dan 74.39% mAP@50-95 (hasil evaluasi detektor pelat YOLOv8s)',
    },
    links: [],
    linkNote: {
      en: 'Google Colab Notebook (documented in coursework evaluation)',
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
          en: 'Combined inference visualization (truck, yellow, plate AB 8567 FC) and ResNet50 body color predictions.',
          id: 'Contoh hasil deteksi gabungan (truk, kuning, pelat AB 8567 FC) dan prediksi warna bodi oleh ResNet50.',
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
          en: 'YOLOv8s training curves, normalized confusion matrix, and image preprocessing/segmentation stages.',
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
      en: 'Self-initiated creative video competition team combining storytelling, visual direction, and cinematography. 1st Place at Digital Canvas 2025 and Short Movie PEDITION 2026.',
      id: 'Tim proyek inisiatif sendiri untuk mengikuti lomba video kreatif, memadukan storytelling dan sinematografi. Meraih Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026.',
    },
    concept: {
      en: 'This was a self-initiated group project formed to participate in creative video competitions. The team developed video concepts by combining storytelling, visual direction, and cinematography to communicate ideas through short-form audiovisual works.',
      id: 'Proyek tim inisiatif sendiri yang dibentuk untuk mengikuti berbagai lomba video kreatif. Kami menyusun konsep cerita, arahan visual, dan sinematografi untuk menyampaikan pesan lewat video berdurasi pendek.',
    },
    execution: {
      en: 'My role focused on story development and cinematography, adapting both narrative and visual execution to real production conditions: limited lighting gear, shifting shooting schedules, and unexpected on-set constraints requiring script adjustments while preserving the core message.',
      id: 'Saya bertanggung jawab menyusun alur cerita sekaligus memegang kamera. Saat syuting, kami sering menghadapi keterbatasan lampu, perubahan jam ambil gambar yang memengaruhi suasana, dan kondisi dadakan di lokasi. Naskah serta teknik pengambilan gambar saya sesuaikan di tempat supaya pesan inti tetap tersampaikan.',
    },
    takeaway: {
      en: 'Learned to shape an idea into a structured story under real production limits, communicate concepts clearly, incorporate team perspectives, and make practical on-set decisions aligned with the original concept.',
      id: 'Pengalaman ini mengajarkan cara mengubah ide jadi cerita yang rapi meski alat dan waktu terbatas, mendiskusikan masukan tim dengan jelas, dan mengambil keputusan cepat di lokasi agar hasil akhirnya tetap sesuai konsep awal.',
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
          en: 'Warm close-up framing and prop continuity stills from the JOS Cookies sequence.',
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
          en: 'Contrast and lighting studies from the 2035 smartphone scene and monochrome desk shot.',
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
      en: 'IoT wearable chest strap prototype built with ESP32, breadboard wiring, and body sensors, connected to a real-time web dashboard for physical activity monitoring.',
      id: 'Prototipe wearable IoT model chest strap memakai ESP32 dan sensor tubuh, terhubung ke dashboard web real-time untuk memantau kondisi fisik dan aktivitas harian.',
    },
    concept: {
      en: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) is a group class project that developed an IoT wearable chest strap for monitoring users physical conditions and activities in real time, initiated from concerns about sedentary, screen-dependent lifestyles.',
      id: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) adalah proyek kelas berkelompok yang merancang chest strap IoT untuk memantau kondisi fisik dan aktivitas pengguna secara real-time, berangkat dari kebiasaan kurang gerak akibat terlalu lama menatap layar.',
    },
    execution: {
      en: 'Focused on hardware development: arranging jumper wiring on the breadboard, connecting sensors, and testing component placement on the body. Resolved wiring and placement faults through iterative testing, and diagnosed a damaged ESP32 unit so it could be replaced.',
      id: 'Kontribusi utama saya ada di bagian hardware: merangkai kabel jumper di breadboard, menyambungkan sensor, lalu menguji posisi alat saat dipasang di badan. Kami berulang kali membenahi kesalahan wiring dan posisi sensor, termasuk mengecek ESP32 yang rusak sampai ditemukan komponen bermasalah untuk diganti.',
    },
    takeaway: {
      en: 'Built hands-on experience in IoT hardware assembly, sensor integration, and fault diagnosis while coordinating hardware engineering with the web dashboard team.',
      id: 'Dari proyek ini saya belajar langsung soal perakitan hardware IoT, integrasi sensor, wiring, dan troubleshooting, sekaligus koordinasi antar anggota tim dari sisi alat hingga dashboard web.',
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
          en: 'Hardware build progression from breadboard wiring to mounted chest-strap enclosure and team presentation.',
          id: 'Tahap perakitan alat dari breadboard, pemasangan casing chest strap di badan, hingga dokumentasi tim.',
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
          en: 'Companion real-time monitoring web interface, status dashboard, and activity data analysis screens.',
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
      en: 'Event photography, videography, and orientation graphic design supporting HIMA Ilmu Komputer annual welcome event for incoming Computer Science students.',
      id: 'Mendukung acara tahunan HIMA Ilmu Komputer penyambutan mahasiswa baru melalui fotografi, videografi, dan desain grafis publikasi.',
    },
    concept: {
      en: 'Participated as a PDD volunteer in Interface, an annual event organized by HIMA Ilmu Komputer to welcome new Computer Science students through photography, videography, and graphic design.',
      id: 'Berpartisipasi sebagai volunteer PDD di INTERFACE, acara tahunan HIMA Ilmu Komputer untuk menyambut mahasiswa baru Ilmu Komputer lewat dokumentasi foto, video, dan desain grafis.',
    },
    execution: {
      en: 'Handled event documentation through photography and videography, created banners and educational slides, and organized media archives for publication. Clarified cross-division briefs and adapted visual assets when field conditions differed from initial plans.',
      id: 'Saya mengambil dokumentasi foto dan video selama acara, membuat banner serta materi slide untuk peserta, dan merapikan arsip publikasi. Saat ada miskomunikasi antar divisi atau kondisi lapangan berubah dari rencana awal, saya konfirmasi ulang infonya lalu menyesuaikan materi visual agar tetap cocok dengan identitas acara.',
    },
    takeaway: {
      en: 'Strengthened cross-division communication, adaptability under live event deadlines, and structured management of documentation archives and publication design.',
      id: 'Kegiatan ini melatih komunikasi antar divisi, kerja cepat di bawah deadline acara, serta pengelolaan arsip dokumentasi dan aset desain yang rapi.',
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
          en: 'Visual identity banners and publication carousel slides designed for new students.',
          id: 'Banner identitas acara dan slide materi publikasi untuk mahasiswa baru.',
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
          en: 'On-site event documentation photography capturing committee and student groups.',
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
      id: 'Fleksibel menghadapi kondisi lapangan.',
    },
    body: {
      en: 'Whether filming under limited lighting or debugging an ESP32 on a breadboard, keeping the core goal intact matters more than sticking rigidly to the first draft.',
      id: 'Saat syuting dengan lampu seadanya atau mengecek ESP32 di breadboard, menjaga tujuan utama proyek lebih penting daripada kaku mempertahankan rencana pertama.',
    },
  },
  {
    num: '02',
    lead: {
      en: 'Connect every layer of the workflow.',
      id: 'Buat alur kerja saling terhubung.',
    },
    body: {
      en: 'From table QR menus and 3D seating maps to kitchen queues and owner reports, software works best when every user role stays synchronized.',
      id: 'Dari menu QR dan denah kursi 3D sampai antrean dapur dan laporan pemilik, aplikasi paling membantu ketika semua peran pengguna berjalan sinkron.',
    },
  },
  {
    num: '03',
    lead: {
      en: 'Evaluate before shipping.',
      id: 'Uji dulu dengan data nyata.',
    },
    body: {
      en: 'In computer vision and hardware alike, testing wiring configurations, confusion matrices, and mAP curves turns separate components into a reliable system.',
      id: 'Baik di computer vision maupun hardware IoT, pengecekan wiring, confusion matrix, dan grafik mAP memastikan komponen yang terpisah benar-benar bekerja saat digabung.',
    },
  },
  {
    num: '04',
    lead: {
      en: 'Visual craft supports clarity.',
      id: 'Visual yang rapi membantu pesan sampai.',
    },
    body: {
      en: 'Framing, lighting, layered fog, and structured graphic hierarchy guide attention so both interactive worlds and practical tools feel clear to navigate.',
      id: 'Framing kamera, pencahayaan game 3D, hingga tata letak antarmuka membantu orang langsung paham apa yang dilihat dan bagaimana cara memakainya.',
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
      en: 'Designed and wired the breadboard and sensor layout for an ESP32 wearable chest strap, troubleshooting hardware faults and connecting it with a real-time monitoring dashboard.',
      id: 'Merangkai breadboard dan sensor untuk wearable chest strap berbasis ESP32, melacak kerusakan hardware, dan menghubungkannya dengan dashboard monitoring real-time.',
    },
  },
  {
    year: '2025',
    title: {
      en: 'Visual Documentation & Design · INTERFACE 2025',
      id: 'Dokumentasi & Desain · INTERFACE 2025',
    },
    desc: {
      en: 'Joined the PDD volunteer team for HIMA Ilmu Komputer annual student welcome event, delivering photography, videography, orientation slide graphics, and publication archives.',
      id: 'Menjadi volunteer PDD untuk acara tahunan HIMA Ilmu Komputer, menangani foto, video, desain grafis materi orientasi, dan arsip publikasi.',
    },
  },
  {
    year: '2025 - 2026',
    title: {
      en: 'Storytelling & Cinematography · Kelompok "JOS"',
      id: 'Cerita & Sinematografi · Kelompok "JOS"',
    },
    desc: {
      en: 'Served as Story Writer and Camera Operator in creative video competitions, winning 1st Place at Digital Canvas 2025 and 1st Place Short Movie at PEDITION 2026.',
      id: 'Berperan sebagai Penulis Cerita dan Operator Kamera di kompetisi video kreatif, meraih Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026.',
    },
  },
  {
    year: '2026',
    title: {
      en: 'Web Systems, Computer Vision & Unity 6 · UNNES',
      id: 'Web, Computer Vision & Unity 6 · UNNES',
    },
    desc: {
      en: 'Built the Burjo Mang Kusnadi digital ordering web app (Node.js, SQLite, Three.js, SSE), co-developed the SIDIK vehicle recognition pipeline (YOLOv8s, EasyOCR, ResNet50), and developed Game Forest in Unity 6 URP and Blender.',
      id: 'Membangun web pemesanan Burjo Mang Kusnadi (Node.js, SQLite, Three.js, SSE), ikut mengerjakan sistem deteksi kendaraan SIDIK (YOLOv8s, EasyOCR, ResNet50), serta mengembangkan Game Forest di Unity 6 URP dan Blender.',
    },
  },
];

export const UI_COPY = {
  en: {
    siteTitle: 'Muhammad Nabil Fikri | Portfolio',
    siteDescription:
      'Portfolio of Muhammad Nabil Fikri, 5th semester Computer Science student at Universitas Negeri Semarang: web systems, computer vision, Unity 6 3D games, IoT hardware, and video production.',
    skipLink: 'Skip to main content',
    bootSkip: 'Skip intro',
    navAbout: 'About',
    navWork: 'Work',
    navPhilosophy: 'Philosophy',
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
    heroTag: '5th Semester Student · Universitas Negeri Semarang',
    heroLine: 'I build web systems, vision pipelines, 3D worlds, and visual stories.',
    heroSub:
      'Computer Science student working across full-stack JavaScript, YOLOv8 computer vision, Unity 6 environments, ESP32 hardware, and short-film cinematography.',
    heroScroll: 'Scroll to explore',
    aboutHead: 'About',
    aboutLead:
      'I enjoy building projects where engineering systems and visual storytelling meet, turning practical problems into interfaces, prototypes, and interactive worlds.',
    aboutP1:
      'As a 5th semester student at Universitas Negeri Semarang, my documented work spans full-stack web development (Node.js, SQLite, Three.js, Server-Sent Events), multi-model computer vision pipelines (YOLOv8s, EasyOCR, ResNet50), and atmospheric 3D game development in Unity 6 URP and Blender.',
    aboutP2:
      'Outside screen-based software, I also prototype IoT hardware on ESP32 breadboards (SINTARA) and work on creative visual production as a story writer, camera operator, and event PDD volunteer (Digital Canvas 2025, PEDITION 2026, INTERFACE 2025).',
    workHead: 'Selected Work',
    filterAll: 'All',
    filterSoftwareAi: 'Software & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Hardware & IoT',
    filterMediaDesign: 'Media & Design',
    searchLabel: 'Filter projects',
    searchPlaceholder: 'Search Unity, ESP32, YOLO, Three.js...',
    showingPrefix: 'Showing',
    showingOf: 'of',
    showingUnit: 'projects',
    emptyTitle: 'No projects match that filter.',
    emptyBody: 'No documented project matches your selected category and keyword. Reset the filter to view all six projects.',
    emptyReset: 'Reset Filter',
    readCaseStudy: 'Inspect Case Study',
    yearLabel: 'Year',
    roleLabel: 'Role',
    linkLabel: 'Publication',
    modalClose: 'Close',
    modalConcept: 'Concept',
    modalExecution: 'Role & Execution',
    modalTakeaway: 'Reflection & Technical Notes',
    modalTools: 'Tools & Stack',
    modalEvidence: 'Documented Result',
    modalPlates: 'Visual Plates',
    modalPrevPlate: 'Previous plate',
    modalNextPlate: 'Next plate',
    modalLoading: 'Loading visual plate...',
    modalImgError: 'This image failed to load. Refresh the page or choose another plate below.',
    philosophyHead: 'Build Philosophy',
    journeyHead: 'Journey',
    contactHead: "Let's Build",
    contactLead: 'Open for collaboration and projects.',
    copyEmail: 'Copy Email',
    copySuccess: 'Email address copied to clipboard.',
    copyError: 'Clipboard access blocked. Copy nabilfikri2209@gmail.com manually.',
    statusbarRight: 'Astro · TypeScript · GSAP · Universitas Negeri Semarang',
  },
  id: {
    siteTitle: 'Muhammad Nabil Fikri | Portofolio',
    siteDescription:
      'Portofolio Muhammad Nabil Fikri, mahasiswa semester 5 Universitas Negeri Semarang: web full-stack, computer vision, game 3D Unity 6, hardware IoT, dan produksi video.',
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
    heroTag: 'Mahasiswa Semester 5 · Universitas Negeri Semarang',
    heroLine: 'Membangun aplikasi web, computer vision, game 3D, dan karya visual.',
    heroSub:
      'Mahasiswa Ilmu Komputer yang mengerjakan web full-stack, deteksi objek YOLOv8, lingkungan 3D di Unity 6, prototipe IoT ESP32, serta sinematografi film pendek.',
    heroScroll: 'Scroll ke bawah',
    aboutHead: 'Tentang Saya',
    aboutLead:
      'Saya suka mengerjakan proyek yang menggabungkan sisi teknis dan visual, mulai dari aplikasi web dan prototipe hardware sampai game 3D dan film pendek.',
    aboutP1:
      'Sebagai mahasiswa semester 5 di Universitas Negeri Semarang, proyek yang saya kerjakan mencakup web full-stack (Node.js, SQLite, Three.js, Server-Sent Events), sistem computer vision multi-model (YOLOv8s, EasyOCR, ResNet50), serta game 3D atmosferik di Unity 6 URP dan Blender.',
    aboutP2:
      'Selain coding, saya juga merakit prototipe hardware IoT memakai ESP32 di breadboard (SINTARA) dan aktif di produksi visual sebagai penulis cerita, operator kamera, serta volunteer PDD acara kampus (Digital Canvas 2025, PEDITION 2026, INTERFACE 2025).',
    workHead: 'Proyek Pilihan',
    filterAll: 'Semua',
    filterSoftwareAi: 'Web & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Hardware & IoT',
    filterMediaDesign: 'Media & Desain',
    searchLabel: 'Cari proyek',
    searchPlaceholder: 'Ketik Unity, ESP32, YOLO, Three.js...',
    showingPrefix: 'Menampilkan',
    showingOf: 'dari',
    showingUnit: 'proyek',
    emptyTitle: 'Belum ada proyek yang cocok.',
    emptyBody: 'Tidak ditemukan proyek dengan kategori dan kata kunci tersebut. Reset filter untuk menampilkan semua proyek lagi.',
    emptyReset: 'Reset Filter',
    readCaseStudy: 'Lihat Detail',
    yearLabel: 'Tahun',
    roleLabel: 'Peran',
    linkLabel: 'Tautan',
    modalClose: 'Tutup',
    modalConcept: 'Gambaran Proyek',
    modalExecution: 'Peran & Pengerjaan',
    modalTakeaway: 'Yang Dipelajari',
    modalTools: 'Tech Stack & Tools',
    modalEvidence: 'Hasil & Capaian',
    modalPlates: 'Galeri',
    modalPrevPlate: 'Sebelumnya',
    modalNextPlate: 'Berikutnya',
    modalLoading: 'Memuat gambar...',
    modalImgError: 'Gambar gagal dimuat. Coba refresh halaman atau pilih gambar lain di bawah.',
    philosophyHead: 'Cara Kerja',
    journeyHead: 'Perjalanan',
    contactHead: 'Hubungi Saya',
    contactLead: 'Terbuka untuk kolaborasi dan proyek bersama.',
    copyEmail: 'Salin Email',
    copySuccess: 'Email berhasil disalin.',
    copyError: 'Gagal menyalin otomatis. Silakan salin nabilfikri2209@gmail.com secara manual.',
    statusbarRight: 'Astro · TypeScript · GSAP · Universitas Negeri Semarang',
  },
} as const;
