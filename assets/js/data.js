/**
 * ============================================================================
 * [NAMA PERUSAHAAN COCOFIBER] - Data & Specification Configuration
 * ============================================================================
 * Panduan Kustomisasi Cepat:
 * 1. Ubah `COMPANY_CONFIG` di bawah untuk menyesuaikan nama perusahaan,
 *    kontak, alamat pabrik, nomor NIB, dan email ekspor.
 * 2. Ubah array `PRODUCTS` untuk memperbarui foto, spesifikasi teknis
 *    (Moisture, Impurity, Fiber Length, Bale Weight, MOQ), serta kapasitas kontainer.
 * 3. Ganti file gambar di folder `assets/images/` sesuai kebutuhan Anda.
 * ============================================================================
 */

window.COCOFIBER_DATA = {
  company: {
    name: "[NAMA PERUSAHAAN COCOFIBER]",
    shortName: "[NAMA PERUSAHAAN]",
    tagline: "Indonesian Export-Grade Natural Coir & Cocofiber Supplier",
    email: "export@namaperusahaancocofiber.co.id",
    whatsapp: "+62 812-0000-0000",
    phone: "+62 21-0000-0000",
    factoryAddress: "[Alamat Pabrik & Gudang Sentra Kelapa, Provinsi / Pulau Jawa / Sumatera, Indonesia]",
    officeAddress: "[Alamat Kantor Ekspor, Indonesia]",
    portOfLoading: "Tanjung Priok (Jakarta) / Tanjung Perak (Surabaya) / Belawan",
    nibPlaceholder: "[NIB: 0000000000000]",
    npwpPlaceholder: "[NPWP Badan Usaha Terdaftar]",
    hsCodeDefault: "5305.00.20 (Coconut / Coir Fiber, Raw & Processed)"
  },

  categories: [
    { id: "all", label: "Semua" },
    { id: "raw", label: "Raw/Natural Fiber" },
    { id: "baled", label: "Baled Fiber" },
    { id: "curled", label: "Curled/Twisted" },
    { id: "mattress", label: "Mattress/Short Fiber" }
  ],

  products: [
    {
      id: "cf-raw-golden",
      name: "Raw Natural Golden Brown Coir Fiber (Grade A)",
      shortName: "Raw Golden Coir (Grade A)",
      category: "raw",
      categoryLabel: "Raw/Natural Fiber",
      badge: "Export Best Seller",
      image: "assets/images/raw-cocofiber.jpg",
      imageAlt: "Serat sabut kelapa alami warna cokelat keemasan Grade A asal Indonesia",
      summary:
        "Serat sabut kelapa alami berwarna cokelat keemasan dengan panjang serat optimal, disortir bersih dan dikeringkan secara alami untuk kebutuhan industri tali, geotekstil, dan kerajinan.",
      specs: {
        gradeType: "Long Staple Raw / Bristle-Blend (Grade A)",
        moistureContent: "Max. 15% – 18% (Sun-dried & QC checked)",
        impurityDust: "Max. 3% (Screened & Sieved)",
        fiberLength: "10 – 25 cm (Long & Medium Mix)",
        baleWeight: "90 – 110 kg / Compressed Bale (Strapped)",
        moq: "1 x 20ft Container (Min. 10 MT)",
        processing: "Mechanical Decortication & Rotary Sieving",
        origin: "Indonesia (Java & Sumatra Coconut Belt)",
        color: "Natural Golden Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 10.5, bales: 105 },
        "40hc": { mt: 23.0, bales: 230 }
      },
      baleAvgKg: 100,
      applications: [
        "Coir Twine & Agricultural Rope",
        "Geotextile Erosion Control Mats",
        "Industrial Brushes & Brooms",
        "Natural Composite Reinforcement"
      ]
    },
    {
      id: "cf-baled-std",
      name: "Hydraulic Compressed Baled Cocofiber (Export Block)",
      shortName: "Compressed Baled Fiber",
      category: "baled",
      categoryLabel: "Baled Fiber",
      badge: "High Density Load",
      image: "assets/images/baled-cocofiber.jpg",
      imageAlt: "Bal press cocofiber standar ekspor tersusun di atas palet gudang",
      summary:
        "Cocofiber yang dipadatkan menggunakan mesin press hidrolik bertekanan tinggi guna memaksimalkan tonase muatan kontainer dan efisiensi biaya freight internasional.",
      specs: {
        gradeType: "Hydraulic High-Density Baled Fiber (Standard Export)",
        moistureContent: "Max. 15% – 17%",
        impurityDust: "Max. 3% – 5%",
        fiberLength: "8 – 22 cm (Sorted Mix)",
        baleWeight: "100 – 120 kg / Hydraulic Bale (PP/Steel Strapped)",
        moq: "1 x 20ft Container (11 MT) / 1 x 40ft HC (24 MT)",
        processing: "Decorticated, Sun-Dried, Hydraulic Pressed",
        origin: "Indonesia",
        color: "Golden Brown to Medium Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 11.5, bales: 105 },
        "40hc": { mt: 24.5, bales: 220 }
      },
      baleAvgKg: 110,
      applications: [
        "Containerized Bulk Industrial Supply",
        "Automotive Seat & Cushion Backing",
        "Horticultural Mulch & Growing Media",
        "Thermal & Acoustic Insulation Boards"
      ]
    },
    {
      id: "cf-baled-lowdust",
      name: "Double-Screened Low-Dust Baled Cocofiber",
      shortName: "Low-Dust Baled Fiber",
      category: "baled",
      categoryLabel: "Baled Fiber",
      badge: "Low Impurity < 2%",
      image: "assets/images/processing-cocofiber.jpg",
      imageAlt: "Proses penyortiran dan pengayakan ganda serat cocofiber rendah debu",
      summary:
        "Varian bal press dengan proses penyaringan ganda untuk menghasilkan kadar cocopeat/debu sangat rendah, ideal bagi manufaktur yang mensyaratkan lini produksi bersih.",
      specs: {
        gradeType: "Double-Sieved Low-Dust Export Bale",
        moistureContent: "Max. 14% – 16%",
        impurityDust: "Max. 2% (Extra Screened)",
        fiberLength: "10 – 20 cm",
        baleWeight: "100 kg / Bale (±2 kg tolerance)",
        moq: "1 x 40ft HC Container (22 – 24 MT)",
        processing: "Double Rotary Sieving & High-Pressure Baling",
        origin: "Indonesia",
        color: "Clean Golden Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 11.0, bales: 110 },
        "40hc": { mt: 23.5, bales: 235 }
      },
      baleAvgKg: 100,
      applications: [
        "Premium Rubberized Coir Pads",
        "Clean-Room Bio-Composite Molding",
        "Horticultural Basket Liners",
        "Export Mattress Layering"
      ]
    },
    {
      id: "cf-curled-twisted",
      name: "Curled / Twisted Coir Fiber (Coir Rope Coil)",
      shortName: "Curled / Twisted Fiber",
      category: "curled",
      categoryLabel: "Curled/Twisted",
      badge: "Spring Elasticity",
      image: "assets/images/curled-cocofiber.jpg",
      imageAlt: "Gulungan cocofiber keriting atau twisted coir untuk industri matras dan jok",
      summary:
        "Serat sabut kelapa yang dipintal menjadi untaian keriting permanen untuk memberikan daya pegas alami (springiness) tinggi bagi industri matras karet dan jok otomotif.",
      specs: {
        gradeType: "Twisted / Curled Coir Rope (Coil Form)",
        moistureContent: "Max. 15% – 18%",
        impurityDust: "Max. 3%",
        fiberLength: "12 – 25 cm (Pre-twist staple) / Coil 25 – 35 kg",
        baleWeight: "30 kg / Coil or 100 kg / Bundled Bale",
        moq: "1 x 20ft Container (8.5 – 9.5 MT)",
        processing: "Curling / Twisting Machine & Steam-Set Option",
        origin: "Indonesia",
        color: "Natural Golden Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 9.0, bales: 300 },
        "40hc": { mt: 19.5, bales: 650 }
      },
      baleAvgKg: 30,
      applications: [
        "Rubberized Coir Mattresses (Spring Core)",
        "Automotive & Railway Seat Cushions",
        "Upholstery & Sofa Padding",
        "Shock-Absorbing Packaging Pads"
      ]
    },
    {
      id: "cf-mattress-grade",
      name: "Mattress & Upholstery Grade Cocofiber",
      shortName: "Mattress Grade Fiber",
      category: "mattress",
      categoryLabel: "Mattress/Short Fiber",
      badge: "Mattress Standard",
      image: "assets/images/mattress-cocofiber.jpg",
      imageAlt: "Cocofiber grade matras dan serat pendek bersih untuk bantalan industri",
      summary:
        "Kombinasi serat pendek hingga menengah dengan tekstur fleksibel, seragam, dan daya sirkulasi udara tinggi untuk bahan baku matras sehat serta panel akustik.",
      specs: {
        gradeType: "Mattress / Short-Medium Fiber (Sorted)",
        moistureContent: "Max. 15% – 18%",
        impurityDust: "Max. 4% (Clean Sieved)",
        fiberLength: "5 – 15 cm (Short to Medium)",
        baleWeight: "95 – 110 kg / Compressed Bale",
        moq: "1 x 20ft Container (10 MT)",
        processing: "Decortication, Carding-Ready Sorting & Pressing",
        origin: "Indonesia",
        color: "Light to Golden Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 10.0, bales: 100 },
        "40hc": { mt: 22.0, bales: 220 }
      },
      baleAvgKg: 100,
      applications: [
        "Orthopedic & Organic Mattresses",
        "Needle-Punched Coir Felt",
        "Erosion Control Bio-Rolls",
        "Eco-Friendly Pet & Livestock Bedding"
      ]
    },
    {
      id: "cf-raw-bristle",
      name: "Long Bristle Coir Fiber (Brush & Broom Grade)",
      shortName: "Long Bristle Coir",
      category: "raw",
      categoryLabel: "Raw/Natural Fiber",
      badge: "Extra Long Staple",
      image: "assets/images/raw-cocofiber.jpg",
      imageAlt: "Serat panjang bristle coir fiber untuk industri sikat dan sapu ekspor",
      summary:
        "Serat sabut kelapa ekstra panjang yang kaku dan tahan abrasi, disisir khusus untuk manufaktur sikat industri, sapu jalan, dan bahan tenun keset berkualitas tinggi.",
      specs: {
        gradeType: "Combed Long Bristle Fiber (1-Tie / 2-Tie Spec)",
        moistureContent: "Max. 14% – 16%",
        impurityDust: "Max. 2% (Combed & Cleaned)",
        fiberLength: "18 – 30 cm (Long Stiff Staple)",
        baleWeight: "50 kg / Tied Bundle or 100 kg / Bale",
        moq: "1 x 20ft Container (9 – 10 MT)",
        processing: "Husk Soaking, Drum Extraction & Manual Combing",
        origin: "Indonesia",
        color: "Rich Golden to Chestnut Brown",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 9.5, bales: 95 },
        "40hc": { mt: 20.5, bales: 205 }
      },
      baleAvgKg: 100,
      applications: [
        "Heavy-Duty Industrial & Street Brushes",
        "Woven Coir Doormats & Carpets",
        "Specialty Marine & Handicraft Rope",
        "High-Tensile Geo-Mesh"
      ]
    }
  ],

  gallery: [
    {
      id: "gal-raw",
      title: "Bahan Baku Sabut Kelapa Pilihan",
      category: "Bahan Baku",
      caption: "Seleksi sabut kelapa kering dari sentra perkebunan kelapa Indonesia untuk menjamin warna serat alami dan kekuatan tarik optimal.",
      image: "assets/images/hero-cocofiber.jpg"
    },
    {
      id: "gal-process",
      title: "Mesin Decorticator & Pengayakan",
      category: "Proses Pengolahan",
      caption: "Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar (rotary sieve) untuk menekan kadar debu.",
      image: "assets/images/processing-cocofiber.jpg"
    },
    {
      id: "gal-qc",
      title: "Inspeksi Kadar Air & Panjang Serat",
      category: "Quality Control",
      caption: "Setiap batch melalui pengecekan kadar air (moisture meter), kadar pengotor, dan panjang serat sebelum masuk tahap pengepakan.",
      image: "assets/images/raw-cocofiber.jpg"
    },
    {
      id: "gal-curled",
      title: "Proses Pemintalan Curled Fiber",
      category: "Varian Produk",
      caption: "Pembuatan gulungan curled/twisted coir fiber dengan elastisitas pegas untuk industri matras dan jok internasional.",
      image: "assets/images/curled-cocofiber.jpg"
    },
    {
      id: "gal-mattress",
      title: "Sortasi Serat Pendek / Mattress Grade",
      category: "Varian Produk",
      caption: "Serat sabut pendek dan menengah yang bersih serta bebas benda asing, siap untuk kebutuhan matras dan felt industri.",
      image: "assets/images/mattress-cocofiber.jpg"
    },
    {
      id: "gal-warehouse",
      title: "Bal Press Hidrolik & Gudang Ekspor",
      category: "Gudang & Packing",
      caption: "Bal press standar ekspor diikat kuat dengan strapping PP/baja dan ditata di atas palet di gudang kering siap muat kontainer.",
      image: "assets/images/baled-cocofiber.jpg"
    }
  ],

  faqs: [
    {
      question: "Apa saja grade dan spesifikasi cocofiber yang tersedia untuk ekspor?",
      answer:
        "Kami menyediakan beberapa varian utama meliputi Raw/Natural Golden Brown Coir Fiber, Hydraulic Compressed Baled Fiber, Double-Screened Low-Dust Fiber, Curled/Twisted Coir Rope, Mattress/Short Fiber, serta Long Bristle Fiber. Standar kadar air dijaga pada kisaran 14%–18% dengan kadar pengotor/debu 2%–5% sesuai grade yang dipilih. Spesifikasi khusus (custom moisture, ukuran bal, atau strapping) dapat didiskusikan untuk pesanan kontrak rutin."
    },
    {
      question: "Berapa Minimum Order Quantity (MOQ) dan kapasitas muatan per kontainer?",
      answer:
        "MOQ standar kami adalah 1 x 20ft Container (sekitar 9–11,5 MT tergantung varian dan tingkat kompresi bal). Untuk efisiensi biaya pengiriman laut internasional, mayoritas buyer memilih 1 x 40ft High Cube (HC) yang mampu memuat 19,5–24,5 MT (±200–235 bal untuk bal press ±100–110 kg, atau ±650 coil untuk curled fiber)."
    },
    {
      question: "Apakah buyer dapat memesan sampel sebelum kontrak volume besar?",
      answer:
        "Ya, kami menyediakan sampel produk (umumnya 1–3 kg per grade) untuk keperluan uji laboratorium dan kesesuaian mesin produksi buyer. Sampel dikirim melalui kurir udara internasional (DHL/FedEx/UPS) dengan biaya pengiriman ditanggung oleh buyer atau dapat diperhitungkan kembali saat konfirmasi PO kontainer pertama."
    },
    {
      question: "Skema pembayaran (Payment Terms) apa saja yang diterima?",
      answer:
        "Untuk transaksi ekspor B2B, kami melayani skema Telegraphic Transfer (T/T) dengan uang muka (DP) 30%–50% saat konfirmasi Proforma Invoice dan pelunasan terhadap salinan Bill of Lading (B/L), serta Irrevocable Letter of Credit (L/C at sight) dari bank terkemuka untuk pengiriman bervolume besar atau kontrak jangka panjang."
    },
    {
      question: "Incoterms dan dokumen ekspor apa saja yang disediakan?",
      answer:
        "Kami mendukung pengiriman dengan term EXW (Ex-Works pabrik), FOB (Free On Board pelabuhan muat Indonesia seperti Tanjung Priok / Tanjung Perak / Belawan), maupun CIF (Cost, Insurance, and Freight ke pelabuhan tujuan). Setiap pengapalan dilengkapi dokumen lengkap: Commercial Invoice, Packing List, Bill of Lading (B/L), Certificate of Origin (COO / SKA Form), Phytosanitary Certificate dari Karantina Tumbuhan Indonesia, serta Fumigation Certificate bila dipersyaratkan negara tujuan."
    },
    {
      question: "Berapa lama lead time produksi dan persiapan muat kontainer?",
      answer:
        "Untuk pesanan perdana 1–2 kontainer 40ft HC, waktu persiapan produksi, pengeringan, pengepakan bal, dan pengurusan dokumen karantina berkisar antara 10–18 hari kerja setelah konfirmasi pembayaran/L/C diterima. Untuk buyer dengan jadwal pengiriman rutin bulanan, kami menyiapkan alokasi stok khusus agar pengiriman berjalan tepat waktu."
    }
  ]
};
