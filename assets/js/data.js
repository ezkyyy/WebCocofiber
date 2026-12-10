/**
 * ============================================================================
 * PT MULTI AGRO SULAWESI - Data & Specification Configuration
 * ============================================================================
 * Panduan Kustomisasi Cepat:
 * 1. Ubah `COMPANY_CONFIG` di bawah untuk menyesuaikan nama perusahaan,
 *    kontak, alamat pabrik, nomor NIB, dan email ekspor.
 * 2. Ubah array `PRODUCTS` untuk memperbarui foto, spesifikasi teknis
 *    (Moisture, Impurity, Fiber Length, Bale Weight, MOQ), serta kapasitas kontainer.
 * 3. Ganti file gambar di folder `assets/images/` sesuai kebutuhan Anda.
 * 4. Set `company.rfqEndpoint` ke URL Formspree/Web3Forms untuk mengaktifkan pengiriman email.
 *    Jika kosong, formulir menyiapkan inquiry untuk dikirim melalui WhatsApp.
 * ============================================================================
 */

window.COCOFIBER_DATA = {
  company: {
    name: "PT MULTI AGRO SULAWESI",
    shortName: "MULTI AGRO SULAWESI",
    tagline: "Indonesian Coconut & Agricultural By-Products Exporter",
    owner: "Adit Prayogo",
    ownerRole: "Owner",
    established: 2025,
    marketplace: "go4WorldBusiness",
    marketplaceMemberSince: "17 August 2025",
    profileUpdated: "5 September 2026",
    commodities: ["Cocofiber", "Coco peat", "Rice husk"],
    profileUrl: "https://www.go4worldbusiness.com/member/view/4507914/pt-multi-agro-sulawesi.html#contact",
    email: "",
    whatsapp: "+62 851-5128-1115",
    whatsappDigits: "6285151281115",
    phone: "",
    rfqEndpoint: "",
    factoryAddress: "Not publicly listed",
    officeAddress: "Indonesia",
    portOfLoading: "Confirmed during buyer inquiry",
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
      name: "Golden Coco Fiber (Coconut Fiber)",
      shortName: "Golden Coco Fiber",
      category: "raw",
      categoryLabel: "Raw/Natural Fiber",
      badge: "Export Best Seller",
      image: "assets/images/raw-cocofiber.webp",
      imageAlt: "Serat kelapa kuning keemasan yang bersih dan panjang dari Sulawesi Tengah",
      summary:
        "Natural fiber extracted from the fibrous husk of Central Sulawesi coconuts. Processed using modern decorticating machinery to ensure long, clean, and golden-yellow fibers.",
      keyFeatures: [
        "Low moisture content",
        "Low dust percentage",
        "High tensile strength",
        "Uniform bale compaction"
      ],
      exportPackaging: "Hydraulic pressed bales bound with plastic straps (custom bale weight upon request)",
      specs: {
        gradeType: "Golden-yellow long, clean coconut fiber",
        moistureContent: "Max. 15% – 18% (Sun-dried & QC checked)",
        impurityDust: "Low dust percentage",
        fiberLength: "Long fiber (grade confirmed on inquiry)",
        baleWeight: "Custom bale weight upon request",
        moq: "1 x 20ft Container (Min. 10 MT)",
        processing: "Modern Decorticating Machinery",
        origin: "Central Sulawesi, Indonesia",
        color: "Golden-yellow",
        hsCode: "5305.00.20"
      },
      containerLoad: {
        "20ft": { mt: 10.5, bales: 105 },
        "40hc": { mt: 23.0, bales: 230 }
      },
      baleAvgKg: 100,
      applications: [
        "Spring mattresses",
        "Car seat cushioning",
        "Coconut fiber mats",
        "Erosion control netting",
        "Acoustic insulation panels"
      ]
    },
    {
      id: "cf-baled-std",
      name: "Hydraulic Compressed Baled Cocofiber (Export Block)",
      shortName: "Compressed Baled Fiber",
      category: "baled",
      categoryLabel: "Baled Fiber",
      badge: "High Density Load",
      image: "assets/images/baled-cocofiber.webp",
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
      image: "assets/images/processing-cocofiber.webp",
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
      image: "assets/images/curled-cocofiber.webp",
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
      image: "assets/images/mattress-cocofiber.webp",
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
      image: "assets/images/raw-cocofiber.webp",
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
      image: "assets/images/hero-cocofiber.webp"
    },
    {
      id: "gal-process",
      title: "Mesin Decorticator & Pengayakan",
      category: "Proses Pengolahan",
      caption: "Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar (rotary sieve) untuk menekan kadar debu.",
      image: "assets/images/processing-cocofiber.webp"
    },
    {
      id: "gal-qc",
      title: "Inspeksi Kadar Air & Panjang Serat",
      category: "Quality Control",
      caption: "Setiap batch melalui pengecekan kadar air (moisture meter), kadar pengotor, dan panjang serat sebelum masuk tahap pengepakan.",
      image: "assets/images/raw-cocofiber.webp"
    },
    {
      id: "gal-curled",
      title: "Proses Pemintalan Curled Fiber",
      category: "Varian Produk",
      caption: "Pembuatan gulungan curled/twisted coir fiber dengan elastisitas pegas untuk industri matras dan jok internasional.",
      image: "assets/images/curled-cocofiber.webp"
    },
    {
      id: "gal-mattress",
      title: "Sortasi Serat Pendek / Mattress Grade",
      category: "Varian Produk",
      caption: "Serat sabut pendek dan menengah yang bersih serta bebas benda asing, siap untuk kebutuhan matras dan felt industri.",
      image: "assets/images/mattress-cocofiber.webp"
    },
    {
      id: "gal-warehouse",
      title: "Bal Press Hidrolik & Gudang Ekspor",
      category: "Gudang & Packing",
      caption: "Bal press standar ekspor diikat kuat dengan strapping PP/baja dan ditata di atas palet di gudang kering siap muat kontainer.",
      image: "assets/images/baled-cocofiber.webp"
    }
  ],

  faqs: [
    {
      question: "Apa saja grade dan spesifikasi cocofiber yang tersedia untuk ekspor?",
      questionEn: "Which cocofiber grades and export specifications are available?",
      answer:
        "Kami menyediakan beberapa varian utama meliputi Raw/Natural Golden Brown Coir Fiber, Hydraulic Compressed Baled Fiber, Double-Screened Low-Dust Fiber, Curled/Twisted Coir Rope, Mattress/Short Fiber, serta Long Bristle Fiber. Standar kadar air dijaga pada kisaran 14%–18% dengan kadar pengotor/debu 2%–5% sesuai grade yang dipilih. Spesifikasi khusus (custom moisture, ukuran bal, atau strapping) dapat didiskusikan untuk pesanan kontrak rutin.",
      answerEn:
        "Available cocofiber options include raw natural golden fiber, hydraulic compressed bales, low-dust screened fiber, curled or twisted coir, mattress fiber, and long bristle fiber. Moisture and impurity specifications vary by grade and are confirmed against the buyer's requirements before order."
    },
    {
      question: "Berapa Minimum Order Quantity (MOQ) dan kapasitas muatan per kontainer?",
      questionEn: "What are the minimum order quantity (MOQ) and container load estimates?",
      answer:
        "MOQ standar kami adalah 1 x 20ft Container (sekitar 9–11,5 MT tergantung varian dan tingkat kompresi bal). Untuk efisiensi biaya pengiriman laut internasional, mayoritas buyer memilih 1 x 40ft High Cube (HC) yang mampu memuat 19,5–24,5 MT (±200–235 bal untuk bal press ±100–110 kg, atau ±650 coil untuk curled fiber).",
      answerEn:
        "The standard MOQ is one 20ft container. Indicative capacity varies by product and compression; a 40ft High Cube may suit larger orders. Confirm the selected grade, bale format, and final load estimate with the export team."
    },
    {
      question: "Apakah buyer dapat memesan sampel sebelum kontrak volume besar?",
      questionEn: "Can buyers request samples before placing a larger order?",
      answer:
        "Ya, kami menyediakan sampel produk (umumnya 1–3 kg per grade) untuk keperluan uji laboratorium dan kesesuaian mesin produksi buyer. Sampel dikirim melalui kurir udara internasional (DHL/FedEx/UPS) dengan biaya pengiriman ditanggung oleh buyer atau dapat diperhitungkan kembali saat konfirmasi PO kontainer pertama.",
      answerEn:
        "Sample availability, sample size, courier options, and freight costs can be discussed through an inquiry before a bulk order."
    },
    {
      question: "Skema pembayaran (Payment Terms) apa saja yang diterima?",
      questionEn: "Which payment terms are available?",
      answer:
        "Untuk transaksi ekspor B2B, kami melayani skema Telegraphic Transfer (T/T) dengan uang muka (DP) 30%–50% saat konfirmasi Proforma Invoice dan pelunasan terhadap salinan Bill of Lading (B/L), serta Irrevocable Letter of Credit (L/C at sight) dari bank terkemuka untuk pengiriman bervolume besar atau kontrak jangka panjang.",
      answerEn:
        "Payment terms are agreed during quotation and may depend on order volume, buyer verification, and the final sales contract. Please include your preferred terms in the inquiry."
    },
    {
      question: "Incoterms dan dokumen ekspor apa saja yang disediakan?",
      questionEn: "Which Incoterms and export documents can be discussed?",
      answer:
        "Pilihan Incoterms seperti EXW, FOB, atau CIF, pelabuhan muat, dan dokumen ekspor dibahas sesuai produk, tujuan, serta persyaratan negara buyer. Kebutuhan dokumen dapat mencakup Commercial Invoice, Packing List, Bill of Lading, COO/SKA, phytosanitary, dan fumigasi bila dipersyaratkan.",
      answerEn:
        "EXW, FOB, or CIF terms, loading port, and export documents are confirmed for the product, destination, and buyer requirements. Documents may include a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate, and fumigation certificate where required."
    },
    {
      question: "Berapa lama lead time produksi dan persiapan muat kontainer?",
      questionEn: "What is the production and container-loading lead time?",
      answer:
        "Untuk pesanan perdana 1–2 kontainer 40ft HC, waktu persiapan produksi, pengeringan, pengepakan bal, dan pengurusan dokumen karantina berkisar antara 10–18 hari kerja setelah konfirmasi pembayaran/L/C diterima. Untuk buyer dengan jadwal pengiriman rutin bulanan, kami menyiapkan alokasi stok khusus agar pengiriman berjalan tepat waktu.",
      answerEn:
        "Production and loading schedules depend on the selected product, order size, and current availability. Share your target shipment date in the inquiry so the team can confirm a schedule."
    }
  ]
};
