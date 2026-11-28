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
    id: 'Mahasiswa semester 5 di Universitas Negeri Semarang',
  },
  phoneDisplay: '+62 852-9311-0378',
  phoneHref: 'tel:+6285293110378',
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
      id: 'Proyek Terdokumentasi',
    },
  },
  {
    num: '2',
    label: {
      en: '1st Place Video Awards',
      id: 'Juara 1 Kompetisi Video',
    },
  },
  {
    num: '96.62%',
    label: {
      en: 'YOLOv8s Plate mAP@50',
      id: 'Akurasi Pelat YOLOv8s mAP@50',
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
      id: 'Perangkat Lunak & Web',
    },
    summary: {
      en: 'Digital ordering and management information system with table QR ordering, Three.js 3D seat selection, Server-Sent Events live tracking, kitchen queues, and owner sales analytics.',
      id: 'Sistem informasi pemesanan dan manajemen digital dengan pemesanan QR meja, pemilih kursi 3D Three.js, pelacakan langsung Server-Sent Events, antrean dapur, dan analitik penjualan pemilik.',
    },
    concept: {
      en: 'Website digital ordering and management information system for Burjo Mang Kusnadi, connecting customer ordering, restaurant staff operations, and owner analytics within one web application.',
      id: 'Aplikasi web pemesanan digital dan sistem informasi manajemen untuk Burjo Mang Kusnadi yang menghubungkan pemesanan pelanggan, operasional staf restoran, dan analitik pemilik dalam satu aplikasi web.',
    },
    execution: {
      en: 'The application supports table-based QR ordering and pre-orders, an interactive 3D seat selector, live order tracking, and QRIS sandbox payments. Staff can manage kitchen queues, cashier orders, and menu availability, while owners can monitor sales, update menus, and generate reports.',
      id: 'Aplikasi mendukung pemesanan berbasis QR di meja dan pre-order, pemilih tempat duduk 3D interaktif, pelacakan pesanan langsung, serta simulasi pembayaran QRIS. Staf mengelola antrean dapur, kasir, dan ketersediaan menu, sementara pemilik memantau penjualan, memperbarui menu, dan membuat laporan.',
    },
    takeaway: {
      en: 'Built with HTML, CSS, JavaScript, Node.js, and SQLite, using Server-Sent Events for real-time updates and Three.js for seating visualization. The project explores how interface design and connected workflows simplify restaurant operations.',
      id: 'Dibangun menggunakan HTML, CSS, JavaScript, Node.js, dan SQLite, memanfaatkan Server-Sent Events untuk pembaruan langsung dan Three.js untuk visualisasi kursi. Proyek ini mengeksplorasi bagaimana desain antarmuka dan alur kerja terhubung menyederhanakan operasional restoran.',
    },
    tools: ['Node.js', 'SQLite', 'Three.js', 'SSE', 'HTML/CSS/JS'],
    links: [
      {
        label: {
          en: 'GitHub Repository',
          id: 'Repositori GitHub',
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
        id: 'Antarmuka pemesanan desktop, pemilih kursi 3D, panel antrean staf, ringkasan penjualan pemilik, dan menu QR mobile.',
      },
      alt: {
        en: 'Screens from Burjo Mang Kusnadi web application showing menu list, 3D seating map, live order tracking, kitchen queue, owner dashboard, and mobile QR menu.',
        id: 'Tangkapan layar aplikasi web Burjo Mang Kusnadi menampilkan daftar menu, peta kursi 3D, pelacakan pesanan, antrean dapur, dasbor pemilik, dan menu QR mobile.',
      },
    },
    gallery: [
      {
        src: '/images/projects/burjo-overview.webp',
        width: 1331,
        height: 853,
        caption: {
          en: 'Full system overview across customer, staff, owner, and mobile interfaces.',
          id: 'Gambaran menyeluruh sistem pada antarmuka pelanggan, staf, pemilik, dan mobile.',
        },
        alt: {
          en: 'Overview of desktop and mobile views for Burjo Mang Kusnadi ordering system.',
          id: 'Gambaran tampilan desktop dan mobile sistem pemesanan Burjo Mang Kusnadi.',
        },
      },
      {
        src: '/images/projects/burjo-desktop-3d.webp',
        width: 881,
        height: 290,
        caption: {
          en: 'Desktop menu catalog and interactive Three.js 3D seat selector modal.',
          id: 'Katalog menu desktop dan modal pemilih tempat duduk 3D interaktif berbasis Three.js.',
        },
        alt: {
          en: 'Desktop menu view beside the interactive 3D seating plan modal.',
          id: 'Tampilan menu desktop berdampingan dengan modal denah kursi 3D interaktif.',
        },
      },
      {
        src: '/images/projects/burjo-ops.webp',
        width: 881,
        height: 555,
        caption: {
          en: 'Live order tracking, staff kitchen queue board, owner sales analytics, and menu editor.',
          id: 'Pelacakan pesanan langsung, papan antrean dapur staf, analitik penjualan pemilik, dan editor menu.',
        },
        alt: {
          en: 'Four operational views: customer order tracking, staff kitchen queue, owner sales summary, and menu editor.',
          id: 'Empat tampilan operasional: pelacakan pesanan pelanggan, antrean dapur staf, ringkasan penjualan pemilik, dan editor menu.',
        },
      },
      {
        src: '/images/projects/burjo-mobile.webp',
        width: 385,
        height: 838,
        caption: {
          en: 'Mobile QR ordering flow with category tabs and cart bar.',
          id: 'Alur pemesanan QR mobile dengan tab kategori dan bilah keranjang.',
        },
        alt: {
          en: 'Mobile view of Burjo Mang Kusnadi showing table QR toggle, menu items, and active cart.',
          id: 'Tampilan mobile Burjo Mang Kusnadi menampilkan mode QR meja, daftar menu, dan keranjang aktif.',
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
      id: 'Proyek kuliah game petualangan 3D yang sedang berjalan di Unity 6 URP dan Blender, mengeksplorasi pencahayaan hutan malam, kabut berlapis, gradasi warna khusus, dan sungai flow map.',
    },
    concept: {
      en: 'Game Forest is an ongoing university coursework project exploring atmospheric 3D adventure game development in Unity 6, with a focus on nocturnal forest environments and visual storytelling.',
      id: 'Game Forest adalah proyek kuliah yang sedang berjalan untuk mengeksplorasi pengembangan game petualangan 3D atmosferik di Unity 6, berfokus pada lingkungan hutan malam dan penceritaan visual.',
    },
    execution: {
      en: 'The first map features a moonlit forest trail, a cabin, a broken bridge, player movement and animation, layered fog, and custom wilderness color grading. The second map is in development, with sculpted terrain, PBR textures, a flow-mapped river, instanced grass, and animated mist.',
      id: 'Peta pertama menghadirkan jalur hutan di bawah cahaya bulan, kabin kayu, jembatan rusak, pergerakan dan animasi pemain, kabut berlapis, serta gradasi warna alam liar. Peta kedua sedang dikembangkan dengan terrain pahatan, tekstur PBR, sungai flow-mapped, rumput instanced, dan kabut bergerak.',
    },
    takeaway: {
      en: 'Combines Unity 6 Universal Render Pipeline and Blender for mesh sculpting, texture baking, and flow maps. Investigates how lighting, shaders, environmental composition, and rendering optimization support a playable scene.',
      id: 'Memadukan Unity 6 Universal Render Pipeline dan Blender untuk pemahatan mesh, baking tekstur, dan flow map. Mengkaji bagaimana pencahayaan, shader, komposisi lingkungan, dan optimasi rendering mendukung dunia yang dapat dimainkan.',
    },
    tools: ['Unity 6', 'URP', 'Blender', 'PBR Texturing', 'Flow Maps'],
    evidence: {
      en: 'Ongoing coursework: Map 1 playable, Map 2 in active development',
      id: 'Proyek kuliah berjalan: Peta 1 dapat dimainkan, Peta 2 dalam pengembangan',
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
        id: 'Peta 1: pintu masuk kabin di bawah cahaya bulan, karakter pemain, kabut malam berlapis, dan gradasi warna hutan.',
      },
      alt: {
        en: 'Atmospheric 3D nocturnal forest scene in Unity 6 showing a wooden cabin, tall trees in blue mist, grass, and a standing character.',
        id: 'Adegan hutan malam 3D atmosferik di Unity 6 yang menampilkan kabin kayu, pepohonan tinggi dalam kabut biru, rerumputan, dan karakter pemain.',
      },
    },
    gallery: [
      {
        src: '/images/projects/game-forest-hero.webp',
        width: 1212,
        height: 608,
        caption: {
          en: 'Cabin exterior and forest clearing under moonlight in Unity 6 URP.',
          id: 'Bagian luar kabin dan jalur pembuka hutan di bawah cahaya bulan pada Unity 6 URP.',
        },
        alt: {
          en: 'Moonlit wooden cabin and character standing in a foggy 3D forest.',
          id: 'Kabin kayu diterangi cahaya bulan dan karakter berdiri di hutan 3D berkabut.',
        },
      },
      {
        src: '/images/projects/game-forest-trail.webp',
        width: 633,
        height: 353,
        caption: {
          en: 'Dark forest pathway showcasing depth fog and foliage silhouettes.',
          id: 'Jalur hutan gelap yang menonjolkan kabut kedalaman dan siluet pepohonan.',
        },
        alt: {
          en: 'Character walking along a dimly lit 3D forest path surrounded by tall trees and mist.',
          id: 'Karakter berjalan di sepanjang jalur hutan 3D redup yang dikelilingi pohon tinggi dan kabut.',
        },
      },
      {
        src: '/images/projects/game-forest-bridge.webp',
        width: 634,
        height: 356,
        caption: {
          en: 'Broken wooden bridge overlooking a misty ravine in the first map.',
          id: 'Jembatan kayu rusak di tepi jurang berkabut pada peta pertama.',
        },
        alt: {
          en: '3D game screenshot of a broken wooden bridge extending into thick blue forest mist.',
          id: 'Tangkapan layar game 3D menampilkan jembatan kayu rusak menuju kabut biru tebal di hutan.',
        },
      },
    ],
  },
  {
    id: 'sidik-cv',
    index: '03',
    title: {
      en: 'SIDIK: Vehicle & License Plate Recognition',
      id: 'SIDIK: Pengenalan Kendaraan & Pelat Nomor',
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
      id: 'Pipeline computer vision multi-model yang mengintegrasikan YOLOv8s, EasyOCR, dan ResNet50 untuk mengenali jenis kendaraan, warna bodi, pelat nomor Indonesia (96.62% mAP@50), dan wilayah registrasi.',
    },
    concept: {
      en: 'A collaborative image processing project that identifies vehicle types, body colors, Indonesian license plate numbers, and registration regions from vehicle images.',
      id: 'Proyek pengolahan citra kolaboratif yang mengidentifikasi jenis kendaraan, warna bodi, nomor pelat kendaraan Indonesia, serta wilayah registrasinya dari citra kendaraan.',
    },
    execution: {
      en: 'The pipeline integrates YOLO-based object detection, EasyOCR, and a ResNet50 color classifier. Image preprocessing, augmentation, plate cropping, OCR correction, and spatial matching connect the individual models into one combined detection workflow.',
      id: 'Pipeline mengintegrasikan deteksi objek berbasis YOLO, EasyOCR, dan klasifikasi warna ResNet50. Pra-pemrosesan citra, augmentasi, pemotongan pelat, koreksi OCR, dan pencocokan spasial menghubungkan tiap model menjadi satu alur deteksi terpadu.',
    },
    takeaway: {
      en: 'The YOLOv8s license plate detector achieved 96.62% mAP@50 and 74.39% mAP@50-95 on the notebook evaluation, demonstrating how separate computer vision models can be evaluated and integrated into a practical recognition workflow.',
      id: 'Detektor pelat nomor YOLOv8s mencapai 96.62% mAP@50 dan 74.39% mAP@50-95 pada evaluasi notebook, menunjukkan bagaimana model computer vision terpisah dapat dievaluasi dan diintegrasikan ke sistem pengenalan praktis.',
    },
    tools: ['YOLOv8s', 'EasyOCR', 'ResNet50', 'Python', 'Google Colab'],
    evidence: {
      en: '96.62% mAP@50 and 74.39% mAP@50-95 (YOLOv8s plate detector evaluation)',
      id: '96.62% mAP@50 dan 74.39% mAP@50-95 (evaluasi detektor pelat YOLOv8s)',
    },
    links: [],
    linkNote: {
      en: 'Google Colab Notebook (documented in coursework evaluation)',
      id: 'Google Colab Notebook (terdokumentasi pada evaluasi kuliah)',
    },
    cover: {
      src: '/images/projects/sidik-combined.webp',
      width: 1328,
      height: 489,
      caption: {
        en: 'Combined plate, vehicle type, and color detection output alongside ResNet50 color classifier predictions.',
        id: 'Visualisasi deteksi gabungan pelat nomor, jenis, dan warna kendaraan bersama hasil prediksi warna ResNet50.',
      },
      alt: {
        en: 'Vehicle detection output identifying a yellow truck and license plate next to six ResNet50 car color classification results.',
        id: 'Hasil deteksi kendaraan yang mengenali truk kuning dan pelat nomor berdampingan dengan enam hasil klasifikasi warna mobil ResNet50.',
      },
    },
    gallery: [
      {
        src: '/images/projects/sidik-combined.webp',
        width: 1328,
        height: 489,
        caption: {
          en: 'Combined inference visualization (truck, yellow, plate AB 8567 FC) and ResNet50 body color predictions.',
          id: 'Visualisasi inferensi gabungan (truk, kuning, pelat AB 8567 FC) dan prediksi warna bodi ResNet50.',
        },
        alt: {
          en: 'Combined vehicle and license plate detection result with ResNet50 color predictions across six vehicle photos.',
          id: 'Hasil deteksi gabungan kendaraan dan pelat nomor dengan prediksi warna ResNet50 pada enam foto mobil.',
        },
      },
      {
        src: '/images/projects/sidik-metrics.webp',
        width: 1323,
        height: 280,
        caption: {
          en: 'YOLOv8s training curves, normalized confusion matrix, and image preprocessing/segmentation stages.',
          id: 'Grafik pelatihan YOLOv8s, confusion matrix ternormalisasi, serta tahapan pra-pemrosesan dan segmentasi citra.',
        },
        alt: {
          en: 'Training loss and mAP charts for YOLOv8s, normalized confusion matrix, and preprocessing pipeline comparisons.',
          id: 'Grafik loss dan mAP pelatihan YOLOv8s, confusion matrix ternormalisasi, serta perbandingan tahap pra-pemrosesan citra.',
        },
      },
    ],
  },
  {
    id: 'video-competition-team',
    index: '04',
    title: {
      en: 'Video Competition Team',
      id: 'Tim Kompetisi Video',
    },
    year: '2025 - 2026',
    role: {
      en: 'Story Writer & Camera Operator',
      id: 'Penulis Cerita & Operator Kamera',
    },
    category: 'media-design',
    categoryLabel: {
      en: 'Media & Film',
      id: 'Media & Film',
    },
    summary: {
      en: 'Self-initiated creative video competition team combining storytelling, visual direction, and cinematography. 1st Place at Digital Canvas 2025 and Short Movie PEDITION 2026.',
      id: 'Tim proyek mandiri kompetisi video kreatif yang memadukan penceritaan, arahan visual, dan sinematografi. Meraih Juara 1 Digital Canvas 2025 dan Short Movie PEDITION 2026.',
    },
    concept: {
      en: 'This was a self-initiated group project formed to participate in creative video competitions. The team developed video concepts by combining storytelling, visual direction, and cinematography to communicate ideas through short-form audiovisual works.',
      id: 'Proyek kelompok mandiri untuk mengikuti kompetisi video kreatif. Tim mengembangkan konsep video dengan menggabungkan penceritaan, arahan visual, dan sinematografi melalui karya audiovisual berdurasi pendek.',
    },
    execution: {
      en: 'My role focused on story development and cinematography, adapting both narrative and visual execution to real production conditions: limited lighting gear, shifting shooting schedules, and unexpected on-set constraints requiring script adjustments while preserving the core message.',
      id: 'Peran saya berfokus pada pengembangan cerita dan sinematografi dengan menyesuaikan naskah serta eksekusi visual pada kondisi lapangan: keterbatasan pencahayaan, perubahan jadwal syuting, dan kendala tak terduga sambil menjaga pesan inti cerita.',
    },
    takeaway: {
      en: 'Learned to shape an idea into a structured story under real production limits, communicate concepts clearly, incorporate team perspectives, and make practical on-set decisions aligned with the original concept.',
      id: 'Belajar membentuk gagasan menjadi cerita terstruktur di tengah keterbatasan produksi, mengomunikasikan konsep dengan jelas, menampung masukan tim, dan mengambil keputusan praktis di lokasi syuting.',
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
          id: 'Instagram Reel 1',
        },
        url: 'https://www.instagram.com/reel/DZAhhqrK9fUViU2ySEo2UqpSkOfdGtTOpCef3U0/?stkn=Z3ZtbXp1aHRnYzV2',
      },
      {
        label: {
          en: 'Instagram Reel 2',
          id: 'Instagram Reel 2',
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
        id: 'Poster penghargaan Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026 beserta cuplikan adegan film.',
      },
      alt: {
        en: 'Collage of two first-place video competition award posters and four cinematography film stills including JOS Cookies and 2035.',
        id: 'Kolase dua poster juara pertama kompetisi video dan empat tangkapan adegan sinematografi termasuk JOS Cookies dan 2035.',
      },
    },
    gallery: [
      {
        src: '/images/projects/video-awards.webp',
        width: 880,
        height: 521,
        caption: {
          en: 'Juara 1 Digital Canvas 2025 (Kelompok JOS) and Juara 1 Short Movie PEDITION 2026 ("404: Humanity Not Found").',
          id: 'Juara 1 Digital Canvas 2025 (Kelompok JOS) dan Juara 1 Short Movie PEDITION 2026 ("404: Humanity Not Found").',
        },
        alt: {
          en: 'Two competition announcement posters awarding first place to Kelompok JOS at Digital Canvas 2025 and PEDITION 2026.',
          id: 'Dua poster pengumuman kompetisi yang memberikan juara pertama kepada Kelompok JOS pada Digital Canvas 2025 dan PEDITION 2026.',
        },
      },
      {
        src: '/images/projects/video-stills-cookies.webp',
        width: 438,
        height: 518,
        caption: {
          en: 'Warm close-up framing and prop continuity stills from the JOS Cookies sequence.',
          id: 'Framing close-up hangat dan cuplikan properti dari rangkaian adegan JOS Cookies.',
        },
        alt: {
          en: 'Two film stills showing a close-up of a JOS Cookies booklet and a person reading it outdoors.',
          id: 'Dua cuplikan film menampilkan close-up buklet JOS Cookies dan seseorang yang membacanya di luar ruangan.',
        },
      },
      {
        src: '/images/projects/video-stills-film.webp',
        width: 1174,
        height: 251,
        caption: {
          en: 'Contrast and lighting studies from the 2035 smartphone scene and monochrome desk shot.',
          id: 'Eksplorasi kontras dan pencahayaan dari adegan ponsel 2035 dan bidikan meja monokrom.',
        },
        alt: {
          en: 'Two widescreen film stills: a phone screen labeled 2035 in low light and a monochrome indoor desk scene.',
          id: 'Dua cuplikan film layar lebar: layar ponsel bertuliskan 2035 dalam cahaya redup dan adegan meja ruangan monokrom.',
        },
      },
    ],
  },
  {
    id: 'sintara-iot',
    index: '05',
    title: {
      en: 'SINTARA: Real-Time IoT Wearable Strap',
      id: 'SINTARA: Perangkat Wearable IoT Real-Time',
    },
    year: '2025',
    role: {
      en: 'IoT Hardware Engineer',
      id: 'IoT Hardware Engineer',
    },
    category: 'hardware-iot',
    categoryLabel: {
      en: 'Hardware & IoT',
      id: 'Perangkat Keras & IoT',
    },
    summary: {
      en: 'IoT wearable chest strap prototype built with ESP32, breadboard wiring, and body sensors, connected to a real-time web dashboard for physical activity monitoring.',
      id: 'Purwarupa chest strap wearable IoT berbasis ESP32, pengkabelan breadboard, dan sensor tubuh yang terhubung dengan dasbor web pemantauan aktivitas fisik secara real-time.',
    },
    concept: {
      en: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) is a group class project that developed an IoT wearable chest strap for monitoring users physical conditions and activities in real time, initiated from concerns about sedentary, screen-dependent lifestyles.',
      id: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) adalah proyek kelas berkelompok yang mengembangkan chest strap wearable IoT untuk memantau kondisi fisik dan aktivitas secara real-time, berangkat dari kekhawatiran gaya hidup sedentari.',
    },
    execution: {
      en: 'Focused on hardware development: arranging jumper wiring on the breadboard, connecting sensors, and testing component placement on the body. Resolved wiring and placement faults through iterative testing, and diagnosed a damaged ESP32 unit so it could be replaced.',
      id: 'Berfokus pada pengembangan perangkat keras: merangkai kabel jumper di breadboard, menghubungkan sensor, dan menguji posisi pemasangan di tubuh. Menyelesaikan kesalahan wiring dan penempatan lewat pengujian berulang serta melacak kerusakan ESP32 agar dapat diganti.',
    },
    takeaway: {
      en: 'Built hands-on experience in IoT hardware assembly, sensor integration, and fault diagnosis while coordinating hardware engineering with the web dashboard team.',
      id: 'Membangun pengalaman langsung dalam perakitan perangkat keras IoT, integrasi sensor, dan pelacakan gangguan sambil berkoordinasi lintas peran dengan tim dasbor web.',
    },
    tools: ['ESP32', 'Breadboard', 'Body Sensors', 'Troubleshooting', 'Web Dashboard'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Tidak tersedia tautan publik',
    },
    cover: {
      src: '/images/projects/sintara-hardware.webp',
      width: 1342,
      height: 464,
      caption: {
        en: 'Breadboard wiring stages, ESP32 sensor rig, enclosed chest-strap wearable prototype, and project team.',
        id: 'Tahap pengkabelan breadboard, rangkaian sensor ESP32, purwarupa chest strap tertutup di tubuh, dan tim proyek.',
      },
      alt: {
        en: 'Four photographs showing SINTARA breadboard wiring, ESP32 close-up, black wearable enclosure mounted on a chest harness, and the four-member student team.',
        id: 'Empat foto menampilkan pengkabelan breadboard SINTARA, tampilan dekat ESP32, kotak perangkat wearable hitam pada harness dada, dan empat anggota tim mahasiswa.',
      },
    },
    gallery: [
      {
        src: '/images/projects/sintara-hardware.webp',
        width: 1342,
        height: 464,
        caption: {
          en: 'Hardware build progression from breadboard wiring to mounted chest-strap enclosure and team presentation.',
          id: 'Perkembangan perakitan perangkat keras dari breadboard hingga casing chest strap terpasang dan dokumentasi tim.',
        },
        alt: {
          en: 'SINTARA hardware photos from breadboard prototype to chest-mounted wearable and group photo.',
          id: 'Foto perangkat keras SINTARA dari purwarupa breadboard hingga wearable di dada dan foto kelompok.',
        },
      },
      {
        src: '/images/projects/sintara-dashboard.webp',
        width: 1350,
        height: 260,
        caption: {
          en: 'Companion real-time monitoring web interface, status dashboard, and activity data analysis screens.',
          id: 'Antarmuka web pemantauan real-time, dasbor status kondisi, dan tampilan analisis data aktivitas.',
        },
        alt: {
          en: 'Three web dashboard screens showing real-time health monitoring, status overview cards, and bar charts for data analysis.',
          id: 'Tiga tampilan dasbor web yang menampilkan pemantauan kesehatan real-time, ringkasan status, dan grafik batang analisis data.',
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
      id: 'Relawan PDD',
    },
    category: 'media-design',
    categoryLabel: {
      en: 'Media & Design',
      id: 'Media & Desain',
    },
    summary: {
      en: 'Event photography, videography, and orientation graphic design supporting HIMA Ilmu Komputer annual welcome event for incoming Computer Science students.',
      id: 'Fotografi, videografi, dan desain grafis orientasi untuk mendukung acara tahunan HIMA Ilmu Komputer dalam menyambut mahasiswa baru Ilmu Komputer.',
    },
    concept: {
      en: 'Participated as a PDD volunteer in Interface, an annual event organized by HIMA Ilmu Komputer to welcome new Computer Science students through photography, videography, and graphic design.',
      id: 'Berpartisipasi sebagai relawan PDD pada Interface, acara tahunan HIMA Ilmu Komputer untuk menyambut mahasiswa baru Ilmu Komputer melalui fotografi, videografi, dan desain grafis.',
    },
    execution: {
      en: 'Handled event documentation through photography and videography, created banners and educational slides, and organized media archives for publication. Clarified cross-division briefs and adapted visual assets when field conditions differed from initial plans.',
      id: 'Menangani dokumentasi acara melalui fotografi dan videografi, merancang banner serta materi slide edukasi, dan merapikan arsip publikasi. Mengklarifikasi informasi lintas divisi dan menyesuaikan aset visual saat kondisi lapangan berubah.',
    },
    takeaway: {
      en: 'Strengthened cross-division communication, adaptability under live event deadlines, and structured management of documentation archives and publication design.',
      id: 'Memperkuat komunikasi lintas divisi, fleksibilitas di bawah tenggat acara langsung, serta manajemen arsip dokumentasi dan desain publikasi secara terstruktur.',
    },
    tools: ['Graphic Design', 'Photography', 'Videography', 'Publication Archives'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Tidak tersedia tautan publik',
    },
    cover: {
      src: '/images/projects/interface-graphics.webp',
      width: 1342,
      height: 578,
      caption: {
        en: 'Event header banners and student orientation infographic slides ("How To Message Lecturer").',
        id: 'Banner acara dan rangkaian slide infografis orientasi mahasiswa ("How To Message Lecturer").',
      },
      alt: {
        en: 'Graphic design set for INTERFACE 2025 including Alergi Makanan and INTERFACE headers and eight pastel educational slides on messaging lecturers.',
        id: 'Rangkaian desain grafis INTERFACE 2025 mencakup header Alergi Makanan dan INTERFACE serta delapan slide edukasi etika menghubungi dosen.',
      },
    },
    gallery: [
      {
        src: '/images/projects/interface-graphics.webp',
        width: 1342,
        height: 578,
        caption: {
          en: 'Visual identity banners and publication carousel slides designed for new students.',
          id: 'Banner identitas visual dan slide karusel publikasi yang dirancang untuk mahasiswa baru.',
        },
        alt: {
          en: 'Collection of INTERFACE 2025 banners and illustrated orientation slides.',
          id: 'Kumpulan banner dan slide orientasi bergambar untuk INTERFACE 2025.',
        },
      },
      {
        src: '/images/projects/interface-docs.webp',
        width: 1336,
        height: 256,
        caption: {
          en: 'On-site event documentation photography capturing committee and student groups.',
          id: 'Fotografi dokumentasi lapangan yang merekam kebersamaan panitia dan mahasiswa baru.',
        },
        alt: {
          en: 'Three group photographs documenting committee members and incoming Computer Science students during INTERFACE 2025.',
          id: 'Tiga foto kelompok dokumentasi panitia dan mahasiswa baru Ilmu Komputer selama INTERFACE 2025.',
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
      id: 'Beradaptasi pada kondisi nyata.',
    },
    body: {
      en: 'Whether filming under limited lighting or debugging an ESP32 on a breadboard, keeping the core goal intact matters more than sticking rigidly to the first draft.',
      id: 'Baik saat syuting dengan pencahayaan terbatas maupun melacak gangguan ESP32 di breadboard, menjaga tujuan inti lebih penting daripada bertahan kaku pada rencana awal.',
    },
  },
  {
    num: '02',
    lead: {
      en: 'Connect every layer of the workflow.',
      id: 'Hubungkan setiap lapisan alur kerja.',
    },
    body: {
      en: 'From table QR menus and 3D seating maps to kitchen queues and owner reports, software works best when every user role stays synchronized.',
      id: 'Dari menu QR meja dan peta kursi 3D hingga antrean dapur dan laporan pemilik, perangkat lunak bekerja optimal ketika setiap peran pengguna saling tersinkronisasi.',
    },
  },
  {
    num: '03',
    lead: {
      en: 'Evaluate before shipping.',
      id: 'Ukur hasil sebelum dipakai.',
    },
    body: {
      en: 'In computer vision and hardware alike, testing wiring configurations, confusion matrices, and mAP curves turns separate components into a reliable system.',
      id: 'Baik pada computer vision maupun perangkat keras, pengujian rangkaian, confusion matrix, dan kurva mAP menyatukan komponen terpisah menjadi sistem yang andal.',
    },
  },
  {
    num: '04',
    lead: {
      en: 'Visual craft supports clarity.',
      id: 'Kualitas visual memperkuat pesan.',
    },
    body: {
      en: 'Framing, lighting, layered fog, and structured graphic hierarchy guide attention so both interactive worlds and practical tools feel clear to navigate.',
      id: 'Framing, pencahayaan, kabut berlapis, dan hierarki grafis terstruktur membantu mengarahkan perhatian agar dunia interaktif maupun aplikasi praktis mudah dipahami.',
    },
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    year: '2025',
    title: {
      en: 'IoT Hardware Prototyping · SINTARA',
      id: 'Purwarupa Perangkat Keras IoT · SINTARA',
    },
    desc: {
      en: 'Designed and wired the breadboard and sensor layout for an ESP32 wearable chest strap, troubleshooting hardware faults and connecting it with a real-time monitoring dashboard.',
      id: 'Merancang dan merangkai breadboard serta sensor untuk chest strap wearable ESP32, melacak gangguan perangkat keras, dan mengintegrasikannya dengan dasbor pemantauan real-time.',
    },
  },
  {
    year: '2025',
    title: {
      en: 'Visual Documentation & Design · INTERFACE 2025',
      id: 'Dokumentasi Visual & Desain · INTERFACE 2025',
    },
    desc: {
      en: 'Joined the PDD volunteer team for HIMA Ilmu Komputer annual student welcome event, delivering photography, videography, orientation slide graphics, and publication archives.',
      id: 'Bergabung dalam tim relawan PDD acara tahunan HIMA Ilmu Komputer untuk fotografi, videografi, desain grafis materi orientasi, dan pengelolaan arsip publikasi.',
    },
  },
  {
    year: '2025 - 2026',
    title: {
      en: 'Storytelling & Cinematography · Kelompok "JOS"',
      id: 'Penceritaan & Sinematografi · Kelompok "JOS"',
    },
    desc: {
      en: 'Served as Story Writer and Camera Operator in creative video competitions, winning 1st Place at Digital Canvas 2025 and 1st Place Short Movie at PEDITION 2026.',
      id: 'Berperan sebagai Penulis Cerita dan Operator Kamera dalam kompetisi video kreatif, meraih Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026.',
    },
  },
  {
    year: '2026',
    title: {
      en: 'Web Systems, Computer Vision & Unity 6 · UNNES',
      id: 'Sistem Web, Computer Vision & Unity 6 · UNNES',
    },
    desc: {
      en: 'Built the Burjo Mang Kusnadi digital ordering web app (Node.js, SQLite, Three.js, SSE), co-developed the SIDIK vehicle recognition pipeline (YOLOv8s, EasyOCR, ResNet50), and developed Game Forest in Unity 6 URP and Blender.',
      id: 'Membangun aplikasi pemesanan digital Burjo Mang Kusnadi (Node.js, SQLite, Three.js, SSE), mengembangkan pipeline pengenalan kendaraan SIDIK (YOLOv8s, EasyOCR, ResNet50), serta membuat Game Forest dengan Unity 6 URP dan Blender.',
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
      'Portofolio Muhammad Nabil Fikri, mahasiswa semester 5 Universitas Negeri Semarang: sistem web, computer vision, game 3D Unity 6, perangkat keras IoT, dan produksi video.',
    skipLink: 'Loncat ke konten utama',
    bootSkip: 'Lewati intro',
    navAbout: 'Tentang',
    navWork: 'Karya',
    navPhilosophy: 'Prinsip',
    navJourney: 'Perjalanan',
    navContact: 'Kontak',
    menuLabel: 'Menu',
    themeToDark: 'Gelap',
    themeToLight: 'Terang',
    themeAriaDark: 'Ganti ke mode gelap',
    themeAriaLight: 'Ganti ke mode terang',
    langAria: 'Ganti bahasa ke Bahasa Inggris',
    fxPause: 'Jeda FX',
    fxPlay: 'Putar FX',
    fxAriaPause: 'Jeda animasi latar ambien',
    fxAriaPlay: 'Lanjutkan animasi latar ambien',
    heroTag: 'Mahasiswa Semester 5 · Universitas Negeri Semarang',
    heroLine: 'Membangun sistem web, pipeline computer vision, dunia 3D, dan cerita visual.',
    heroSub:
      'Mahasiswa Ilmu Komputer yang mengerjakan web full-stack, computer vision YOLOv8, lingkungan 3D Unity 6, perangkat keras ESP32, dan sinematografi film pendek.',
    heroScroll: 'Gulir untuk menjelajah',
    aboutHead: 'Tentang',
    aboutLead:
      'Saya senang mengerjakan proyek di titik temu rekayasa sistem dan penceritaan visual, mengubah masalah nyata menjadi antarmuka, purwarupa, dan dunia interaktif.',
    aboutP1:
      'Sebagai mahasiswa semester 5 di Universitas Negeri Semarang, proyek terdokumentasi saya mencakup pengembangan web full-stack (Node.js, SQLite, Three.js, Server-Sent Events), pipeline computer vision multi-model (YOLOv8s, EasyOCR, ResNet50), dan pengembangan game 3D atmosferik di Unity 6 URP serta Blender.',
    aboutP2:
      'Di luar perangkat lunak, saya juga merakit purwarupa perangkat keras IoT berbasis ESP32 di breadboard (SINTARA) serta terlibat dalam produksi kreatif sebagai penulis cerita, operator kamera, dan relawan PDD acara kampus (Digital Canvas 2025, PEDITION 2026, INTERFACE 2025).',
    workHead: 'Karya Pilihan',
    filterAll: 'Semua',
    filterSoftwareAi: 'Perangkat Lunak & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Perangkat Keras & IoT',
    filterMediaDesign: 'Media & Desain',
    searchLabel: 'Filter proyek',
    searchPlaceholder: 'Cari Unity, ESP32, YOLO, Three.js...',
    showingPrefix: 'Menampilkan',
    showingOf: 'dari',
    showingUnit: 'proyek',
    emptyTitle: 'Tidak ada proyek yang cocok dengan filter ini.',
    emptyBody: 'Belum ada proyek terdokumentasi yang sesuai dengan kategori dan kata kunci tersebut. Atur ulang filter untuk melihat keenam proyek.',
    emptyReset: 'Atur Ulang Filter',
    readCaseStudy: 'Buka Studi Kasus',
    yearLabel: 'Tahun',
    roleLabel: 'Peran',
    linkLabel: 'Publikasi',
    modalClose: 'Tutup',
    modalConcept: 'Konsep',
    modalExecution: 'Peran & Eksekusi',
    modalTakeaway: 'Pembelajaran & Catatan Teknis',
    modalTools: 'Alat & Stack',
    modalEvidence: 'Hasil Terdokumentasi',
    modalPlates: 'Galeri Visual',
    modalPrevPlate: 'Gambar sebelumnya',
    modalNextPlate: 'Gambar berikutnya',
    modalLoading: 'Memuat gambar visual...',
    modalImgError: 'Gambar gagal dimuat. Muat ulang halaman atau pilih gambar lain di bawah.',
    philosophyHead: 'Prinsip Kerja',
    journeyHead: 'Perjalanan',
    contactHead: 'Mari Berkarya',
    contactLead: 'Terbuka untuk kolaborasi dan proyek baru.',
    copyEmail: 'Salin Email',
    copySuccess: 'Alamat email berhasil disalin.',
    copyError: 'Akses papan klip diblokir. Salin nabilfikri2209@gmail.com secara manual.',
    statusbarRight: 'Astro · TypeScript · GSAP · Universitas Negeri Semarang',
  },
} as const;
