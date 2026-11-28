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
  layoutVariant: 'flagship' | 'exhibition';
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

export interface DisciplineItem {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  tools: string[];
  relatedProjects: string[];
}

export const PROFILE = {
  name: 'Muhammad Nabil Fikri',
  shortMark: 'Nabil Fikri',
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
    layoutVariant: 'flagship',
    summary: {
      en: 'Digital ordering and management information system connecting customer QR ordering, 3D seat selection, kitchen queues, and owner sales reports in one web app.',
      id: 'Sistem informasi pemesanan dan manajemen digital yang menghubungkan pemesanan QR pelanggan, pemilihan meja 3D, antrean dapur, dan laporan penjualan pemilik dalam satu aplikasi web.',
    },
    concept: {
      en: 'Website digital ordering and management information system for Burjo Mang Kusnadi, connecting customer ordering, restaurant staff operations, and owner analytics within one web application.',
      id: 'Aplikasi web pemesanan digital dan sistem informasi manajemen untuk Burjo Mang Kusnadi yang menghubungkan alur pemesanan pelanggan, operasional staf restoran, dan analitik pemilik dalam satu sistem terpadu.',
    },
    execution: {
      en: 'The application supports table-based QR ordering and pre-orders, an interactive 3D seat selector, live order tracking, and QRIS sandbox payments. Staff can manage kitchen queues, cashier orders, and menu availability, while owners can monitor sales, update menus, and generate reports.',
      id: 'Aplikasi ini mendukung pemesanan berbasis QR di meja dan pre-order, pemilih tempat duduk 3D interaktif, pelacakan pesanan langsung, serta simulasi pembayaran QRIS. Staf dapat mengelola antrean dapur, kasir, dan ketersediaan menu, sementara pemilik memantau penjualan, memperbarui menu, dan membuat laporan.',
    },
    takeaway: {
      en: 'Built with a responsive HTML, CSS, and JavaScript frontend paired with Node.js and SQLite, using Server-Sent Events for live updates and Three.js for seating visualization. The project explores how clear interface design and connected workflows simplify restaurant operations.',
      id: 'Dibangun menggunakan frontend responsif HTML, CSS, dan JavaScript bersama Node.js dan SQLite, memanfaatkan Server-Sent Events untuk pembaruan langsung dan Three.js untuk visualisasi tata letak kursi. Proyek ini mengeksplorasi bagaimana antarmuka yang jelas dan alur kerja terhubung menyederhanakan operasional restoran.',
    },
    tools: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite', 'Three.js', 'Server-Sent Events'],
    links: [
      {
        label: {
          en: 'View GitHub Repository',
          id: 'Buka Repositori GitHub',
        },
        url: 'https://github.com/justmabion/webSIM',
      },
    ],
    cover: {
      src: '/images/projects/burjo-overview.webp',
      width: 685,
      height: 438,
      caption: {
        en: 'Desktop ordering interface, 3D seat selector, staff queue panel, owner sales summary, and mobile QR menu.',
        id: 'Antarmuka pemesanan desktop, pemilih kursi 3D, panel antrean staf, ringkasan penjualan pemilik, dan menu QR mobile.',
      },
      alt: {
        en: 'Screens from the Burjo Mang Kusnadi web application showing menu list, 3D table map, order tracking, staff queue, owner sales analytics, and mobile ordering.',
        id: 'Tangkapan layar aplikasi web Burjo Mang Kusnadi yang menampilkan daftar menu, peta meja 3D, pelacakan pesanan, antrean staf, analitik penjualan pemilik, dan pemesanan mobile.',
      },
    },
    gallery: [
      {
        src: '/images/projects/burjo-overview.webp',
        width: 685,
        height: 438,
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
        width: 452,
        height: 142,
        caption: {
          en: 'Desktop menu catalog and Three.js interactive 3D seat selector modal.',
          id: 'Katalog menu desktop dan modal pemilih tempat duduk 3D interaktif berbasis Three.js.',
        },
        alt: {
          en: 'Desktop menu view next to the interactive 3D seating plan modal.',
          id: 'Tampilan menu desktop berdampingan dengan modal denah kursi 3D interaktif.',
        },
      },
      {
        src: '/images/projects/burjo-ops.webp',
        width: 452,
        height: 285,
        caption: {
          en: 'Live order status, kitchen queue board, owner sales summary, and menu editor.',
          id: 'Status pesanan langsung, papan antrean dapur, ringkasan penjualan pemilik, dan editor menu.',
        },
        alt: {
          en: 'Four operational views: customer order tracking, staff kitchen queue, owner sales dashboard, and menu price editor.',
          id: 'Empat tampilan operasional: pelacakan pesanan pelanggan, antrean dapur staf, dasbor penjualan pemilik, dan editor harga menu.',
        },
      },
      {
        src: '/images/projects/burjo-mobile.webp',
        width: 198,
        height: 430,
        caption: {
          en: 'Mobile QR ordering flow with category tabs and sticky cart bar.',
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
    layoutVariant: 'flagship',
    summary: {
      en: 'Ongoing atmospheric 3D adventure coursework project built in Unity 6 URP and Blender, focusing on nocturnal forest lighting, layered fog, and environmental storytelling.',
      id: 'Proyek kuliah game petualangan 3D atmosferik yang sedang berjalan di Unity 6 URP dan Blender, berfokus pada pencahayaan hutan malam, kabut berlapis, dan penceritaan visual lingkungan.',
    },
    concept: {
      en: 'Game Forest is an ongoing university coursework project exploring atmospheric 3D adventure game development in Unity 6, with a focus on nocturnal forest environments and visual storytelling.',
      id: 'Game Forest adalah proyek kuliah yang sedang berlangsung untuk mengeksplorasi pengembangan game petualangan 3D atmosferik di Unity 6, dengan fokus pada lingkungan hutan malam dan penceritaan visual.',
    },
    execution: {
      en: 'The first map features a moonlit forest trail, a cabin, a broken bridge, player movement and animation, layered fog, and custom wilderness color grading. The second map is in development, with sculpted terrain, PBR textures, a flow-mapped river, instanced grass, and animated mist.',
      id: 'Peta pertama menampilkan jalur hutan di bawah cahaya bulan, kabin kayu, jembatan rusak, pergerakan serta animasi pemain, kabut berlapis, dan gradasi warna alam liar khusus. Peta kedua sedang dikembangkan dengan terrain pahatan, tekstur PBR, sungai berbasis flow map, rumput instanced, dan kabut bergerak.',
    },
    takeaway: {
      en: 'The project combines Unity 6 Universal Render Pipeline and Blender for mesh sculpting, texture baking, and flow maps. It investigates how lighting, shaders, environmental composition, and rendering optimization work together in a playable scene.',
      id: 'Proyek ini memadukan Unity 6 Universal Render Pipeline dan Blender untuk pemahatan mesh, baking tekstur, serta pembuatan flow map. Proyek ini mengkaji bagaimana pencahayaan, shader, komposisi lingkungan, dan optimasi rendering mendukung dunia yang dapat dimainkan.',
    },
    tools: ['Unity 6', 'URP', 'Blender', 'PBR Texturing', 'Flow Maps', 'Custom Shaders'],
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
      width: 622,
      height: 312,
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
        width: 622,
        height: 312,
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
        width: 326,
        height: 181,
        caption: {
          en: 'Dark forest pathway showcasing depth fog and foliage silhouette framing.',
          id: 'Jalur hutan gelap yang menonjolkan kabut kedalaman dan komposisi siluet pepohonan.',
        },
        alt: {
          en: 'Character walking along a dimly lit 3D forest path surrounded by tall trees and mist.',
          id: 'Karakter berjalan di sepanjang jalur hutan 3D redup yang dikelilingi pohon tinggi dan kabut.',
        },
      },
      {
        src: '/images/projects/game-forest-bridge.webp',
        width: 325,
        height: 183,
        caption: {
          en: 'Broken bridge overlooking a misty ravine in the first map.',
          id: 'Jembatan rusak di tepi jurang berkabut pada peta pertama.',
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
    layoutVariant: 'flagship',
    summary: {
      en: 'Collaborative computer vision pipeline combining YOLOv8s, EasyOCR, and ResNet50 to identify vehicle types, body colors, Indonesian license plates, and registration regions.',
      id: 'Pipeline computer vision kolaboratif yang menggabungkan YOLOv8s, EasyOCR, dan ResNet50 untuk mengenali jenis kendaraan, warna bodi, nomor pelat Indonesia, dan wilayah registrasi.',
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
      en: 'The YOLOv8s license plate detector achieved 96.62% mAP@50 and 74.39% mAP@50-95 on the notebook evaluation. The project demonstrates how separate computer vision models can be evaluated and integrated into a practical recognition workflow.',
      id: 'Detektor pelat nomor YOLOv8s mencapai 96.62% mAP@50 dan 74.39% mAP@50-95 pada evaluasi notebook. Proyek ini menunjukkan bagaimana beberapa model computer vision yang terpisah dapat dievaluasi dan diintegrasikan ke dalam sistem pengenalan yang praktis.',
    },
    tools: ['YOLOv8s', 'EasyOCR', 'ResNet50', 'Python', 'OpenCV', 'Google Colab'],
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
      width: 684,
      height: 252,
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
        width: 684,
        height: 252,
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
        width: 682,
        height: 147,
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
    layoutVariant: 'exhibition',
    summary: {
      en: 'Self-initiated creative video competition team combining storytelling, visual direction, and cinematography, winning 1st Place at Digital Canvas 2025 and PEDITION 2026.',
      id: 'Tim proyek mandiri untuk kompetisi video kreatif yang memadukan penceritaan, arahan visual, dan sinematografi, meraih Juara 1 Digital Canvas 2025 dan Juara 1 Short Movie PEDITION 2026.',
    },
    concept: {
      en: 'This was a self-initiated group project formed to participate in creative video competitions. The team developed video concepts by combining storytelling, visual direction, and cinematography to communicate ideas through short-form audiovisual works.',
      id: 'Proyek kelompok mandiri yang dibentuk untuk mengikuti kompetisi video kreatif. Tim mengembangkan konsep video dengan menggabungkan penceritaan, arahan visual, dan sinematografi guna menyampaikan gagasan melalui karya audiovisual berdurasi pendek.',
    },
    execution: {
      en: 'My role focused on story development and cinematography, adapting both narrative and visual execution to real production conditions. During filming, we handled limited lighting equipment, shifting shooting schedules that changed the intended atmosphere, and unexpected constraints requiring script adjustments while preserving the core message through framing, lighting, and visual details.',
      id: 'Peran saya berfokus pada pengembangan cerita dan sinematografi dengan menyesuaikan naskah serta eksekusi visual terhadap kondisi produksi di lapangan. Saat syuting, kami menghadapi keterbatasan pencahayaan, perubahan jadwal yang memengaruhi suasana, serta kondisi tak terduga yang menuntut penyesuaian alur sambil menjaga pesan utama melalui framing, cahaya, dan detail visual.',
    },
    takeaway: {
      en: 'Through these competitions, I learned to shape an idea into a structured story under real production limits, communicate concepts clearly, incorporate team perspectives, and make practical on-set decisions so the final film stays aligned with its original concept.',
      id: 'Melalui kompetisi ini, saya belajar membentuk gagasan menjadi cerita terstruktur di tengah keterbatasan produksi, mengomunikasikan konsep dengan jelas, menampung sudut pandang tim, dan mengambil keputusan praktis di lokasi agar hasil akhir tetap selaras dengan konsep awal.',
    },
    tools: ['Story Development', 'Cinematography', 'Camera Operation', 'Visual Direction'],
    evidence: {
      en: '1st Place Digital Canvas 2025 (Kelompok JOS) & 1st Place Short Movie PEDITION 2026',
      id: 'Juara 1 Digital Canvas 2025 (Kelompok JOS) & Juara 1 Short Movie PEDITION 2026',
    },
    links: [
      {
        label: {
          en: 'Watch Instagram Reel 1',
          id: 'Tonton Instagram Reel 1',
        },
        url: 'https://www.instagram.com/reel/DZAhhqrK9fUViU2ySEo2UqpSkOfdGtTOpCef3U0/?stkn=Z3ZtbXp1aHRnYzV2',
      },
      {
        label: {
          en: 'Watch Instagram Reel 2',
          id: 'Tonton Instagram Reel 2',
        },
        url: 'https://www.instagram.com/reels/DQHkosLCX_M/',
      },
    ],
    cover: {
      src: '/images/projects/video-overview.webp',
      width: 690,
      height: 401,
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
        width: 451,
        height: 261,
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
        width: 225,
        height: 260,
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
        width: 612,
        height: 137,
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
    layoutVariant: 'exhibition',
    summary: {
      en: 'Group class IoT wearable chest strap prototype with ESP32 and body sensors paired with a real-time web monitoring dashboard for physical activity awareness.',
      id: 'Purwarupa chest strap wearable IoT proyek kelas berbasis ESP32 dan sensor tubuh yang terintegrasi dengan dasbor web pemantauan real-time untuk kesadaran aktivitas fisik.',
    },
    concept: {
      en: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) is a group class project that developed an IoT wearable chest strap for monitoring users physical conditions and activities in real time, motivated by sedentary, screen-dependent lifestyles.',
      id: 'SINTARA (Sistem Integritas Tubuh dan Aktivitas Real-Time) adalah proyek kelas berkelompok yang mengembangkan chest strap wearable IoT untuk memantau kondisi fisik dan aktivitas pengguna secara real-time, dilatarbelakangi gaya hidup sedentari yang bergantung pada layar.',
    },
    execution: {
      en: 'My main contribution focused on hardware development: arranging jumper wiring on the breadboard, connecting sensors, and testing component placement on the body. We resolved wiring errors and placement issues through repeated testing, and when the ESP32 failed to operate, I helped troubleshoot and identify the damaged unit so it could be replaced.',
      id: 'Kontribusi utama saya berfokus pada pengembangan perangkat keras: merangkai kabel jumper di breadboard, menghubungkan sensor, dan menguji posisi pemasangan di tubuh. Kami menyelesaikan kendala pengkabelan serta penempatan sensor melalui pengujian berulang, termasuk melacak kerusakan saat ESP32 gagal beroperasi agar komponen dapat diganti.',
    },
    takeaway: {
      en: 'The project built practical skills in IoT hardware assembly, sensor integration, wiring, and fault diagnosis, while reinforcing cross-role coordination between hardware prototyping and web dashboard development.',
      id: 'Proyek ini memberi pengalaman praktis dalam perakitan perangkat keras IoT, integrasi sensor, pengkabelan, dan pelacakan gangguan, sekaligus memperkuat koordinasi lintas peran antara purwarupa perangkat keras dan pengembangan dasbor web.',
    },
    tools: ['ESP32', 'Breadboard Prototyping', 'Body Sensors', 'Hardware Troubleshooting', 'Web Dashboard'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Tidak tersedia tautan publik',
    },
    cover: {
      src: '/images/projects/sintara-hardware.webp',
      width: 690,
      height: 238,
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
        width: 690,
        height: 238,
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
        width: 692,
        height: 135,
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
    layoutVariant: 'exhibition',
    summary: {
      en: 'Photography, videography, and graphic design support for HIMA Ilmu Komputer annual onboarding event welcoming new Computer Science students.',
      id: 'Dukungan fotografi, videografi, dan desain grafis untuk acara tahunan HIMA Ilmu Komputer dalam menyambut mahasiswa baru Ilmu Komputer.',
    },
    concept: {
      en: 'Participated as a PDD volunteer in Interface, an annual event organized by HIMA Ilmu Komputer to welcome new Computer Science students through photography, videography, and graphic design.',
      id: 'Berpartisipasi sebagai relawan divisi PDD pada Interface, acara tahunan HIMA Ilmu Komputer untuk menyambut mahasiswa baru Ilmu Komputer melalui fotografi, videografi, dan desain grafis.',
    },
    execution: {
      en: 'I handled live event documentation through photography and videography, produced visual banners and educational slides, and organized media archives for publication. When cross-division miscommunication and changing field conditions arose, I clarified briefs and adjusted visual assets and coverage approaches to stay consistent with the event identity.',
      id: 'Saya menangani dokumentasi acara melalui fotografi dan videografi, membuat banner visual serta materi edukasi, dan merapikan arsip publikasi. Saat terjadi miskomunikasi antar divisi dan perubahan kondisi lapangan, saya mengklarifikasi informasi serta menyesuaikan pendekatan dokumentasi dan aset visual agar tetap selaras dengan identitas acara.',
    },
    takeaway: {
      en: 'The event strengthened cross-division communication, adaptability under live event deadlines, and structured management of both documentation archives and graphic deliverables.',
      id: 'Pengalaman ini melatih komunikasi lintas divisi, kemampuan beradaptasi di bawah tenggat acara langsung, serta pengelolaan arsip dokumentasi dan desain publikasi secara terstruktur.',
    },
    tools: ['Graphic Design', 'Event Photography', 'Videography', 'Publication Archives'],
    links: [],
    linkNote: {
      en: 'No public link available',
      id: 'Tidak tersedia tautan publik',
    },
    cover: {
      src: '/images/projects/interface-graphics.webp',
      width: 690,
      height: 297,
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
        width: 690,
        height: 297,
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
        width: 685,
        height: 133,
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

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: 'A',
    title: {
      en: 'Web Systems & Interactive Interfaces',
      id: 'Sistem Web & Antarmuka Interaktif',
    },
    description: {
      en: 'Connecting customer-facing interfaces, live status updates, and operational dashboards into structured full-stack web applications.',
      id: 'Menghubungkan antarmuka pengguna, pembaruan status langsung, dan dasbor operasional ke dalam aplikasi web full-stack yang terstruktur.',
    },
    tools: ['HTML / CSS / JS', 'TypeScript', 'Node.js', 'SQLite', 'Three.js', 'SSE'],
    relatedProjects: ['Digital Ordering Website: Burjo Mang Kusnadi'],
  },
  {
    index: 'B',
    title: {
      en: 'Computer Vision & Applied Machine Learning',
      id: 'Computer Vision & Pembelajaran Mesin Terapan',
    },
    description: {
      en: 'Building and evaluating multi-model recognition pipelines from preprocessing and cropping to detection, OCR, and classification.',
      id: 'Membangun dan mengevaluasi pipeline pengenalan multi-model mulai dari pra-pemrosesan dan pemotongan objek hingga deteksi, OCR, dan klasifikasi.',
    },
    tools: ['YOLOv8s', 'EasyOCR', 'ResNet50', 'Python', 'Model Evaluation'],
    relatedProjects: ['SIDIK'],
  },
  {
    index: 'C',
    title: {
      en: '3D Game Environments & Visual Storytelling',
      id: 'Lingkungan Game 3D & Penceritaan Visual',
    },
    description: {
      en: 'Crafting atmospheric 3D scenes, cinematography, and graphic systems where lighting, framing, and narrative pacing work together.',
      id: 'Merancang adegan 3D atmosferik, sinematografi, dan materi grafis di mana pencahayaan, komposisi, dan alur cerita saling mendukung.',
    },
    tools: ['Unity 6 URP', 'Blender', 'Cinematography', 'Story Writing', 'Graphic Design'],
    relatedProjects: ['Game Forest (Unity 6)', 'Video Competition Team', 'INTERFACE 2025'],
  },
  {
    index: 'D',
    title: {
      en: 'IoT Hardware Prototyping',
      id: 'Purwarupa Perangkat Keras IoT',
    },
    description: {
      en: 'Assembling breadboard circuits, integrating body sensors with ESP32 microcontrollers, and diagnosing physical hardware faults.',
      id: 'Merakit rangkaian breadboard, mengintegrasikan sensor tubuh dengan mikrokontroler ESP32, serta melacak gangguan perangkat keras secara langsung.',
    },
    tools: ['ESP32', 'Breadboard Wiring', 'Sensor Integration', 'Troubleshooting'],
    relatedProjects: ['SINTARA'],
  },
];

export const UI_COPY = {
  en: {
    siteTitle: 'Muhammad Nabil Fikri | Portfolio',
    siteDescription:
      'Selected projects by Muhammad Nabil Fikri, 5th semester Computer Science student at Universitas Negeri Semarang: web systems, computer vision, Unity 6 3D games, IoT hardware, and video production.',
    skipLink: 'Skip to main content',
    navWorks: 'Selected Works',
    navPractice: 'Practice',
    navContact: 'Contact',
    menuLabel: 'Menu',
    closeMenu: 'Close menu',
    themeToDark: 'Dark',
    themeToLight: 'Light',
    themeAriaDark: 'Switch to dark theme',
    themeAriaLight: 'Switch to light theme',
    langAria: 'Switch language to Bahasa Indonesia',
    heroRoleLine: '5th semester student at Universitas Negeri Semarang',
    heroHeadline: 'Building web systems, computer vision pipelines, 3D worlds, and visual stories.',
    heroLead:
      'Six documented projects from 2025 to 2026 across software engineering, Unity 6 game development, IoT hardware prototyping, and audiovisual direction.',
    heroPrimaryCta: 'View Selected Works',
    heroSecondaryCta: 'Contact Directly',
    heroMetaIndexLabel: 'Archive Scope',
    heroMetaIndexValue: '6 Projects (2025 - 2026)',
    heroMetaBaseLabel: 'Institution',
    heroMetaBaseValue: 'Universitas Negeri Semarang',
    heroMetaFocusLabel: 'Featured Plate',
    heroSpecimenAction: 'Inspect Game Forest Case Study',
    worksHeading: 'Selected Works',
    worksIntro:
      'Every entry below documents a real academic, competition, or campus project with its role, technical execution, and visual evidence.',
    filterAll: 'All',
    filterSoftwareAi: 'Software & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Hardware & IoT',
    filterMediaDesign: 'Media & Design',
    searchLabel: 'Filter by keyword',
    searchPlaceholder: 'Try Unity, ESP32, YOLO, Three.js...',
    showingPrefix: 'Showing',
    showingOf: 'of',
    showingUnit: 'projects',
    emptyTitle: 'No projects match that filter.',
    emptyBody: 'No documented project contains your current category and keyword combination. Clear the filter to view all six projects.',
    emptyReset: 'Reset Filter',
    yearLabel: 'Year',
    roleLabel: 'Role',
    linkLabel: 'Publication',
    readCaseStudy: 'Read Case Study',
    modalClose: 'Close case study',
    modalConcept: 'Concept',
    modalExecution: 'Role & Execution',
    modalTakeaway: 'Reflection & Technical Notes',
    modalTools: 'Tools & Methods',
    modalEvidence: 'Documented Outcome',
    modalPlates: 'Visual Plates',
    modalPrevPlate: 'Previous plate',
    modalNextPlate: 'Next plate',
    modalLoading: 'Loading visual plate...',
    modalImgError: 'This visual plate could not be loaded. Refresh the page or inspect another plate below.',
    practiceHeading: 'Practice & Disciplines',
    practiceLead:
      'My coursework and team projects move between engineering systems and visual craft. Working across both sides helps me connect technical constraints with how people actually see and use a product.',
    practiceProjectsLabel: 'Documented in',
    contactHeading: 'Get in Touch',
    contactLead:
      'Available for student collaborations, web development, Unity 3D coursework exchange, or creative production inquiries.',
    contactEmailLabel: 'Email',
    contactPhoneLabel: 'Phone',
    contactLinkedinLabel: 'LinkedIn',
    contactGithubLabel: 'GitHub',
    copyEmail: 'Copy Email',
    copySuccess: 'Email address copied to clipboard.',
    copyError: 'Clipboard access blocked. Select and copy nabilfikri2209@gmail.com manually.',
    footerNote: 'Compiled from documented projects (2025 - 2026). Built with Astro, TypeScript, CSS, and GSAP.',
    backToTop: 'Back to top',
  },
  id: {
    siteTitle: 'Muhammad Nabil Fikri | Portofolio',
    siteDescription:
      'Karya pilihan Muhammad Nabil Fikri, mahasiswa semester 5 Universitas Negeri Semarang: sistem web, computer vision, game 3D Unity 6, perangkat keras IoT, dan produksi video.',
    skipLink: 'Loncat ke konten utama',
    navWorks: 'Karya Pilihan',
    navPractice: 'Bidang Kerja',
    navContact: 'Kontak',
    menuLabel: 'Menu',
    closeMenu: 'Tutup menu',
    themeToDark: 'Gelap',
    themeToLight: 'Terang',
    themeAriaDark: 'Ganti ke mode gelap',
    themeAriaLight: 'Ganti ke mode terang',
    langAria: 'Ganti bahasa ke Bahasa Inggris',
    heroRoleLine: 'Mahasiswa semester 5 di Universitas Negeri Semarang',
    heroHeadline: 'Membangun sistem web, pipeline computer vision, dunia 3D, dan cerita visual.',
    heroLead:
      'Enam proyek terdokumentasi dari 2025 hingga 2026 yang mencakup rekayasa perangkat lunak, pengembangan game Unity 6, purwarupa perangkat keras IoT, dan produksi audiovisual.',
    heroPrimaryCta: 'Lihat Karya Pilihan',
    heroSecondaryCta: 'Hubungi Langsung',
    heroMetaIndexLabel: 'Cakupan Arsip',
    heroMetaIndexValue: '6 Proyek (2025 - 2026)',
    heroMetaBaseLabel: 'Institusi',
    heroMetaBaseValue: 'Universitas Negeri Semarang',
    heroMetaFocusLabel: 'Visual Sorotan',
    heroSpecimenAction: 'Buka Studi Kasus Game Forest',
    worksHeading: 'Karya Pilihan',
    worksIntro:
      'Setiap entri di bawah ini mendokumentasikan proyek kuliah, kompetisi, atau kegiatan kampus yang nyata beserta peran, eksekusi teknis, dan bukti visualnya.',
    filterAll: 'Semua',
    filterSoftwareAi: 'Perangkat Lunak & AI',
    filterGame3d: 'Game & 3D',
    filterHardwareIot: 'Perangkat Keras & IoT',
    filterMediaDesign: 'Media & Desain',
    searchLabel: 'Cari kata kunci',
    searchPlaceholder: 'Coba Unity, ESP32, YOLO, Three.js...',
    showingPrefix: 'Menampilkan',
    showingOf: 'dari',
    showingUnit: 'proyek',
    emptyTitle: 'Tidak ada proyek yang cocok dengan filter ini.',
    emptyBody: 'Belum ada proyek terdokumentasi yang sesuai dengan kombinasi kategori dan kata kunci tersebut. Atur ulang filter untuk melihat keenam proyek.',
    emptyReset: 'Atur Ulang Filter',
    yearLabel: 'Tahun',
    roleLabel: 'Peran',
    linkLabel: 'Publikasi',
    readCaseStudy: 'Baca Studi Kasus',
    modalClose: 'Tutup studi kasus',
    modalConcept: 'Konsep',
    modalExecution: 'Peran & Eksekusi',
    modalTakeaway: 'Pembelajaran & Catatan Teknis',
    modalTools: 'Alat & Metode',
    modalEvidence: 'Hasil Terdokumentasi',
    modalPlates: 'Galeri Visual',
    modalPrevPlate: 'Gambar sebelumnya',
    modalNextPlate: 'Gambar berikutnya',
    modalLoading: 'Memuat gambar visual...',
    modalImgError: 'Gambar visual gagal dimuat. Muat ulang halaman atau pilih gambar lain di bawah.',
    practiceHeading: 'Bidang Kerja & Disiplin',
    practiceLead:
      'Proyek perkuliahan dan tim yang saya kerjakan bergerak di antara rekayasa sistem dan pengolahan visual. Mengerjakan kedua sisi membantu saya menyatukan batasan teknis dengan cara pengguna melihat serta memakai produk.',
    practiceProjectsLabel: 'Terdokumentasi pada',
    contactHeading: 'Hubungi Saya',
    contactLead:
      'Terbuka untuk kolaborasi mahasiswa, pengembangan web, pertukaran proyek Unity 3D, maupun produksi kreatif.',
    contactEmailLabel: 'Email',
    contactPhoneLabel: 'Telepon',
    contactLinkedinLabel: 'LinkedIn',
    contactGithubLabel: 'GitHub',
    copyEmail: 'Salin Email',
    copySuccess: 'Alamat email berhasil disalin.',
    copyError: 'Akses papan klip diblokir. Salin nabilfikri2209@gmail.com secara manual.',
    footerNote: 'Disusun dari proyek terdokumentasi (2025 - 2026). Dibangun dengan Astro, TypeScript, CSS, dan GSAP.',
    backToTop: 'Kembali ke atas',
  },
} as const;
