/**
 * ============================================================================
 * PT MULTI AGRO SULAWESI - Interactive B2B Website Logic
 * ============================================================================
 */

(function () {
  'use strict';

  const DATA = window.COCOFIBER_DATA;
  if (!DATA) return;

  // The locale is fixed by the HTML route (root = English, /id = Indonesian).
  const currentLocale = document.documentElement.lang.toLowerCase().startsWith('id') ? 'id' : 'en';
  const dataAssetPrefix = currentLocale === 'id' ? '../' : '';
  const resolveDataAsset = (value) => typeof value === 'string' && value.startsWith('assets/')
    ? `${dataAssetPrefix}${value}`
    : value;
  DATA.products?.forEach((product) => { product.image = resolveDataAsset(product.image); });
  DATA.gallery?.forEach((item) => { item.image = resolveDataAsset(item.image); });

  const TRANSLATIONS = {
    Home: { id: 'Beranda', en: 'Home' },
    About: { id: 'Tentang Kami', en: 'About' },
    Product: { id: 'Produk', en: 'Product' },
    Contact: { id: 'Kontak', en: 'Contact' },
    'Request Quote': { id: 'Minta Penawaran', en: 'Request Quote' },
    'Request Export Quote': { id: 'Minta Penawaran Harga', en: 'Request a Quote' },
    'Contact via WhatsApp': { id: 'Hubungi via WhatsApp', en: 'Contact via WhatsApp' },
    'Explore Cocofiber': { id: 'Lihat Katalog Produk', en: 'Explore Products' },
    'Indonesian Cocofiber Exporter': { id: 'Eksportir Cocofiber Indonesia', en: 'Indonesian Cocofiber Exporter' },
    'Producer · Processor · Exporter': { id: 'Produsen · Pengolah · Eksportir', en: 'Producer · Processor · Exporter' },
    'Natural coir fiber, prepared for global industry.': { id: 'Produsen & Eksportir Serat Kelapa Premium Sulawesi Tengah', en: 'Premium Indonesian Coco Fiber & Sustainable Coconut Derivatives' },
    'Pemasok dan eksportir serat sabut kelapa langsung dari Indonesia. Cocofiber tersortir dengan kadar air terkontrol dan kemasan bal press untuk kebutuhan matras, geotekstil, sikat, hortikultura, serta komposit alami.': { id: 'Memasok bahan baku pertanian berkualitas tinggi langsung dari Indonesia Timur ke pasar global dengan jaminan standar ekspor, rantai pasok berkelanjutan, dan pelayanan terpercaya.', en: 'Exporting high-grade agricultural raw materials directly from Central Sulawesi to global markets with guaranteed quality, fair trade, and reliable supply chains.' },
    'A dependable supply partner': { id: 'Keunggulan Utama', en: 'Value Proposition' },
    'Built around consistency, care and export discipline.': { id: 'Pasokan unggul, perdagangan adil, dan layanan ekspor terpercaya.', en: 'Quality supply, fair trade, and reliable export service.' },
    'Kami bermitra dengan jaringan petani dan sentra pengolahan kelapa, menyelaraskan sortasi, pengeringan, dan pengepakan dengan spesifikasi industri buyer.': { id: 'Kami menghubungkan hasil bumi Sulawesi Tengah dengan pasar global melalui kemitraan langsung dan rantai pasok yang adil.', en: 'We connect Central Sulawesi agricultural produce with global markets through direct partnerships and fair supply chains.' },
    'Quality control': { id: 'Bahan Baku Berkualitas', en: 'Superior Raw Material' },
    'Pengecekan kadar air, panjang serat, dan impuritas pada setiap batch.': { id: 'Dipilih dari perkebunan kelapa terbaik di Sulawesi Tengah dan sekitarnya.', en: 'Sourced from rich coconut plantations across Central Sulawesi and East Indonesia.' },
    'Steady sourcing': { id: 'Standar Ekspor Internasional', en: 'International Export Standard' },
    'Kemitraan dengan sentra kelapa untuk mendukung kesinambungan pasokan.': { id: 'Pengawasan ketat pada kadar air, panjang serat, dan kerapatan bal ekspor.', en: 'Strictly monitored fiber length, low moisture content, and optimal compaction.' },
    'Efficient packing': { id: 'Pemberdayaan Petani Lokal', en: 'Farmer Empowerment' },
    'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.': { id: 'Bermitra langsung dengan kelompok tani kelapa untuk menciptakan perdagangan yang adil.', en: 'Building fair supply chains by directly collaborating with local coconut processing communities.' },
    'Export support': { id: 'Pengiriman Tepat Waktu', en: 'Global Shipping Reliability' },
    'Dukungan spesifikasi dan koordinasi dokumen ekspor untuk buyer B2B.': { id: 'Komunikasi responsif dan kepastian jadwal kontainer untuk buyer internasional.', en: 'On-time container shipping and responsive communication for international buyers.' },
    'Featured product': { id: 'Produk Unggulan', en: 'Featured Products' },
    'Compressed Baled Cocofiber': { id: 'Cocofiber Emas', en: 'Golden Coco Fiber' },
    'From husk to industry': { id: 'Produk Unggulan', en: 'Featured Products' },
    'A natural material with a global role.': { id: 'Cocofiber Emas (Serat Kelapa)', en: 'Golden Coco Fiber (Coconut Fiber)' },
    'Serat kelapa menjadi bahan baku bernilai untuk matras dan jok, geotekstil pengendali erosi, tali dan sikat, hingga hortikultura serta material komposit. Pilih grade, panjang serat, dan kepadatan bal sesuai kebutuhan lini produksi.': { id: 'Serat alam fleksibel dan kuat untuk bahan kasur, jok otomotif, dan sabut pengendali erosi.', en: 'High-tensile natural fiber for mattress manufacturing, automotive seating, and erosion control mats.' },
    'View product specifications': { id: 'Lihat spesifikasi produk', en: 'View product specifications' },
    'Export operations & logistics partners': { id: 'Operasi ekspor & mitra logistik', en: 'Export operations & logistics partners' },
    'Connected to global freight routes.': { id: 'Terhubung dengan jalur pengiriman global.', en: 'Connected to global freight routes.' },
    'Pilihan layanan pelayaran dan kurir bergantung pada rute, jadwal, dan ketersediaan. Pelabuhan muat mencakup Tanjung Priok, Tanjung Perak, dan Belawan.': { id: 'Pilihan pelayaran dan kurir disesuaikan dengan rute, jadwal, dan ketersediaan. Pelabuhan muat dikonfirmasi saat inquiry.', en: 'Carrier and courier options depend on route, schedule, and availability. The loading port is confirmed during inquiry.' },
    'Three export commodities.': { id: 'Ringkasan Produk Unggulan', en: 'Featured Products Teaser' },
    'Cocofiber': { id: 'Cocofiber Emas', en: 'Golden Coco Fiber' },
    'Coco peat': { id: 'Coco Peat Organik', en: 'Organic Coco Peat' },
    'Rice husk': { id: 'Sekam Padi Alami', en: 'Natural Rice Husk' },
    'Serat sabut kelapa': { id: 'Serat alami fleksibel dan kuat untuk bahan kasur, jok otomotif, dan sabut pengendali erosi.', en: 'High-tensile natural fiber for mattresses, automotive seating, and erosion-control mats.' },
    'Serbuk sabut kelapa': { id: 'Media tanam berkualitas dengan daya serap air tinggi untuk hortikultura dan rumah kaca.', en: 'High water-retention growing medium for horticulture, commercial greenhouses, and soil conditioning.' },
    'Sekam padi': { id: 'Produk sampingan pertanian ramah lingkungan untuk bahan bakar industri dan alas kandang unggas.', en: 'Eco-friendly agricultural byproduct for industrial fuel, poultry bedding, and silica extraction.' },
    'Planning your next agricultural supply?': { id: 'Siap Mengimpor Cocofiber Berkualitas dari Indonesia?', en: 'Ready to Source Premium Coco Fiber from Indonesia?' },
    'Request a quotation': { id: 'Hubungi Tim Sales via WhatsApp', en: 'Contact Sales via WhatsApp' },
    'Start a conversation': { id: 'Hubungi Tim Ekspor Kami', en: 'Contact Our Export Team' },
    'Established & Registered Indonesian Export Supplier': { id: 'Terdaftar Resmi sebagai Pemasok Ekspor Indonesia', en: 'Established & Registered Indonesian Export Supplier' },
    'Sustainable & Eco-Friendly Sourcing': { id: 'Bahan Baku Ramah Lingkungan & Berkelanjutan', en: 'Sustainable & Eco-Friendly Sourcing' },
    'Strategic Agricultural Export Hub': { id: 'Pusat Komoditas Kelapa Indonesia Timur', en: 'Strategic Agricultural Export Hub' },
    'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.': { id: 'Hubungi tim ekspor kami hari ini untuk mendapatkan lembar spesifikasi teknis dan penawaran harga FOB/CIF terbaik.', en: 'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.' },
    'Explore': { id: 'Jelajahi', en: 'Explore' },
    'Trade terms': { id: 'Ketentuan perdagangan', en: 'Trade terms' },
    'Contact export desk ↗': { id: 'Hubungi tim ekspor ↗', en: 'Contact export desk ↗' },
    'Company profile': { id: 'Profil perusahaan', en: 'Company profile' },
    'Rooted in Indonesia.': { id: 'Berakar di Indonesia.', en: 'Rooted in Indonesia.' },
    'Ready for industry.': { id: 'Siap untuk industri.', en: 'Ready for industry.' },
    'Membangun rantai pasok cocofiber yang konsisten melalui kemitraan sumber bahan baku, pengolahan terukur, dan komunikasi ekspor yang jelas.': { id: 'Membangun rantai pasok cocofiber yang konsisten melalui kemitraan, pengolahan terukur, dan komunikasi ekspor yang jelas.', en: 'Building a consistent cocofiber supply chain through local partnerships, measured processing, and clear export communication.' },
    'Company overview': { id: 'Sekilas perusahaan', en: 'Company overview' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Serat alami yang disiapkan untuk kebutuhan industri.', en: 'Natural fiber, prepared with industrial needs in mind.' },
    'PT MULTI AGRO SULAWESI bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'PT MULTI AGRO SULAWESI bermitra dengan petani dan pengolah kelapa. Produk cocofiber disiapkan untuk buyer di Asia Timur, Timur Tengah, Eropa, dan Amerika.', en: 'PT MULTI AGRO SULAWESI works with coconut farmers and processors, supplying cocofiber for buyers in East Asia, the Middle East, Europe, and the Americas.' },
    'Setiap batch melewati proses decortication, pengayakan rotary sieve, pengeringan terkontrol, dan pengepakan bal press hidrolik. Serat digunakan untuk beragam aplikasi industri:': { id: 'Setiap batch melalui decortication, pengayakan rotary sieve, pengeringan terkontrol, dan pengepakan bal press hidrolik untuk beragam aplikasi industri:', en: 'Each batch goes through decortication, rotary sieving, controlled drying, and hydraulic baling for a range of industrial applications:' },
    'Purpose & principles': { id: 'Tujuan & prinsip', en: 'Purpose & principles' },
    'Vision & mission': { id: 'Visi & misi', en: 'Vision & mission' },
    'Purpose &amp; principles': { id: 'Tujuan & prinsip', en: 'Purpose & principles' },
    'Legality & export compliance': { id: 'Legalitas & kepatuhan ekspor', en: 'Legality & export compliance' },
    'Export documentation, handled with care.': { id: 'Dokumen ekspor ditangani dengan cermat.', en: 'Export documentation, handled with care.' },
    'Product specification': { id: 'Spesifikasi produk', en: 'Product specification' },
    'Cocofiber, made ready': { id: 'Cocofiber, disiapkan', en: 'Cocofiber, made ready' },
    'for your production line.': { id: 'untuk lini produksi Anda.', en: 'for your production line.' },
    'Hydraulic Compressed Baled Cocofiber': { id: 'Cocofiber Bal Press Hidrolik', en: 'Hydraulic Compressed Baled Cocofiber' },
    'Serat sabut kelapa yang dikeringkan, disortir, lalu dipadatkan dengan mesin press hidrolik untuk memaksimalkan efisiensi muatan. Ditujukan bagi kebutuhan industri matras, otomotif, geotekstil, hortikultura, dan komposit.': { id: 'Serat sabut kelapa dikeringkan, disortir, dan dipadatkan dengan mesin press hidrolik untuk efisiensi muatan. Cocok untuk industri matras, otomotif, geotekstil, hortikultura, dan komposit.', en: 'Coconut fiber is dried, sorted, and hydraulically compressed to improve container efficiency. Intended for mattress, automotive, geotextile, horticulture, and composite industries.' },
    'Technical specifications': { id: 'Spesifikasi teknis', en: 'Technical specifications' },
    'Container load estimator': { id: 'Estimator muatan kontainer', en: 'Container load estimator' },
    'Plan an indicative load.': { id: 'Rencanakan estimasi muatan.', en: 'Plan an indicative load.' },
    'Pilih ukuran kontainer dan berat bal untuk mendapatkan estimasi awal kapasitas. Tonase aktual mengikuti densitas, ukuran bal, dan batas muatan aktual.': { id: 'Pilih ukuran kontainer dan berat bal untuk mendapatkan estimasi awal kapasitas. Tonase aktual mengikuti densitas, ukuran bal, dan batas muatan kontainer.', en: 'Choose a container size and bale weight for an indicative capacity estimate. Actual tonnage depends on density, bale dimensions, and container payload limits.' },
    'Request Quote for This Load': { id: 'Minta Penawaran untuk Muatan Ini', en: 'Request Quote for This Load' },
    'Production & quality control': { id: 'Produksi & pengendalian mutu', en: 'Production & quality control' },
    'From raw material to export bale.': { id: 'Dari bahan baku hingga bal ekspor.', en: 'From raw material to export bale.' },
    'Other agricultural commodities': { id: 'Komoditas pertanian lainnya', en: 'Other agricultural commodities' },
    'More from our product portfolio.': { id: 'Komoditas lain dalam portofolio kami.', en: 'More from our product portfolio.' },
    'Additional product grades': { id: 'Grade produk lainnya', en: 'Additional product grades' },
    'A grade for every application.': { id: 'Grade untuk setiap kebutuhan.', en: 'A grade for every application.' },
    'Contact information': { id: 'Informasi kontak', en: 'Contact information' },
    'Export desk': { id: 'Tim ekspor', en: 'Export desk' },
    'Hubungi tim ekspor untuk spesifikasi, ketersediaan produksi, atau jadwal pengapalan.': { id: 'Hubungi tim ekspor untuk spesifikasi, ketersediaan produksi, atau jadwal pengapalan.', en: 'Contact the export team for specifications, production availability, or shipping schedules.' },
    'Untuk komunikasi awal dan permintaan penawaran, hubungi perusahaan melalui profil bisnis resmi.': { id: 'Untuk komunikasi awal dan permintaan penawaran, gunakan profil bisnis resmi perusahaan.', en: 'For initial communication and quotation requests, contact the company through its official business profile.' },
    'Business location': { id: 'Lokasi operasional', en: 'Business location' },
    'Public telephone': { id: 'Telepon publik', en: 'Public telephone' },
    'Not listed publicly': { id: 'Tidak dicantumkan untuk publik', en: 'Not listed publicly' },
    'Products': { id: 'Produk', en: 'Products' },
    'Cocofiber · Coco peat · Rice husk': { id: 'Cocofiber · Coco peat · Rice husk', en: 'Cocofiber · Coco peat · Rice husk' },
    'Nomor telepon tidak dipublikasikan. Permintaan awal diarahkan melalui formulir inquiry pada profil go4WorldBusiness.': { id: 'Nomor telepon tidak dipublikasikan. Permintaan awal diarahkan melalui formulir inquiry profil go4WorldBusiness.', en: 'The telephone number is not public. Initial inquiries are directed through the inquiry form on the go4WorldBusiness profile.' },
    'Inquire Now on go4WorldBusiness': { id: 'Kirim Inquiry di go4WorldBusiness', en: 'Inquire Now on go4WorldBusiness' },
    'Request for quotation': { id: 'Permintaan penawaran', en: 'Request for quotation' },
    'Tell us what you need.': { id: 'Sampaikan kebutuhan Anda.', en: 'Tell us what you need.' },
    'Fields marked * are required': { id: 'Kolom bertanda * wajib diisi', en: 'Fields marked * are required' },
    'Full name *': { id: 'Nama lengkap *', en: 'Full name *' },
    'Company *': { id: 'Nama perusahaan *', en: 'Company *' },
    'Country / destination port *': { id: 'Negara / pelabuhan tujuan *', en: 'Country / destination port *' },
    'Business email *': { id: 'Email bisnis *', en: 'Business email *' },
    'Product / grade *': { id: 'Produk / grade *', en: 'Product / grade *' },
    'Estimated volume *': { id: 'Estimasi volume *', en: 'Estimated volume *' },
    'Preferred Incoterms': { id: 'Incoterms pilihan', en: 'Preferred Incoterms' },
    'Message / additional specifications': { id: 'Pesan / spesifikasi tambahan', en: 'Message / additional specifications' },
    'Submit RFQ': { id: 'Kirim RFQ', en: 'Submit RFQ' },
    'Buyer information': { id: 'Informasi buyer', en: 'Buyer information' },
    'Frequently asked questions': { id: 'Pertanyaan yang sering diajukan', en: 'Frequently asked questions' },
    'Answers to common questions about cocofiber orders and export terms.': { id: 'Jawaban atas pertanyaan umum tentang pesanan cocofiber dan ketentuan ekspor.', en: 'Answers to common questions about cocofiber orders and export terms.' },
    'Export sales desk': { id: 'Tim penjualan ekspor', en: 'Export sales desk' },
    'Let’s discuss your': { id: 'Mari bahas kebutuhan', en: 'Let’s discuss your' },
    'cocofiber requirements.': { id: 'cocofiber Anda.', en: 'cocofiber requirements.' },
    'Minta penawaran berdasarkan grade, volume, tujuan pengiriman, dan Incoterms yang Anda butuhkan.': { id: 'Ajukan penawaran dengan menyertakan grade, volume, negara tujuan, dan Incoterms yang diperlukan.', en: 'Request a quote with your required grade, volume, destination, and Incoterms.' },
    'Coconut fiber': { id: 'Serat sabut kelapa', en: 'Coconut fiber' },
    'Coconut coir pith': { id: 'Serbuk sabut kelapa', en: 'Coconut coir pith' },
    'Chat via WhatsApp': { id: 'Chat via WhatsApp', en: 'Chat via WhatsApp' },
    'Panjang serat pilihan': { id: 'Panjang serat pilihan', en: 'Selected fiber length' },
    'Rentang berat bal': { id: 'Rentang berat bal', en: 'Bale weight range' },
    'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.': { id: 'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.', en: 'Hydraulic baling and load planning for shipping efficiency.' },
    'Produsen dan pemasok cocofiber Indonesia untuk kebutuhan industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Produsen dan pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber producer and supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    'Start a conversation': { id: 'Mulai percakapan', en: 'Start a conversation' },
    'Agricultural product portfolio': { id: 'Portofolio produk pertanian', en: 'Agricultural product portfolio' },
    'Three export commodities.': { id: 'Tiga komoditas ekspor.', en: 'Three export commodities.' },
    'Company profile': { id: 'Profil perusahaan', en: 'Company profile' },
    'Rooted in Indonesia.': { id: 'Berakar di Indonesia.', en: 'Rooted in Indonesia.' },
    'Ready for industry.': { id: 'Siap untuk industri.', en: 'Ready for industry.' },
    'Established': { id: 'Berdiri sejak', en: 'Established' },
    'Owner': { id: 'Pemilik', en: 'Owner' },
    'go4WorldBusiness member': { id: 'Anggota go4WorldBusiness', en: 'go4WorldBusiness member' },
    'Profile updated': { id: 'Profil diperbarui', en: 'Profile updated' },
    'People & sustainability': { id: 'Masyarakat & keberlanjutan', en: 'People & sustainability' },
    'Local value, responsibly sourced.': { id: 'Nilai lokal dari rantai pasok bertanggung jawab.', en: 'Local value, responsibly sourced.' },
    'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Pemanfaatan cocofiber dan hasil pertanian membantu meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.': { id: 'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Cocofiber dan hasil pertanian meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.', en: 'The company focuses on empowering farmers and local processors in Central Sulawesi. Cocofiber and agricultural products add value to local resources through fair, sustainable, and integrity-led business practices.' },
    'Operasi berbasis di Sulawesi Tengah, Indonesia Timur; alamat kantor atau gudang tidak dicantumkan sebagai pin publik.': { id: 'Wilayah operasi berada di Sulawesi Tengah, Indonesia Timur. Alamat kantor atau gudang tidak ditampilkan sebagai pin publik.', en: 'Operations are based in Central Sulawesi, Eastern Indonesia. No public office or warehouse pin is listed.' },
    'Regional operating area': { id: 'Wilayah operasional', en: 'Regional operating area' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Serat alami yang disiapkan untuk kebutuhan industri.', en: 'Natural fiber, prepared with industrial needs in mind.' },
    'Matras & jok otomotif': { id: 'Matras & jok otomotif', en: 'Mattress & automotive upholstery' },
    'Rubberized coir pad, kasur, bantalan kursi.': { id: 'Bantalan coir berlapis karet, kasur, dan jok.', en: 'Rubberized coir pads, mattresses, and seat cushions.' },
    'Geotekstil & sipil': { id: 'Geotekstil & sipil', en: 'Geotextiles & civil works' },
    'Pengendali erosi lereng, matras, bio-roll.': { id: 'Pengendali erosi lereng, matras, dan bio-roll.', en: 'Slope erosion control, mats, and bio-rolls.' },
    'Sikat industri & tali': { id: 'Sikat industri & tali', en: 'Industrial brushes & rope' },
    'Bristle fiber, sapu, sikat, dan coir twine.': { id: 'Serat bristle, sapu, sikat, dan tali coir.', en: 'Bristle fiber, brooms, brushes, and coir twine.' },
    'Hortikultura & komposit': { id: 'Hortikultura & komposit', en: 'Horticulture & composites' },
    'Mulsa, pot liner, dan material biokomposit.': { id: 'Mulsa, pelapis pot, dan material biokomposit.', en: 'Mulch, pot liners, and biocomposite materials.' },
    'Warehouse & baling': { id: 'Gudang & pengepresan bal', en: 'Warehouse & baling' },
    'Selected raw fiber': { id: 'Serat bahan baku terpilih', en: 'Selected raw fiber' },
    'Processing & QC': { id: 'Pengolahan & QC', en: 'Processing & QC' },
    'Tujuan & prinsip': { id: 'Tujuan & prinsip', en: 'Purpose & principles' },
    'Vision & mission': { id: 'Visi & misi', en: 'Vision & mission' },
    'Legality & export compliance': { id: 'Legalitas & kepatuhan ekspor', en: 'Legality & export compliance' },
    'Export documentation, handled with care.': { id: 'Dokumen ekspor ditangani dengan cermat.', en: 'Export documentation, handled with care.' },
    'Corporate entity': { id: 'Badan usaha', en: 'Corporate entity' },
    'Legalitas badan usaha & NIB': { id: 'Legalitas badan usaha & NIB', en: 'Business registration & NIB' },
    'Origin & tariff': { id: 'Asal & tarif', en: 'Origin & tariff' },
    'Certificate of Origin': { id: 'Surat Keterangan Asal', en: 'Certificate of Origin' },
    'Plant quarantine': { id: 'Karantina tumbuhan', en: 'Plant quarantine' },
    'Phytosanitary certificate': { id: 'Sertifikat fitosanitari', en: 'Phytosanitary certificate' },
    'Shipping documents': { id: 'Dokumen pengiriman', en: 'Shipping documents' },
    'Dokumen ekspor & fumigasi': { id: 'Dokumen ekspor & fumigasi', en: 'Export & fumigation documents' },
    'Product specification': { id: 'Spesifikasi produk', en: 'Product specification' },
    'Export standard': { id: 'Standar ekspor', en: 'Export standard' },
    'Technical specifications': { id: 'Spesifikasi teknis', en: 'Technical specifications' },
    'Buyer reference': { id: 'Referensi buyer', en: 'Buyer reference' },
    'Natural golden brown': { id: 'Cokelat keemasan alami', en: 'Natural golden brown' },
    'Indonesia origin': { id: 'Asal Indonesia', en: 'Indonesia origin' },
    'Container load estimator': { id: 'Estimator muatan kontainer', en: 'Container load estimator' },
    'Plan an indicative load.': { id: 'Rencanakan estimasi muatan.', en: 'Plan an indicative load.' },
    'Container type': { id: 'Jenis kontainer', en: 'Container type' },
    '20ft Standard': { id: '20ft standar', en: '20ft Standard' },
    '40ft High Cube': { id: '40ft High Cube', en: '40ft High Cube' },
    'Estimated weight per bale': { id: 'Estimasi berat per bal', en: 'Estimated weight per bale' },
    'Production & quality control': { id: 'Produksi & pengendalian mutu', en: 'Production & quality control' },
    'From raw material to export bale.': { id: 'Dari bahan baku hingga bal ekspor.', en: 'From raw material to export bale.' },
    'Selection': { id: 'Seleksi', en: 'Selection' },
    'Pilih bahan sabut dari sentra pasokan.': { id: 'Pilih bahan sabut dari sentra pasokan.', en: 'Select husk from supply centers.' },
    'Fiber extraction': { id: 'Ekstraksi serat', en: 'Fiber extraction' },
    'Decortication dan pemisahan serat.': { id: 'Decortication dan pemisahan serat.', en: 'Decortication and fiber separation.' },
    'Drying & QC': { id: 'Pengeringan & QC', en: 'Drying & QC' },
    'Pengeringan, screening, dan inspeksi mutu.': { id: 'Pengeringan, penyaringan, dan pemeriksaan mutu.', en: 'Drying, screening, and quality inspection.' },
    'Baling & dispatch': { id: 'Pengepresan & pengiriman', en: 'Baling & dispatch' },
    'Hydraulic press dan persiapan dokumen muat.': { id: 'Pengepresan hidrolik dan persiapan dokumen muat.', en: 'Hydraulic pressing and load-document preparation.' },
    'Other agricultural commodities': { id: 'Komoditas pertanian lainnya', en: 'Other agricultural commodities' },
    'More from our product portfolio.': { id: 'Komoditas lain dalam portofolio kami.', en: 'More from our product portfolio.' },
    'Coconut by-product': { id: 'Produk turunan kelapa', en: 'Coconut by-product' },
    'Agricultural by-product': { id: 'Produk samping pertanian', en: 'Agricultural by-product' },
    'Coco peat': { id: 'Coco peat', en: 'Coco peat' },
    'Rice husk': { id: 'Rice husk', en: 'Rice husk' },
    'Serbuk sabut kelapa untuk kebutuhan buyer hortikultura dan media tanam.': { id: 'Serbuk sabut kelapa untuk buyer hortikultura dan media tanam.', en: 'Coconut coir pith for horticulture and growing media buyers.' },
    'Sekam padi untuk inquiry pasokan hasil pertanian.': { id: 'Sekam padi untuk permintaan pasokan hasil pertanian.', en: 'Rice husk supply available by inquiry.' },
    'Electrical conductivity (EC)': { id: 'Daya hantar listrik (EC)', en: 'Electrical conductivity (EC)' },
    'Confirm by grade': { id: 'Konfirmasi per grade', en: 'Confirm by grade' },
    'Expansion ratio': { id: 'Rasio ekspansi', en: 'Expansion ratio' },
    'Provided on inquiry': { id: 'Tersedia saat inquiry', en: 'Provided on inquiry' },
    'Moisture': { id: 'Kadar air', en: 'Moisture' },
    'Confirmed before quotation': { id: 'Dikonfirmasi sebelum penawaran', en: 'Confirmed before quotation' },
    'Confirmed per batch': { id: 'Dikonfirmasi per batch', en: 'Confirmed per batch' },
    'Packing': { id: 'Pengemasan', en: 'Packing' },
    'Bulk / container loading': { id: 'Curah / muat kontainer', en: 'Bulk / container loading' },
    'Quantity & destination': { id: 'Kuantitas & tujuan', en: 'Quantity & destination' },
    'Discuss on inquiry': { id: 'Dibahas saat inquiry', en: 'Discuss on inquiry' },
    'Request coco peat specs ↗': { id: 'Minta spesifikasi coco peat ↗', en: 'Request coco peat specs ↗' },
    'Request rice husk specs ↗': { id: 'Minta spesifikasi sekam padi ↗', en: 'Request rice husk specs ↗' },
    'Country / destination port *': { id: 'Negara / pelabuhan tujuan *', en: 'Country / destination port *' },
    'Product / grade *': { id: 'Produk / grade *', en: 'Product / grade *' },
    'Estimated volume *': { id: 'Estimasi volume *', en: 'Estimated volume *' },
    'Request product quote': { id: 'Minta penawaran produk', en: 'Request product quote' },
    'Inquire This Grade (Quick RFQ)': { id: 'Tanyakan Grade Ini (RFQ Cepat)', en: 'Inquire This Grade (Quick RFQ)' },
    'Kontak perusahaan melalui profil bisnis resmi.': { id: 'Kontak perusahaan melalui profil bisnis resmi.', en: 'Contact the company through its official business profile.' },
    'Pilih grade cocofiber yang diminati.': { id: 'Pilih produk yang diminati.', en: 'Select a product of interest.' },
    'Silakan pilih grade cocofiber yang diminati.': { id: 'Silakan pilih produk yang diminati.', en: 'Please select a product of interest.' },
    'Periksa kembali formulir:': { id: 'Periksa kembali formulir:', en: 'Please review the form:' },
    'Beberapa kolom wajib belum diisi dengan benar.': { id: 'Beberapa kolom wajib belum diisi dengan benar.', en: 'Some required fields are missing or invalid.' },
    'Your inquiry is ready. Continue via WhatsApp to send it to the export team.': { id: 'Inquiry Anda siap. Lanjutkan melalui WhatsApp untuk mengirimkannya ke tim ekspor.', en: 'Your inquiry is ready. Continue via WhatsApp to send it to the export team.' },
    'Send inquiry via WhatsApp ↗': { id: 'Kirim inquiry via WhatsApp ↗', en: 'Send inquiry via WhatsApp ↗' },
    'Copy inquiry summary': { id: 'Salin ringkasan inquiry', en: 'Copy inquiry summary' },
    'Copied': { id: 'Tersalin', en: 'Copied' },
    'Email delivery was unavailable.': { id: 'Pengiriman email belum tersedia.', en: 'Email delivery was unavailable.' },
    'Continue your inquiry via WhatsApp': { id: 'Lanjutkan inquiry via WhatsApp', en: 'Continue your inquiry via WhatsApp' },
    'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.': { id: 'Informasi digunakan untuk menyiapkan penawaran. Sebelum endpoint email diatur, inquiry dapat dilanjutkan melalui WhatsApp.', en: 'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.' },
    'Select language': { id: 'Pilih bahasa', en: 'Select language' },
    'Chat via WhatsApp': { id: 'Chat via WhatsApp', en: 'Chat via WhatsApp' },
    'Semua': { id: 'Semua', en: 'All' },
    'Raw/Natural Fiber': { id: 'Serat mentah/alami', en: 'Raw/Natural Fiber' },
    'Baled Fiber': { id: 'Serat bal press', en: 'Baled Fiber' },
    'Curled/Twisted': { id: 'Serat keriting/pilin', en: 'Curled/Twisted' },
    'Mattress/Short Fiber': { id: 'Serat matras/pendek', en: 'Mattress/Short Fiber' },
    'Serat sabut kelapa alami berwarna cokelat keemasan dengan panjang serat optimal, disortir bersih dan dikeringkan secara alami untuk kebutuhan industri tali, geotekstil, dan kerajinan.': { id: 'Serat sabut kelapa cokelat keemasan dengan panjang optimal, disortir dan dikeringkan untuk industri tali, geotekstil, dan kerajinan.', en: 'Naturally dried golden-brown coir fiber, sorted for length and cleanliness for rope, geotextile, and craft applications.' },
    'Cocofiber yang dipadatkan menggunakan mesin press hidrolik bertekanan tinggi guna memaksimalkan tonase muatan kontainer dan efisiensi biaya freight internasional.': { id: 'Cocofiber dipadatkan dengan mesin press hidrolik untuk memaksimalkan muatan kontainer dan efisiensi biaya pengiriman.', en: 'Cocofiber compressed using a high-pressure hydraulic press to improve container payload and international freight efficiency.' },
    'Varian bal press dengan proses penyaringan ganda untuk menghasilkan kadar cocopeat/debu sangat rendah, ideal bagi manufaktur yang mensyaratkan lini produksi bersih.': { id: 'Bal press yang disaring dua kali untuk menekan kadar cocopeat dan debu, cocok bagi manufaktur yang memerlukan lini produksi bersih.', en: 'Double-screened baled fiber with reduced coir pith and dust for manufacturers requiring cleaner production lines.' },
    'Serat sabut kelapa yang dipintal menjadi untaian keriting permanen untuk memberikan daya pegas alami (springiness) tinggi bagi industri matras karet dan jok otomotif.': { id: 'Serat sabut kelapa yang dipintal menjadi untaian keriting dengan daya pegas alami untuk matras karet dan jok otomotif.', en: 'Coconut fiber twisted into permanently curled strands with natural resilience for rubberized mattresses and automotive upholstery.' },
    'Kombinasi serat pendek hingga menengah dengan tekstur fleksibel, seragam, dan daya sirkulasi udara tinggi untuk bahan baku matras sehat serta panel akustik.': { id: 'Serat pendek hingga menengah yang fleksibel, seragam, dan berpori untuk matras serta panel akustik.', en: 'A flexible, uniform short-to-medium fiber blend with airflow for mattress materials and acoustic panels.' },
    'Serat sabut kelapa ekstra panjang yang kaku dan tahan abrasi, disisir khusus untuk manufaktur sikat industri, sapu jalan, dan bahan tenun keset berkualitas tinggi.': { id: 'Serat sabut ekstra panjang, kaku, dan tahan abrasi untuk sikat industri, sapu jalan, dan keset tenun.', en: 'Extra-long, stiff, abrasion-resistant coir fiber combed for industrial brushes, street brooms, and quality woven mats.' },
    'Export Best Seller': { id: 'Produk ekspor unggulan', en: 'Export Best Seller' },
    'High Density Load': { id: 'Muatan berdensitas tinggi', en: 'High Density Load' },
    'Spring Elasticity': { id: 'Elastisitas pegas', en: 'Spring Elasticity' },
    'Mattress Standard': { id: 'Standar matras', en: 'Mattress Standard' },
    'Extra Long Staple': { id: 'Serat ekstra panjang', en: 'Extra Long Staple' },
    'Bahan Baku Sabut Kelapa Pilihan': { id: 'Bahan baku sabut kelapa pilihan', en: 'Selected coconut husk raw material' },
    'Mesin Decorticator & Pengayakan': { id: 'Mesin decorticator & pengayakan', en: 'Decorticator & screening process' },
    'Inspeksi Kadar Air & Panjang Serat': { id: 'Inspeksi kadar air & panjang serat', en: 'Moisture & fiber-length inspection' },
    'Proses Pemintalan Curled Fiber': { id: 'Proses pemintalan curled fiber', en: 'Curled fiber spinning process' },
    'Sortasi Serat Pendek / Mattress Grade': { id: 'Sortasi serat pendek / grade matras', en: 'Short fiber / mattress grade sorting' },
    'Bal Press Hidrolik & Gudang Ekspor': { id: 'Bal press hidrolik & gudang ekspor', en: 'Hydraulic baling & export warehouse' },
    'Bahan Baku': { id: 'Bahan baku', en: 'Raw material' },
    'Proses Pengolahan': { id: 'Proses pengolahan', en: 'Processing' },
    'Quality Control': { id: 'Pengendalian mutu', en: 'Quality control' },
    'Varian Produk': { id: 'Varian produk', en: 'Product variants' },
    'Gudang & Packing': { id: 'Gudang & pengemasan', en: 'Warehouse & packing' },
    'Seleksi sabut kelapa kering dari sentra perkebunan kelapa Indonesia untuk menjamin warna serat alami dan kekuatan tarik optimal.': { id: 'Seleksi sabut kelapa kering dari sentra perkebunan Indonesia untuk menjaga warna alami dan kekuatan serat.', en: 'Dried coconut husks selected from Indonesian growing regions for natural fiber color and tensile strength.' },
    'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar (rotary sieve) untuk menekan kadar debu.': { id: 'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar untuk mengurangi debu.', en: 'Fiber separated from coir pith with mechanical decortication and rotary sieving to reduce dust.' },
    'Setiap batch melalui pengecekan kadar air (moisture meter), kadar pengotor, dan panjang serat sebelum masuk tahap pengepakan.': { id: 'Setiap batch diperiksa kadar air, pengotor, dan panjang serat sebelum dikemas.', en: 'Each batch is checked for moisture, impurities, and fiber length before packing.' },
    'Pembuatan gulungan curled/twisted coir fiber dengan elastisitas pegas untuk industri matras dan jok internasional.': { id: 'Pembuatan gulungan curled/twisted coir fiber yang elastis untuk industri matras dan jok.', en: 'Curled or twisted coir fiber coils with spring resilience for mattress and upholstery industries.' },
    'Serat sabut pendek dan menengah yang bersih serta bebas benda asing, siap untuk kebutuhan matras dan felt industri.': { id: 'Serat sabut pendek dan menengah yang bersih untuk matras dan felt industri.', en: 'Clean short- and medium-length coir fiber for mattresses and industrial felt.' },
    'Bal press standar ekspor diikat kuat dengan strapping PP/baja dan ditata di atas palet di gudang kering siap muat kontainer.': { id: 'Bal press standar ekspor diikat dengan strapping PP/baja dan disimpan kering sebelum pemuatan kontainer.', en: 'Export bales are secured with PP or steel strapping and stored dry before container loading.' },
    'Select cocofiber grade': { id: 'Pilih produk', en: 'Select product' },
    'Select product': { id: 'Pilih produk', en: 'Select product' },
    'Your name': { id: 'Nama Anda', en: 'Your name' },
    'Company name': { id: 'Nama perusahaan', en: 'Company name' },
    'e.g. Japan / Osaka': { id: 'Contoh: Jepang / Osaka', en: 'e.g. Japan / Osaka' },
    'name@company.com': { id: 'nama@perusahaan.com', en: 'name@company.com' },
    'e.g. 1 x 40ft HC (24 MT)': { id: 'Contoh: 1 x 40ft HC (24 MT)', en: 'e.g. 1 x 40ft HC (24 MT)' },
    'Full name *': { id: 'Nama lengkap *', en: 'Full name *' },
    'Company *': { id: 'Nama perusahaan *', en: 'Company *' },
    'Estimated volume *': { id: 'Estimasi kuantitas (MT / 40ft HC) *', en: 'Estimated quantity (MT / 40ft HC) *' },
    'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.': { id: 'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.', en: 'Complete the form, then continue via WhatsApp to send your inquiry. Email delivery requires a company endpoint.' },
    'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk buyer di Asia Timur, Timur Tengah, Eropa, dan Amerika.', en: 'works with coconut farmers and processors in Indonesia. Cocofiber is prepared for buyers in East Asia, the Middle East, Europe, and North America.' },
    'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.': { id: 'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.', en: 'To become a leading exporter of coconut products, including cocofiber and its derivatives, from Eastern Indonesia, globally recognized for superior quality, sustainability, and business integrity.' },
    'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.': { id: 'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.', en: 'Provide high-quality cocofiber and coconut derivatives that consistently meet international export standards.' },
    'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.': { id: 'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.', en: 'Build a fair and sustainable supply chain by empowering farmers and local processors in Central Sulawesi.' },
    'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.': { id: 'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.', en: 'Ensure global buyer satisfaction through transparent service, responsive communication, and on-time delivery.' },
    'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.': { id: 'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.', en: 'Continue innovating in agricultural processing to increase the value of local products in global markets.' },
    'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.': { id: 'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.', en: 'Shipments follow Indonesian customs regulations and destination-country quarantine requirements. Final documents depend on the commodity, destination, and transaction terms.' },
    'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.': { id: 'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.', en: 'NIB, tax ID, and customs-access details must be confirmed against official company documents before publication.' },
    'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.': { id: 'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.', en: 'A certificate of origin can be arranged according to the trade scheme and destination tariff requirements.' },
    'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.': { id: 'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.', en: 'Plant-quarantine certification follows inspection procedures and requirements for the commodity and destination.' },
    'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.': { id: 'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.', en: 'Commercial invoice, packing list, bill of lading, fumigation certificate, and wood-packaging documents where required.' },
    'Pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Pemasok cocofiber Indonesia untuk industri global. Kode HS 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    '110 kg / bal': { id: '110 kg / bal', en: '110 kg / bale' },
    'Panjang serat pilihan': { id: 'Panjang serat pilihan', en: 'Selected fiber length' },
    'Rentang berat bal': { id: 'Rentang berat bal', en: 'Bale weight range' },
    'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.': { id: 'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.', en: 'Hydraulic baling and load planning for shipping efficiency.' },
    'Produsen dan pemasok cocofiber Indonesia untuk kebutuhan industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Produsen dan pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber producer and supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    'Start a conversation': { id: 'Mulai percakapan', en: 'Start a conversation' },
    'Agricultural product portfolio': { id: 'Portofolio produk pertanian', en: 'Agricultural product portfolio' },
    'Three export commodities.': { id: 'Tiga komoditas ekspor.', en: 'Three export commodities.' },
    'Company profile': { id: 'Profil perusahaan', en: 'Company profile' },
    'Rooted in Indonesia.': { id: 'Berakar di Indonesia.', en: 'Rooted in Indonesia.' },
    'Ready for industry.': { id: 'Siap untuk industri.', en: 'Ready for industry.' },
    'Established': { id: 'Berdiri sejak', en: 'Established' },
    'Owner': { id: 'Pemilik', en: 'Owner' },
    'go4WorldBusiness member': { id: 'Anggota go4WorldBusiness', en: 'go4WorldBusiness member' },
    'Profile updated': { id: 'Profil diperbarui', en: 'Profile updated' },
    'People & sustainability': { id: 'Masyarakat & keberlanjutan', en: 'People & sustainability' },
    'Local value, responsibly sourced.': { id: 'Nilai lokal dari rantai pasok bertanggung jawab.', en: 'Local value, responsibly sourced.' },
    'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Pemanfaatan cocofiber dan hasil pertanian membantu meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.': { id: 'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Cocofiber dan hasil pertanian meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.', en: 'The company focuses on empowering farmers and local processors in Central Sulawesi. Cocofiber and agricultural products add value to local resources through fair, sustainable, and integrity-led business practices.' },
    'Operasi berbasis di Sulawesi Tengah, Indonesia Timur; alamat kantor atau gudang tidak dicantumkan sebagai pin publik.': { id: 'Wilayah operasi berada di Sulawesi Tengah, Indonesia Timur. Alamat kantor atau gudang tidak ditampilkan sebagai pin publik.', en: 'Operations are based in Central Sulawesi, Eastern Indonesia. No public office or warehouse pin is listed.' },
    'Regional operating area': { id: 'Wilayah operasional', en: 'Regional operating area' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Serat alami yang disiapkan untuk kebutuhan industri.', en: 'Natural fiber, prepared with industrial needs in mind.' },
    'Matras & jok otomotif': { id: 'Matras & jok otomotif', en: 'Mattress & automotive upholstery' },
    'Rubberized coir pad, kasur, bantalan kursi.': { id: 'Bantalan coir berlapis karet, kasur, dan jok.', en: 'Rubberized coir pads, mattresses, and seat cushions.' },
    'Geotekstil & sipil': { id: 'Geotekstil & sipil', en: 'Geotextiles & civil works' },
    'Pengendali erosi lereng, matras, bio-roll.': { id: 'Pengendali erosi lereng, matras, dan bio-roll.', en: 'Slope erosion control, mats, and bio-rolls.' },
    'Sikat industri & tali': { id: 'Sikat industri & tali', en: 'Industrial brushes & rope' },
    'Bristle fiber, sapu, sikat, dan coir twine.': { id: 'Serat bristle, sapu, sikat, dan tali coir.', en: 'Bristle fiber, brooms, brushes, and coir twine.' },
    'Hortikultura & komposit': { id: 'Hortikultura & komposit', en: 'Horticulture & composites' },
    'Mulsa, pot liner, dan material biokomposit.': { id: 'Mulsa, pelapis pot, dan material biokomposit.', en: 'Mulch, pot liners, and biocomposite materials.' },
    'Warehouse & baling': { id: 'Gudang & pengepresan bal', en: 'Warehouse & baling' },
    'Selected raw fiber': { id: 'Serat bahan baku terpilih', en: 'Selected raw fiber' },
    'Processing & QC': { id: 'Pengolahan & QC', en: 'Processing & QC' },
    'Tujuan & prinsip': { id: 'Tujuan & prinsip', en: 'Purpose & principles' },
    'Vision & mission': { id: 'Visi & misi', en: 'Vision & mission' },
    'Legality & export compliance': { id: 'Legalitas & kepatuhan ekspor', en: 'Legality & export compliance' },
    'Export documentation, handled with care.': { id: 'Dokumen ekspor ditangani dengan cermat.', en: 'Export documentation, handled with care.' },
    'Corporate entity': { id: 'Badan usaha', en: 'Corporate entity' },
    'Legalitas badan usaha & NIB': { id: 'Legalitas badan usaha & NIB', en: 'Business registration & NIB' },
    'Origin & tariff': { id: 'Asal & tarif', en: 'Origin & tariff' },
    'Certificate of Origin': { id: 'Surat Keterangan Asal', en: 'Certificate of Origin' },
    'Plant quarantine': { id: 'Karantina tumbuhan', en: 'Plant quarantine' },
    'Phytosanitary certificate': { id: 'Sertifikat fitosanitari', en: 'Phytosanitary certificate' },
    'Shipping documents': { id: 'Dokumen pengiriman', en: 'Shipping documents' },
    'Dokumen ekspor & fumigasi': { id: 'Dokumen ekspor & fumigasi', en: 'Export & fumigation documents' },
    'Product specification': { id: 'Spesifikasi produk', en: 'Product specification' },
    'Export standard': { id: 'Standar ekspor', en: 'Export standard' },
    'Technical specifications': { id: 'Spesifikasi teknis', en: 'Technical specifications' },
    'Buyer reference': { id: 'Referensi buyer', en: 'Buyer reference' },
    'Natural golden brown': { id: 'Cokelat keemasan alami', en: 'Natural golden brown' },
    'Indonesia origin': { id: 'Asal Indonesia', en: 'Indonesia origin' },
    'Container load estimator': { id: 'Estimator muatan kontainer', en: 'Container load estimator' },
    'Plan an indicative load.': { id: 'Rencanakan estimasi muatan.', en: 'Plan an indicative load.' },
    'Container type': { id: 'Jenis kontainer', en: 'Container type' },
    '20ft Standard': { id: '20ft standar', en: '20ft Standard' },
    '40ft High Cube': { id: '40ft High Cube', en: '40ft High Cube' },
    'Estimated weight per bale': { id: 'Estimasi berat per bal', en: 'Estimated weight per bale' },
    'Production & quality control': { id: 'Produksi & pengendalian mutu', en: 'Production & quality control' },
    'From raw material to export bale.': { id: 'Dari bahan baku hingga bal ekspor.', en: 'From raw material to export bale.' },
    'Selection': { id: 'Seleksi', en: 'Selection' },
    'Pilih bahan sabut dari sentra pasokan.': { id: 'Pilih bahan sabut dari sentra pasokan.', en: 'Select husk from supply centers.' },
    'Fiber extraction': { id: 'Ekstraksi serat', en: 'Fiber extraction' },
    'Decortication dan pemisahan serat.': { id: 'Decortication dan pemisahan serat.', en: 'Decortication and fiber separation.' },
    'Drying & QC': { id: 'Pengeringan & QC', en: 'Drying & QC' },
    'Pengeringan, screening, dan inspeksi mutu.': { id: 'Pengeringan, penyaringan, dan pemeriksaan mutu.', en: 'Drying, screening, and quality inspection.' },
    'Baling & dispatch': { id: 'Pengepresan & pengiriman', en: 'Baling & dispatch' },
    'Hydraulic press dan persiapan dokumen muat.': { id: 'Pengepresan hidrolik dan persiapan dokumen muat.', en: 'Hydraulic pressing and load-document preparation.' },
    'Other agricultural commodities': { id: 'Komoditas pertanian lainnya', en: 'Other agricultural commodities' },
    'More from our product portfolio.': { id: 'Komoditas lain dalam portofolio kami.', en: 'More from our product portfolio.' },
    'Coconut by-product': { id: 'Produk turunan kelapa', en: 'Coconut by-product' },
    'Agricultural by-product': { id: 'Produk samping pertanian', en: 'Agricultural by-product' },
    'Coco peat': { id: 'Coco peat', en: 'Coco peat' },
    'Rice husk': { id: 'Rice husk', en: 'Rice husk' },
    'Serbuk sabut kelapa untuk kebutuhan buyer hortikultura dan media tanam.': { id: 'Serbuk sabut kelapa untuk buyer hortikultura dan media tanam.', en: 'Coconut coir pith for horticulture and growing media buyers.' },
    'Sekam padi untuk inquiry pasokan hasil pertanian.': { id: 'Sekam padi untuk permintaan pasokan hasil pertanian.', en: 'Rice husk supply available by inquiry.' },
    'Electrical conductivity (EC)': { id: 'Daya hantar listrik (EC)', en: 'Electrical conductivity (EC)' },
    'Confirm by grade': { id: 'Konfirmasi per grade', en: 'Confirm by grade' },
    'Expansion ratio': { id: 'Rasio ekspansi', en: 'Expansion ratio' },
    'Provided on inquiry': { id: 'Tersedia saat inquiry', en: 'Provided on inquiry' },
    'Moisture': { id: 'Kadar air', en: 'Moisture' },
    'Confirmed before quotation': { id: 'Dikonfirmasi sebelum penawaran', en: 'Confirmed before quotation' },
    'Confirmed per batch': { id: 'Dikonfirmasi per batch', en: 'Confirmed per batch' },
    'Packing': { id: 'Pengemasan', en: 'Packing' },
    'Bulk / container loading': { id: 'Curah / muat kontainer', en: 'Bulk / container loading' },
    'Quantity & destination': { id: 'Kuantitas & tujuan', en: 'Quantity & destination' },
    'Discuss on inquiry': { id: 'Dibahas saat inquiry', en: 'Discuss on inquiry' },
    'Request coco peat specs ↗': { id: 'Minta spesifikasi coco peat ↗', en: 'Request coco peat specs ↗' },
    'Request rice husk specs ↗': { id: 'Minta spesifikasi sekam padi ↗', en: 'Request rice husk specs ↗' },
    'Country / destination port *': { id: 'Negara / pelabuhan tujuan *', en: 'Country / destination port *' },
    'Product / grade *': { id: 'Produk / grade *', en: 'Product / grade *' },
    'Estimated volume *': { id: 'Estimasi volume *', en: 'Estimated volume *' },
    'Request product quote': { id: 'Minta penawaran produk', en: 'Request product quote' },
    'Inquire This Grade (Quick RFQ)': { id: 'Tanyakan Grade Ini (RFQ Cepat)', en: 'Inquire This Grade (Quick RFQ)' },
    'Kontak perusahaan melalui profil bisnis resmi.': { id: 'Kontak perusahaan melalui profil bisnis resmi.', en: 'Contact the company through its official business profile.' },
    'Pilih grade cocofiber yang diminati.': { id: 'Pilih produk yang diminati.', en: 'Select a product of interest.' },
    'Silakan pilih grade cocofiber yang diminati.': { id: 'Silakan pilih produk yang diminati.', en: 'Please select a product of interest.' },
    'Periksa kembali formulir:': { id: 'Periksa kembali formulir:', en: 'Please review the form:' },
    'Beberapa kolom wajib belum diisi dengan benar.': { id: 'Beberapa kolom wajib belum diisi dengan benar.', en: 'Some required fields are missing or invalid.' },
    'Your inquiry is ready. Continue via WhatsApp to send it to the export team.': { id: 'Inquiry Anda siap. Lanjutkan melalui WhatsApp untuk mengirimkannya ke tim ekspor.', en: 'Your inquiry is ready. Continue via WhatsApp to send it to the export team.' },
    'Send inquiry via WhatsApp ↗': { id: 'Kirim inquiry via WhatsApp ↗', en: 'Send inquiry via WhatsApp ↗' },
    'Copy inquiry summary': { id: 'Salin ringkasan inquiry', en: 'Copy inquiry summary' },
    'Copied': { id: 'Tersalin', en: 'Copied' },
    'Email delivery was unavailable.': { id: 'Pengiriman email belum tersedia.', en: 'Email delivery was unavailable.' },
    'Continue your inquiry via WhatsApp': { id: 'Lanjutkan inquiry via WhatsApp', en: 'Continue your inquiry via WhatsApp' },
    'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.': { id: 'Informasi digunakan untuk menyiapkan penawaran. Sebelum endpoint email diatur, inquiry dapat dilanjutkan melalui WhatsApp.', en: 'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.' },
    'Select language': { id: 'Pilih bahasa', en: 'Select language' },
    'Chat via WhatsApp': { id: 'Chat via WhatsApp', en: 'Chat via WhatsApp' },
    'Semua': { id: 'Semua', en: 'All' },
    'Raw/Natural Fiber': { id: 'Serat mentah/alami', en: 'Raw/Natural Fiber' },
    'Baled Fiber': { id: 'Serat bal press', en: 'Baled Fiber' },
    'Curled/Twisted': { id: 'Serat keriting/pilin', en: 'Curled/Twisted' },
    'Mattress/Short Fiber': { id: 'Serat matras/pendek', en: 'Mattress/Short Fiber' },
    'Serat sabut kelapa alami berwarna cokelat keemasan dengan panjang serat optimal, disortir bersih dan dikeringkan secara alami untuk kebutuhan industri tali, geotekstil, dan kerajinan.': { id: 'Serat sabut kelapa cokelat keemasan dengan panjang optimal, disortir dan dikeringkan untuk industri tali, geotekstil, dan kerajinan.', en: 'Naturally dried golden-brown coir fiber, sorted for length and cleanliness for rope, geotextile, and craft applications.' },
    'Cocofiber yang dipadatkan menggunakan mesin press hidrolik bertekanan tinggi guna memaksimalkan tonase muatan kontainer dan efisiensi biaya freight internasional.': { id: 'Cocofiber dipadatkan dengan mesin press hidrolik untuk memaksimalkan muatan kontainer dan efisiensi biaya pengiriman.', en: 'Cocofiber compressed using a high-pressure hydraulic press to improve container payload and international freight efficiency.' },
    'Varian bal press dengan proses penyaringan ganda untuk menghasilkan kadar cocopeat/debu sangat rendah, ideal bagi manufaktur yang mensyaratkan lini produksi bersih.': { id: 'Bal press yang disaring dua kali untuk menekan kadar cocopeat dan debu, cocok bagi manufaktur yang memerlukan lini produksi bersih.', en: 'Double-screened baled fiber with reduced coir pith and dust for manufacturers requiring cleaner production lines.' },
    'Serat sabut kelapa yang dipintal menjadi untaian keriting permanen untuk memberikan daya pegas alami (springiness) tinggi bagi industri matras karet dan jok otomotif.': { id: 'Serat sabut kelapa yang dipintal menjadi untaian keriting dengan daya pegas alami untuk matras karet dan jok otomotif.', en: 'Coconut fiber twisted into permanently curled strands with natural resilience for rubberized mattresses and automotive upholstery.' },
    'Kombinasi serat pendek hingga menengah dengan tekstur fleksibel, seragam, dan daya sirkulasi udara tinggi untuk bahan baku matras sehat serta panel akustik.': { id: 'Serat pendek hingga menengah yang fleksibel, seragam, dan berpori untuk matras serta panel akustik.', en: 'A flexible, uniform short-to-medium fiber blend with airflow for mattress materials and acoustic panels.' },
    'Serat sabut kelapa ekstra panjang yang kaku dan tahan abrasi, disisir khusus untuk manufaktur sikat industri, sapu jalan, dan bahan tenun keset berkualitas tinggi.': { id: 'Serat sabut ekstra panjang, kaku, dan tahan abrasi untuk sikat industri, sapu jalan, dan keset tenun.', en: 'Extra-long, stiff, abrasion-resistant coir fiber combed for industrial brushes, street brooms, and quality woven mats.' },
    'Export Best Seller': { id: 'Produk ekspor unggulan', en: 'Export Best Seller' },
    'High Density Load': { id: 'Muatan berdensitas tinggi', en: 'High Density Load' },
    'Spring Elasticity': { id: 'Elastisitas pegas', en: 'Spring Elasticity' },
    'Mattress Standard': { id: 'Standar matras', en: 'Mattress Standard' },
    'Extra Long Staple': { id: 'Serat ekstra panjang', en: 'Extra Long Staple' },
    'Bahan Baku Sabut Kelapa Pilihan': { id: 'Bahan baku sabut kelapa pilihan', en: 'Selected coconut husk raw material' },
    'Mesin Decorticator & Pengayakan': { id: 'Mesin decorticator & pengayakan', en: 'Decorticator & screening process' },
    'Inspeksi Kadar Air & Panjang Serat': { id: 'Inspeksi kadar air & panjang serat', en: 'Moisture & fiber-length inspection' },
    'Proses Pemintalan Curled Fiber': { id: 'Proses pemintalan curled fiber', en: 'Curled fiber spinning process' },
    'Sortasi Serat Pendek / Mattress Grade': { id: 'Sortasi serat pendek / grade matras', en: 'Short fiber / mattress grade sorting' },
    'Bal Press Hidrolik & Gudang Ekspor': { id: 'Bal press hidrolik & gudang ekspor', en: 'Hydraulic baling & export warehouse' },
    'Bahan Baku': { id: 'Bahan baku', en: 'Raw material' },
    'Proses Pengolahan': { id: 'Proses pengolahan', en: 'Processing' },
    'Quality Control': { id: 'Pengendalian mutu', en: 'Quality control' },
    'Varian Produk': { id: 'Varian produk', en: 'Product variants' },
    'Gudang & Packing': { id: 'Gudang & pengemasan', en: 'Warehouse & packing' },
    'Seleksi sabut kelapa kering dari sentra perkebunan kelapa Indonesia untuk menjamin warna serat alami dan kekuatan tarik optimal.': { id: 'Seleksi sabut kelapa kering dari sentra perkebunan Indonesia untuk menjaga warna alami dan kekuatan serat.', en: 'Dried coconut husks selected from Indonesian growing regions for natural fiber color and tensile strength.' },
    'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar (rotary sieve) untuk menekan kadar debu.': { id: 'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar untuk mengurangi debu.', en: 'Fiber separated from coir pith with mechanical decortication and rotary sieving to reduce dust.' },
    'Setiap batch melalui pengecekan kadar air (moisture meter), kadar pengotor, dan panjang serat sebelum masuk tahap pengepakan.': { id: 'Setiap batch diperiksa kadar air, pengotor, dan panjang serat sebelum dikemas.', en: 'Each batch is checked for moisture, impurities, and fiber length before packing.' },
    'Pembuatan gulungan curled/twisted coir fiber dengan elastisitas pegas untuk industri matras dan jok internasional.': { id: 'Pembuatan gulungan curled/twisted coir fiber yang elastis untuk industri matras dan jok.', en: 'Curled or twisted coir fiber coils with spring resilience for mattress and upholstery industries.' },
    'Serat sabut pendek dan menengah yang bersih serta bebas benda asing, siap untuk kebutuhan matras dan felt industri.': { id: 'Serat sabut pendek dan menengah yang bersih untuk matras dan felt industri.', en: 'Clean short- and medium-length coir fiber for mattresses and industrial felt.' },
    'Bal press standar ekspor diikat kuat dengan strapping PP/baja dan ditata di atas palet di gudang kering siap muat kontainer.': { id: 'Bal press standar ekspor diikat dengan strapping PP/baja dan disimpan kering sebelum pemuatan kontainer.', en: 'Export bales are secured with PP or steel strapping and stored dry before container loading.' },
    'Select cocofiber grade': { id: 'Pilih produk', en: 'Select product' },
    'Select product': { id: 'Pilih produk', en: 'Select product' },
    'Your name': { id: 'Nama Anda', en: 'Your name' },
    'Company name': { id: 'Nama perusahaan', en: 'Company name' },
    'e.g. Japan / Osaka': { id: 'Contoh: Jepang / Osaka', en: 'e.g. Japan / Osaka' },
    'name@company.com': { id: 'nama@perusahaan.com', en: 'name@company.com' },
    'e.g. 1 x 40ft HC (24 MT)': { id: 'Contoh: 1 x 40ft HC (24 MT)', en: 'e.g. 1 x 40ft HC (24 MT)' },
    'Full name *': { id: 'Nama lengkap *', en: 'Full name *' },
    'Company *': { id: 'Nama perusahaan *', en: 'Company *' },
    'Estimated volume *': { id: 'Estimasi kuantitas (MT / 40ft HC) *', en: 'Estimated quantity (MT / 40ft HC) *' },
    'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.': { id: 'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.', en: 'Complete the form, then continue via WhatsApp to send your inquiry. Email delivery requires a company endpoint.' },
    'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk buyer di Asia Timur, Timur Tengah, Eropa, dan Amerika.', en: 'works with coconut farmers and processors in Indonesia. Cocofiber is prepared for buyers in East Asia, the Middle East, Europe, and North America.' },
    'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.': { id: 'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.', en: 'To become a leading exporter of coconut products, including cocofiber and its derivatives, from Eastern Indonesia, globally recognized for superior quality, sustainability, and business integrity.' },
    'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.': { id: 'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.', en: 'Provide high-quality cocofiber and coconut derivatives that consistently meet international export standards.' },
    'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.': { id: 'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.', en: 'Build a fair and sustainable supply chain by empowering farmers and local processors in Central Sulawesi.' },
    'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.': { id: 'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.', en: 'Ensure global buyer satisfaction through transparent service, responsive communication, and on-time delivery.' },
    'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.': { id: 'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.', en: 'Continue innovating in agricultural processing to increase the value of local products in global markets.' },
    'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.': { id: 'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.', en: 'Shipments follow Indonesian customs regulations and destination-country quarantine requirements. Final documents depend on the commodity, destination, and transaction terms.' },
    'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.': { id: 'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.', en: 'NIB, tax ID, and customs-access details must be confirmed against official company documents before publication.' },
    'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.': { id: 'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.', en: 'A certificate of origin can be arranged according to the trade scheme and destination tariff requirements.' },
    'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.': { id: 'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.', en: 'Plant-quarantine certification follows inspection procedures and requirements for the commodity and destination.' },
    'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.': { id: 'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.', en: 'Commercial invoice, packing list, bill of lading, fumigation certificate, and wood-packaging documents where required.' },
    'Pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Pemasok cocofiber Indonesia untuk industri global. Kode HS 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    '110 kg / bal': { id: '110 kg / bal', en: '110 kg / bale' },
    'Panjang serat pilihan': { id: 'Panjang serat pilihan', en: 'Selected fiber length' },
    'Rentang berat bal': { id: 'Rentang berat bal', en: 'Bale weight range' },
    'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.': { id: 'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.', en: 'Hydraulic baling and load planning for shipping efficiency.' },
    'Produsen dan pemasok cocofiber Indonesia untuk kebutuhan industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Produsen dan pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber producer and supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    'Start a conversation': { id: 'Mulai percakapan', en: 'Start a conversation' },
    'Agricultural product portfolio': { id: 'Portofolio produk pertanian', en: 'Agricultural product portfolio' },
    'Three export commodities.': { id: 'Tiga komoditas ekspor.', en: 'Three export commodities.' },
    'Company profile': { id: 'Profil perusahaan', en: 'Company profile' },
    'Rooted in Indonesia.': { id: 'Berakar di Indonesia.', en: 'Rooted in Indonesia.' },
    'Ready for industry.': { id: 'Siap untuk industri.', en: 'Ready for industry.' },
    'Established': { id: 'Berdiri sejak', en: 'Established' },
    'Owner': { id: 'Pemilik', en: 'Owner' },
    'go4WorldBusiness member': { id: 'Anggota go4WorldBusiness', en: 'go4WorldBusiness member' },
    'Profile updated': { id: 'Profil diperbarui', en: 'Profile updated' },
    'People & sustainability': { id: 'Masyarakat & keberlanjutan', en: 'People & sustainability' },
    'Local value, responsibly sourced.': { id: 'Nilai lokal dari rantai pasok bertanggung jawab.', en: 'Local value, responsibly sourced.' },
    'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Pemanfaatan cocofiber dan hasil pertanian membantu meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.': { id: 'Rantai pasok perusahaan berfokus pada pemberdayaan petani dan pengolah lokal di Sulawesi Tengah. Cocofiber dan hasil pertanian meningkatkan nilai tambah bahan lokal melalui praktik usaha yang adil, berkelanjutan, dan berintegritas.', en: 'The company focuses on empowering farmers and local processors in Central Sulawesi. Cocofiber and agricultural products add value to local resources through fair, sustainable, and integrity-led business practices.' },
    'Operasi berbasis di Sulawesi Tengah, Indonesia Timur; alamat kantor atau gudang tidak dicantumkan sebagai pin publik.': { id: 'Wilayah operasi berada di Sulawesi Tengah, Indonesia Timur. Alamat kantor atau gudang tidak ditampilkan sebagai pin publik.', en: 'Operations are based in Central Sulawesi, Eastern Indonesia. No public office or warehouse pin is listed.' },
    'Regional operating area': { id: 'Wilayah operasional', en: 'Regional operating area' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Serat alami yang disiapkan untuk kebutuhan industri.', en: 'Natural fiber, prepared with industrial needs in mind.' },
    'Matras & jok otomotif': { id: 'Matras & jok otomotif', en: 'Mattress & automotive upholstery' },
    'Rubberized coir pad, kasur, bantalan kursi.': { id: 'Bantalan coir berlapis karet, kasur, dan jok.', en: 'Rubberized coir pads, mattresses, and seat cushions.' },
    'Geotekstil & sipil': { id: 'Geotekstil & sipil', en: 'Geotextiles & civil works' },
    'Pengendali erosi lereng, matras, bio-roll.': { id: 'Pengendali erosi lereng, matras, dan bio-roll.', en: 'Slope erosion control, mats, and bio-rolls.' },
    'Sikat industri & tali': { id: 'Sikat industri & tali', en: 'Industrial brushes & rope' },
    'Bristle fiber, sapu, sikat, dan coir twine.': { id: 'Serat bristle, sapu, sikat, dan tali coir.', en: 'Bristle fiber, brooms, brushes, and coir twine.' },
    'Hortikultura & komposit': { id: 'Hortikultura & komposit', en: 'Horticulture & composites' },
    'Mulsa, pot liner, dan material biokomposit.': { id: 'Mulsa, pelapis pot, dan material biokomposit.', en: 'Mulch, pot liners, and biocomposite materials.' },
    'Warehouse & baling': { id: 'Gudang & pengepresan bal', en: 'Warehouse & baling' },
    'Selected raw fiber': { id: 'Serat bahan baku terpilih', en: 'Selected raw fiber' },
    'Processing & QC': { id: 'Pengolahan & QC', en: 'Processing & QC' },
    'Tujuan & prinsip': { id: 'Tujuan & prinsip', en: 'Purpose & principles' },
    'Vision & mission': { id: 'Visi & misi', en: 'Vision & mission' },
    'Legality & export compliance': { id: 'Legalitas & kepatuhan ekspor', en: 'Legality & export compliance' },
    'Export documentation, handled with care.': { id: 'Dokumen ekspor ditangani dengan cermat.', en: 'Export documentation, handled with care.' },
    'Corporate entity': { id: 'Badan usaha', en: 'Corporate entity' },
    'Legalitas badan usaha & NIB': { id: 'Legalitas badan usaha & NIB', en: 'Business registration & NIB' },
    'Origin & tariff': { id: 'Asal & tarif', en: 'Origin & tariff' },
    'Certificate of Origin': { id: 'Surat Keterangan Asal', en: 'Certificate of Origin' },
    'Plant quarantine': { id: 'Karantina tumbuhan', en: 'Plant quarantine' },
    'Phytosanitary certificate': { id: 'Sertifikat fitosanitari', en: 'Phytosanitary certificate' },
    'Shipping documents': { id: 'Dokumen pengiriman', en: 'Shipping documents' },
    'Dokumen ekspor & fumigasi': { id: 'Dokumen ekspor & fumigasi', en: 'Export & fumigation documents' },
    'Product specification': { id: 'Spesifikasi produk', en: 'Product specification' },
    'Export standard': { id: 'Standar ekspor', en: 'Export standard' },
    'Technical specifications': { id: 'Spesifikasi teknis', en: 'Technical specifications' },
    'Buyer reference': { id: 'Referensi buyer', en: 'Buyer reference' },
    'Natural golden brown': { id: 'Cokelat keemasan alami', en: 'Natural golden brown' },
    'Indonesia origin': { id: 'Asal Indonesia', en: 'Indonesia origin' },
    'Container load estimator': { id: 'Estimator muatan kontainer', en: 'Container load estimator' },
    'Plan an indicative load.': { id: 'Rencanakan estimasi muatan.', en: 'Plan an indicative load.' },
    'Container type': { id: 'Jenis kontainer', en: 'Container type' },
    '20ft Standard': { id: '20ft standar', en: '20ft Standard' },
    '40ft High Cube': { id: '40ft High Cube', en: '40ft High Cube' },
    'Estimated weight per bale': { id: 'Estimasi berat per bal', en: 'Estimated weight per bale' },
    'Production & quality control': { id: 'Produksi & pengendalian mutu', en: 'Production & quality control' },
    'From raw material to export bale.': { id: 'Dari bahan baku hingga bal ekspor.', en: 'From raw material to export bale.' },
    'Selection': { id: 'Seleksi', en: 'Selection' },
    'Pilih bahan sabut dari sentra pasokan.': { id: 'Pilih bahan sabut dari sentra pasokan.', en: 'Select husk from supply centers.' },
    'Fiber extraction': { id: 'Ekstraksi serat', en: 'Fiber extraction' },
    'Decortication dan pemisahan serat.': { id: 'Decortication dan pemisahan serat.', en: 'Decortication and fiber separation.' },
    'Drying & QC': { id: 'Pengeringan & QC', en: 'Drying & QC' },
    'Pengeringan, screening, dan inspeksi mutu.': { id: 'Pengeringan, penyaringan, dan pemeriksaan mutu.', en: 'Drying, screening, and quality inspection.' },
    'Baling & dispatch': { id: 'Pengepresan & pengiriman', en: 'Baling & dispatch' },
    'Hydraulic press dan persiapan dokumen muat.': { id: 'Pengepresan hidrolik dan persiapan dokumen muat.', en: 'Hydraulic pressing and load-document preparation.' },
    'Other agricultural commodities': { id: 'Komoditas pertanian lainnya', en: 'Other agricultural commodities' },
    'More from our product portfolio.': { id: 'Komoditas lain dalam portofolio kami.', en: 'More from our product portfolio.' },
    'Coconut by-product': { id: 'Produk turunan kelapa', en: 'Coconut by-product' },
    'Agricultural by-product': { id: 'Produk samping pertanian', en: 'Agricultural by-product' },
    'Coco peat': { id: 'Coco peat', en: 'Coco peat' },
    'Rice husk': { id: 'Rice husk', en: 'Rice husk' },
    'Serbuk sabut kelapa untuk kebutuhan buyer hortikultura dan media tanam.': { id: 'Serbuk sabut kelapa untuk buyer hortikultura dan media tanam.', en: 'Coconut coir pith for horticulture and growing media buyers.' },
    'Sekam padi untuk inquiry pasokan hasil pertanian.': { id: 'Sekam padi untuk permintaan pasokan hasil pertanian.', en: 'Rice husk supply available by inquiry.' },
    'Electrical conductivity (EC)': { id: 'Daya hantar listrik (EC)', en: 'Electrical conductivity (EC)' },
    'Confirm by grade': { id: 'Konfirmasi per grade', en: 'Confirm by grade' },
    'Expansion ratio': { id: 'Rasio ekspansi', en: 'Expansion ratio' },
    'Provided on inquiry': { id: 'Tersedia saat inquiry', en: 'Provided on inquiry' },
    'Moisture': { id: 'Kadar air', en: 'Moisture' },
    'Confirmed before quotation': { id: 'Dikonfirmasi sebelum penawaran', en: 'Confirmed before quotation' },
    'Confirmed per batch': { id: 'Dikonfirmasi per batch', en: 'Confirmed per batch' },
    'Packing': { id: 'Pengemasan', en: 'Packing' },
    'Bulk / container loading': { id: 'Curah / muat kontainer', en: 'Bulk / container loading' },
    'Quantity & destination': { id: 'Kuantitas & tujuan', en: 'Quantity & destination' },
    'Discuss on inquiry': { id: 'Dibahas saat inquiry', en: 'Discuss on inquiry' },
    'Request coco peat specs ↗': { id: 'Minta spesifikasi coco peat ↗', en: 'Request coco peat specs ↗' },
    'Request rice husk specs ↗': { id: 'Minta spesifikasi sekam padi ↗', en: 'Request rice husk specs ↗' },
    'Country / destination port *': { id: 'Negara / pelabuhan tujuan *', en: 'Country / destination port *' },
    'Product / grade *': { id: 'Produk / grade *', en: 'Product / grade *' },
    'Estimated volume *': { id: 'Estimasi volume *', en: 'Estimated volume *' },
    'Request product quote': { id: 'Minta penawaran produk', en: 'Request product quote' },
    'Inquire This Grade (Quick RFQ)': { id: 'Tanyakan Grade Ini (RFQ Cepat)', en: 'Inquire This Grade (Quick RFQ)' },
    'Kontak perusahaan melalui profil bisnis resmi.': { id: 'Kontak perusahaan melalui profil bisnis resmi.', en: 'Contact the company through its official business profile.' },
    'Pilih grade cocofiber yang diminati.': { id: 'Pilih produk yang diminati.', en: 'Select a product of interest.' },
    'Silakan pilih grade cocofiber yang diminati.': { id: 'Silakan pilih produk yang diminati.', en: 'Please select a product of interest.' },
    'Periksa kembali formulir:': { id: 'Periksa kembali formulir:', en: 'Please review the form:' },
    'Beberapa kolom wajib belum diisi dengan benar.': { id: 'Beberapa kolom wajib belum diisi dengan benar.', en: 'Some required fields are missing or invalid.' },
    'Your inquiry is ready. Continue via WhatsApp to send it to the export team.': { id: 'Inquiry Anda siap. Lanjutkan melalui WhatsApp untuk mengirimkannya ke tim ekspor.', en: 'Your inquiry is ready. Continue via WhatsApp to send it to the export team.' },
    'Send inquiry via WhatsApp ↗': { id: 'Kirim inquiry via WhatsApp ↗', en: 'Send inquiry via WhatsApp ↗' },
    'Copy inquiry summary': { id: 'Salin ringkasan inquiry', en: 'Copy inquiry summary' },
    'Copied': { id: 'Tersalin', en: 'Copied' },
    'Email delivery was unavailable.': { id: 'Pengiriman email belum tersedia.', en: 'Email delivery was unavailable.' },
    'Continue your inquiry via WhatsApp': { id: 'Lanjutkan inquiry via WhatsApp', en: 'Continue your inquiry via WhatsApp' },
    'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.': { id: 'Informasi digunakan untuk menyiapkan penawaran. Sebelum endpoint email diatur, inquiry dapat dilanjutkan melalui WhatsApp.', en: 'Your information is used to prepare a quotation. Until an email endpoint is configured, inquiries can be continued via WhatsApp.' },
    'Select language': { id: 'Pilih bahasa', en: 'Select language' },
    'Chat via WhatsApp': { id: 'Chat via WhatsApp', en: 'Chat via WhatsApp' },
    'Semua': { id: 'Semua', en: 'All' },
    'Raw/Natural Fiber': { id: 'Serat mentah/alami', en: 'Raw/Natural Fiber' },
    'Baled Fiber': { id: 'Serat bal press', en: 'Baled Fiber' },
    'Curled/Twisted': { id: 'Serat keriting/pilin', en: 'Curled/Twisted' },
    'Mattress/Short Fiber': { id: 'Serat matras/pendek', en: 'Mattress/Short Fiber' },
    'Serat sabut kelapa alami berwarna cokelat keemasan dengan panjang serat optimal, disortir bersih dan dikeringkan secara alami untuk kebutuhan industri tali, geotekstil, dan kerajinan.': { id: 'Serat sabut kelapa cokelat keemasan dengan panjang optimal, disortir dan dikeringkan untuk industri tali, geotekstil, dan kerajinan.', en: 'Naturally dried golden-brown coir fiber, sorted for length and cleanliness for rope, geotextile, and craft applications.' },
    'Cocofiber yang dipadatkan menggunakan mesin press hidrolik bertekanan tinggi guna memaksimalkan tonase muatan kontainer dan efisiensi biaya freight internasional.': { id: 'Cocofiber dipadatkan dengan mesin press hidrolik untuk memaksimalkan muatan kontainer dan efisiensi biaya pengiriman.', en: 'Cocofiber compressed using a high-pressure hydraulic press to improve container payload and international freight efficiency.' },
    'Varian bal press dengan proses penyaringan ganda untuk menghasilkan kadar cocopeat/debu sangat rendah, ideal bagi manufaktur yang mensyaratkan lini produksi bersih.': { id: 'Bal press yang disaring dua kali untuk menekan kadar cocopeat dan debu, cocok bagi manufaktur yang memerlukan lini produksi bersih.', en: 'Double-screened baled fiber with reduced coir pith and dust for manufacturers requiring cleaner production lines.' },
    'Serat sabut kelapa yang dipintal menjadi untaian keriting permanen untuk memberikan daya pegas alami (springiness) tinggi bagi industri matras karet dan jok otomotif.': { id: 'Serat sabut kelapa yang dipintal menjadi untaian keriting dengan daya pegas alami untuk matras karet dan jok otomotif.', en: 'Coconut fiber twisted into permanently curled strands with natural resilience for rubberized mattresses and automotive upholstery.' },
    'Kombinasi serat pendek hingga menengah dengan tekstur fleksibel, seragam, dan daya sirkulasi udara tinggi untuk bahan baku matras sehat serta panel akustik.': { id: 'Serat pendek hingga menengah yang fleksibel, seragam, dan berpori untuk matras serta panel akustik.', en: 'A flexible, uniform short-to-medium fiber blend with airflow for mattress materials and acoustic panels.' },
    'Serat sabut kelapa ekstra panjang yang kaku dan tahan abrasi, disisir khusus untuk manufaktur sikat industri, sapu jalan, dan bahan tenun keset berkualitas tinggi.': { id: 'Serat sabut ekstra panjang, kaku, dan tahan abrasi untuk sikat industri, sapu jalan, dan keset tenun.', en: 'Extra-long, stiff, abrasion-resistant coir fiber combed for industrial brushes, street brooms, and quality woven mats.' },
    'Export Best Seller': { id: 'Produk ekspor unggulan', en: 'Export Best Seller' },
    'High Density Load': { id: 'Muatan berdensitas tinggi', en: 'High Density Load' },
    'Spring Elasticity': { id: 'Elastisitas pegas', en: 'Spring Elasticity' },
    'Mattress Standard': { id: 'Standar matras', en: 'Mattress Standard' },
    'Extra Long Staple': { id: 'Serat ekstra panjang', en: 'Extra Long Staple' },
    'Bahan Baku Sabut Kelapa Pilihan': { id: 'Bahan baku sabut kelapa pilihan', en: 'Selected coconut husk raw material' },
    'Mesin Decorticator & Pengayakan': { id: 'Mesin decorticator & pengayakan', en: 'Decorticator & screening process' },
    'Inspeksi Kadar Air & Panjang Serat': { id: 'Inspeksi kadar air & panjang serat', en: 'Moisture & fiber-length inspection' },
    'Proses Pemintalan Curled Fiber': { id: 'Proses pemintalan curled fiber', en: 'Curled fiber spinning process' },
    'Sortasi Serat Pendek / Mattress Grade': { id: 'Sortasi serat pendek / grade matras', en: 'Short fiber / mattress grade sorting' },
    'Bal Press Hidrolik & Gudang Ekspor': { id: 'Bal press hidrolik & gudang ekspor', en: 'Hydraulic baling & export warehouse' },
    'Bahan Baku': { id: 'Bahan baku', en: 'Raw material' },
    'Proses Pengolahan': { id: 'Proses pengolahan', en: 'Processing' },
    'Quality Control': { id: 'Pengendalian mutu', en: 'Quality control' },
    'Varian Produk': { id: 'Varian produk', en: 'Product variants' },
    'Gudang & Packing': { id: 'Gudang & pengemasan', en: 'Warehouse & packing' },
    'Seleksi sabut kelapa kering dari sentra perkebunan kelapa Indonesia untuk menjamin warna serat alami dan kekuatan tarik optimal.': { id: 'Seleksi sabut kelapa kering dari sentra perkebunan Indonesia untuk menjaga warna alami dan kekuatan serat.', en: 'Dried coconut husks selected from Indonesian growing regions for natural fiber color and tensile strength.' },
    'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar (rotary sieve) untuk menekan kadar debu.': { id: 'Pemisahan serat dari cocopeat menggunakan mesin pengurai mekanis dan saringan putar untuk mengurangi debu.', en: 'Fiber separated from coir pith with mechanical decortication and rotary sieving to reduce dust.' },
    'Setiap batch melalui pengecekan kadar air (moisture meter), kadar pengotor, dan panjang serat sebelum masuk tahap pengepakan.': { id: 'Setiap batch diperiksa kadar air, pengotor, dan panjang serat sebelum dikemas.', en: 'Each batch is checked for moisture, impurities, and fiber length before packing.' },
    'Pembuatan gulungan curled/twisted coir fiber dengan elastisitas pegas untuk industri matras dan jok internasional.': { id: 'Pembuatan gulungan curled/twisted coir fiber yang elastis untuk industri matras dan jok.', en: 'Curled or twisted coir fiber coils with spring resilience for mattress and upholstery industries.' },
    'Serat sabut pendek dan menengah yang bersih serta bebas benda asing, siap untuk kebutuhan matras dan felt industri.': { id: 'Serat sabut pendek dan menengah yang bersih untuk matras dan felt industri.', en: 'Clean short- and medium-length coir fiber for mattresses and industrial felt.' },
    'Bal press standar ekspor diikat kuat dengan strapping PP/baja dan ditata di atas palet di gudang kering siap muat kontainer.': { id: 'Bal press standar ekspor diikat dengan strapping PP/baja dan disimpan kering sebelum pemuatan kontainer.', en: 'Export bales are secured with PP or steel strapping and stored dry before container loading.' },
    'Select cocofiber grade': { id: 'Pilih produk', en: 'Select product' },
    'Select product': { id: 'Pilih produk', en: 'Select product' },
    'Your name': { id: 'Nama Anda', en: 'Your name' },
    'Company name': { id: 'Nama perusahaan', en: 'Company name' },
    'e.g. Japan / Osaka': { id: 'Contoh: Jepang / Osaka', en: 'e.g. Japan / Osaka' },
    'name@company.com': { id: 'nama@perusahaan.com', en: 'name@company.com' },
    'e.g. 1 x 40ft HC (24 MT)': { id: 'Contoh: 1 x 40ft HC (24 MT)', en: 'e.g. 1 x 40ft HC (24 MT)' },
    'Full name *': { id: 'Nama lengkap *', en: 'Full name *' },
    'Company *': { id: 'Nama perusahaan *', en: 'Company *' },
    'Estimated volume *': { id: 'Estimasi kuantitas (MT / 40ft HC) *', en: 'Estimated quantity (MT / 40ft HC) *' },
    'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.': { id: 'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.', en: 'Complete the form, then continue via WhatsApp to send your inquiry. Email delivery requires a company endpoint.' },
    'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk buyer di Asia Timur, Timur Tengah, Eropa, dan Amerika.', en: 'works with coconut farmers and processors in Indonesia. Cocofiber is prepared for buyers in East Asia, the Middle East, Europe, and North America.' },
    'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.': { id: 'Menjadi perusahaan eksportir produk kelapa (cocofiber dan turunannya) terdepan dari Indonesia Timur yang dikenal secara global karena kualitas unggul, keberlanjutan, dan integritas bisnis.', en: 'To become a leading exporter of coconut products, including cocofiber and its derivatives, from Eastern Indonesia, globally recognized for superior quality, sustainability, and business integrity.' },
    'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.': { id: 'Menyediakan produk cocofiber dan turunan kelapa berkualitas tinggi yang konsisten memenuhi standar ekspor internasional.', en: 'Provide high-quality cocofiber and coconut derivatives that consistently meet international export standards.' },
    'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.': { id: 'Membangun rantai pasok yang adil dan berkelanjutan dengan memberdayakan petani serta pengolah lokal di Sulawesi Tengah.', en: 'Build a fair and sustainable supply chain by empowering farmers and local processors in Central Sulawesi.' },
    'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.': { id: 'Menjamin kepuasan buyer global melalui pelayanan yang transparan, komunikasi yang responsif, dan ketepatan waktu pengiriman.', en: 'Ensure global buyer satisfaction through transparent service, responsive communication, and on-time delivery.' },
    'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.': { id: 'Terus berinovasi dalam pengolahan hasil pertanian untuk meningkatkan nilai tambah produk lokal di pasar dunia.', en: 'Continue innovating in agricultural processing to increase the value of local products in global markets.' },
    'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.': { id: 'Pengiriman mengikuti regulasi kepabeanan Indonesia dan persyaratan karantina negara tujuan. Dokumen akhir disesuaikan dengan komoditas, negara tujuan, dan kesepakatan transaksi.', en: 'Shipments follow Indonesian customs regulations and destination-country quarantine requirements. Final documents depend on the commodity, destination, and transaction terms.' },
    'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.': { id: 'Informasi NIB, NPWP, dan akses kepabeanan perlu dilengkapi dengan dokumen resmi perusahaan sebelum publikasi.', en: 'NIB, tax ID, and customs-access details must be confirmed against official company documents before publication.' },
    'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.': { id: 'COO / SKA dapat diproses sesuai skema perdagangan dan persyaratan tarif negara tujuan.', en: 'A certificate of origin can be arranged according to the trade scheme and destination tariff requirements.' },
    'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.': { id: 'Sertifikasi karantina tumbuhan mengikuti pemeriksaan dan ketentuan yang berlaku untuk komoditas serta negara tujuan.', en: 'Plant-quarantine certification follows inspection procedures and requirements for the commodity and destination.' },
    'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.': { id: 'Commercial Invoice, Packing List, Bill of Lading, Fumigation Certificate, dan dokumen kemasan kayu bila disyaratkan.', en: 'Commercial invoice, packing list, bill of lading, fumigation certificate, and wood-packaging documents where required.' },
    'Pemasok cocofiber Indonesia untuk industri global. HS Code 5305.00.20 · Origin: Indonesia.': { id: 'Pemasok cocofiber Indonesia untuk industri global. Kode HS 5305.00.20 · Asal: Indonesia.', en: 'Indonesian cocofiber supplier for global industry. HS Code 5305.00.20 · Origin: Indonesia.' },
    '110 kg / bal': { id: '110 kg / bal', en: '110 kg / bale' },
    'Panjang serat pilihan': { id: 'Panjang serat pilihan', en: 'Selected fiber length' },
    'Rentang berat bal': { id: 'Rentang berat bal', en: 'Bale weight range' },
    'Regional operating area, not an office pin': { id: 'Wilayah operasi, bukan pin kantor', en: 'Regional operating area, not an office pin' },
    'Hello PT Multi Agro Sulawesi, I am interested in getting a quotation for your agricultural products.': { id: 'Halo PT Multi Agro Sulawesi, saya tertarik untuk meminta penawaran produk pertanian Anda.', en: 'Hello PT Multi Agro Sulawesi, I am interested in getting a quotation for your agricultural products.' },
    'Mohon isi nama lengkap Anda.': { id: 'Mohon isi nama lengkap Anda.', en: 'Please enter your full name.' },
    'Mohon isi nama perusahaan.': { id: 'Mohon isi nama perusahaan.', en: 'Please enter your company name.' },
    'Mohon isi negara atau pelabuhan tujuan.': { id: 'Mohon isi negara atau pelabuhan tujuan.', en: 'Please enter your country or destination port.' },
    'Mohon masukkan alamat email bisnis yang valid.': { id: 'Mohon masukkan alamat email bisnis yang valid.', en: 'Please enter a valid business email address.' },
    'Mohon cantumkan estimasi volume / jumlah kontainer.': { id: 'Mohon cantumkan estimasi kuantitas dalam MT atau kontainer.', en: 'Please enter an estimated quantity in MT or containers.' },
    'Kapasitas aktual dan penawaran.': { id: 'Kapasitas aktual dan penawaran.', en: 'Actual capacity and quotation.' },
    'Muat via WhatsApp': { id: 'Kirim via WhatsApp', en: 'Send via WhatsApp' },
    'Contact via WhatsApp · +62 851-5128-1115': { id: 'Hubungi via WhatsApp · +62 851-5128-1115', en: 'Contact via WhatsApp · +62 851-5128-1115' },
    'Central Sulawesi': { id: 'Sulawesi Tengah', en: 'Central Sulawesi' },
    'Sulawesi Tengah, Indonesia': { id: 'Sulawesi Tengah, Indonesia', en: 'Central Sulawesi, Indonesia' },
    'Sulawesi Tengah, Indonesia Timur': { id: 'Sulawesi Tengah, Indonesia Timur', en: 'Central Sulawesi, Eastern Indonesia' },
    'Sending your inquiry…': { id: 'Mengirim inquiry Anda…', en: 'Sending your inquiry…' },
    'Inquiry sent. Thank you for contacting PT MULTI AGRO SULAWESI.': { id: 'Inquiry terkirim. Terima kasih telah menghubungi PT MULTI AGRO SULAWESI.', en: 'Inquiry sent. Thank you for contacting PT MULTI AGRO SULAWESI.' },
    'Email delivery was unavailable.': { id: 'Pengiriman email belum tersedia.', en: 'Email delivery was unavailable.' },
    'Select language': { id: 'Pilih bahasa', en: 'Select language' },
    'Estimate': { id: 'Estimasi', en: 'Estimate' },
    'Golden Coco Fiber (Coconut Fiber)': { id: 'Cocofiber Emas (Serat Kelapa)', en: 'Golden Coco Fiber (Coconut Fiber)' },
    'Organic Coco Peat (Coir Dust)': { id: 'Coco Peat Organik (Serbuk Sabut Kelapa)', en: 'Organic Coco Peat (Coir Dust)' },
    'Natural Rice Husk': { id: 'Sekam Padi Alami', en: 'Natural Rice Husk' },
    'Low moisture content': { id: 'Kadar air rendah', en: 'Low moisture content' },
    'Low dust percentage': { id: 'Tingkat debu minimal', en: 'Low dust percentage' },
    'High tensile strength': { id: 'Kekuatan tarik tinggi', en: 'High tensile strength' },
    'Uniform bale compaction': { id: 'Pemadatan bal seragam', en: 'Uniform bale compaction' },
    'Hydraulic pressed bales bound with plastic straps (custom bale weight upon request)': { id: 'Bal dipadatkan dengan mesin hidrolik dan diikat sabuk plastik tebal (berat bal kustom sesuai permintaan).', en: 'Hydraulic pressed bales bound with plastic straps (custom bale weight upon request).' },
    'Key Features': { id: 'Fitur Utama', en: 'Key Features' },
    'Export Packaging': { id: 'Pengemasan Ekspor', en: 'Export Packaging' },
    'Primary Industrial Applications': { id: 'Aplikasi Utama', en: 'Primary Applications' },
    'Golden Coco Fiber': { id: 'Cocofiber Emas', en: 'Golden Coco Fiber' },
    'Natural coir fiber, prepared for global industry.': { id: 'Produsen & Eksportir Serat Kelapa Premium Sulawesi Tengah', en: 'Premium Indonesian Coco Fiber & Sustainable Coconut Derivatives' },
    'Established & Registered Indonesian Export Supplier': { id: 'Terdaftar Resmi sebagai Pemasok Ekspor Indonesia', en: 'Established & Registered Indonesian Export Supplier' },
    'Sustainable & Eco-Friendly Sourcing': { id: 'Bahan Baku Ramah Lingkungan & Berkelanjutan', en: 'Sustainable & Eco-Friendly Sourcing' },
    'Strategic Agricultural Export Hub': { id: 'Pusat Komoditas Kelapa Indonesia Timur', en: 'Strategic Agricultural Export Hub' },
    'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.': { id: 'Hubungi tim ekspor kami hari ini untuk mendapatkan lembar spesifikasi teknis dan penawaran harga FOB/CIF terbaik.', en: 'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.' },
    'Full Name': { id: 'Nama Lengkap', en: 'Full Name' },
    'Company Name': { id: 'Nama Perusahaan', en: 'Company Name' },
    'Business Email': { id: 'Email Bisnis', en: 'Business Email' },
    'Phone / WhatsApp Number': { id: 'Nomor HP / WhatsApp', en: 'Phone / WhatsApp Number' },
    'Country of Destination': { id: 'Negara Tujuan', en: 'Country of Destination' },
    'Selected Product': { id: 'Pilihan Produk', en: 'Selected Product' },
    'Estimated Quantity': { id: 'Estimasi Kuantitas', en: 'Estimated Quantity' },
    'Target Port of Discharge': { id: 'Pelabuhan Tujuan (Port of Discharge)', en: 'Target Port of Discharge' },
    'Special Specifications / Message': { id: 'Pesan / Spesifikasi Khusus', en: 'Special Specifications / Message' },
    'e.g., Qingdao Port / Busan Port / Nhava Sheva': { id: 'Nama Pelabuhan Tujuan', en: 'e.g., Qingdao Port / Busan Port / Nhava Sheva' },
    'China / South Korea / India / United States': { id: 'Negara Tujuan Ekspor', en: 'China / South Korea / India / United States' },
    'Enter required moisture level, bale weight, or packaging preferences.': { id: 'Tuliskan target kadar air, berat bal, atau kebutuhan kemasan khusus.', en: 'Enter required moisture level, bale weight, or packaging preferences.' },
    'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.': { id: 'Kirimkan permintaan penawaran harga produk secara langsung ke divisi ekspor kami. Isi formulir di bawah ini dengan menyertakan spesifikasi target, volume kontainer, dan pelabuhan tujuan. Tim kami akan mengirimkan draf penawaran resmi (Proforma Invoice) dalam waktu 1x24 jam kerja.', en: 'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.' },
    'Buyer Trade Assurance': { id: 'Jaminan Keamanan Transaksi Buyer', en: 'Buyer Trade Assurance' },
    'Direct Manufacturer Communication': { id: 'Komunikasi Langsung Produsen', en: 'Direct Manufacturer Communication' },
    'Deal directly with the Indonesian supplier.': { id: 'Berhubungan langsung dengan manajemen PT Multi Agro Sulawesi.', en: 'Deal directly with the Indonesian supplier.' },
    'Export Quality Inspection': { id: 'Pemeriksaan Kualitas Ekspor', en: 'Export Quality Inspection' },
    'Pre-shipment quality check to match contract parameters.': { id: 'Inspeksi ketat sebelum pemuatan kontainer (pre-shipment inspection).', en: 'Pre-shipment quality check to match contract parameters.' },
    'Secure Shipping Documents': { id: 'Kelengkapan Dokumen Ekspor', en: 'Secure Shipping Documents' },
    'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.': { id: 'Dokumen Bill of Lading (B/L), Certificate of Origin (COO), dan Sertifikat Fitosanitari lengkap.', en: 'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.' },
    '@ptmultiagrosulawesi (Instagram)': { id: '@ptmultiagrosulawesi (Instagram)', en: '@ptmultiagrosulawesi (Instagram)' },
    'Prepare email inquiry draft': { id: 'Siapkan Draf Email Penawaran', en: 'Prepare Email Inquiry Draft' },
    'Add the recipient address before sending; no company email was provided.': { id: 'Tambahkan alamat penerima sebelum mengirim; alamat email perusahaan belum tersedia.', en: 'Add the recipient address before sending; no company email was provided.' },
    'Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Please enter the destination port.': { id: 'Mohon isi pelabuhan tujuan.', en: 'Please enter the destination port.' },
    'Customer/Buyer Trade Assurance': { id: 'Jaminan Keamanan Transaksi Buyer', en: 'Buyer Trade Assurance' },
    'Buka navigasi': { id: 'Buka navigasi', en: 'Open navigation' },
    'Navigasi utama': { id: 'Navigasi utama', en: 'Primary navigation' },
    'Navigasi mobile': { id: 'Navigasi mobile', en: 'Mobile navigation' },
    'Cocofiber alami Indonesia siap untuk pengolahan industri': { id: 'Cocofiber alami Indonesia siap untuk pengolahan industri', en: 'Indonesian cocofiber ready for industrial processing' },
    'Bal press cocofiber untuk pengiriman ekspor': { id: 'Bal press cocofiber untuk pengiriman ekspor', en: 'Compressed cocofiber bales ready for export' },
    'Bal press cocofiber padat untuk pengiriman ekspor': { id: 'Bal press cocofiber padat untuk pengiriman ekspor', en: 'Dense compressed cocofiber bales for export' },
    'Bal press cocofiber tersusun di gudang': { id: 'Bal press cocofiber tersusun di gudang', en: 'Compressed cocofiber bales stacked in a warehouse' },
    'Serat sabut kelapa pilihan': { id: 'Serat sabut kelapa pilihan', en: 'Selected coconut coir fiber' },
    'Pengolahan dan pengayakan cocofiber': { id: 'Pengolahan dan pengayakan cocofiber', en: 'Cocofiber processing and screening' },
    'Lihat foto bal cocofiber': { id: 'Lihat foto bal cocofiber', en: 'View cocofiber bale photo' },
    'Lihat foto serat alami': { id: 'Lihat foto serat alami', en: 'View natural fiber photo' },
    'Lihat foto pengolahan': { id: 'Lihat foto pengolahan', en: 'View processing photo' },
    'Lihat foto cocofiber grade matras': { id: 'Lihat foto cocofiber grade matras', en: 'View mattress-grade cocofiber photo' },
    'Open map ↗': { id: 'Buka peta ↗', en: 'Open map ↗' },
    'Regional operating area, not an office pin': { id: 'Area operasional regional, bukan pin kantor', en: 'Regional operating area, not an office pin' },
    'Rooted in Indonesia.': { id: 'Tentang Kami', en: 'About Us' },
    'Ready for industry.': { id: 'Profil Perusahaan', en: 'Company Profile' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Profil Perusahaan', en: 'Company Profile' },
    'Membangun rantai pasok cocofiber yang konsisten melalui kemitraan sumber bahan baku, pengolahan terukur, dan komunikasi ekspor yang jelas.': { id: 'Berbasis di Sulawesi Tengah, PT Multi Agro Sulawesi berfokus pada pengolahan dan ekspor cocofiber berkualitas tinggi beserta produk turunan pertanian yang ramah lingkungan.', en: 'Operating from Central Sulawesi, PT Multi Agro Sulawesi specializes in processing and exporting high-grade cocofiber and eco-friendly agricultural derivatives.' },
    'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'adalah perusahaan pemasok ekspor komoditas pertanian asal Indonesia yang didirikan pada tahun 2025 di bawah kepemimpinan Adit Prayogo selaku pemilik (owner). Berbasis di Sulawesi Tengah, perusahaan berfokus pada pengolahan dan ekspor serat kelapa (cocofiber) berkualitas tinggi beserta produk turunan pertanian yang ramah lingkungan.', en: 'is an Indonesian export supplier founded in 2025 under the leadership of Owner Adit Prayogo. Operating from Central Sulawesi, the company specializes in processing and exporting high-grade coconut fiber (cocofiber) and eco-friendly agricultural derivatives.' },
    'Jaminan Kualitas': { id: 'Jaminan Kualitas', en: 'Quality Assurance' },
    'Rantai Pasok Berkelanjutan': { id: 'Rantai Pasok Berkelanjutan', en: 'Sustainable Supply Chain' },
    'Kepuasan Buyer': { id: 'Kepuasan Buyer', en: 'Buyer Satisfaction' },
    'Inovasi Nilai Tambah': { id: 'Inovasi Nilai Tambah', en: 'Value-Added Innovation' },
    'Our core values': { id: 'Nilai-Nilai Utama Perusahaan', en: 'Our Core Values' },
    'Values that guide every partnership.': { id: 'Nilai yang Memandu Setiap Kemitraan', en: 'Values That Guide Every Partnership' },
    'Integritas': { id: 'Integritas', en: 'Integrity' },
    'Transparansi penuh dalam dokumentasi perdagangan, spesifikasi barang, dan penetapan harga.': { id: 'Transparansi penuh dalam dokumentasi perdagangan, spesifikasi barang, dan penetapan harga.', en: 'Full transparency in trade documentation, product specifications, and pricing.' },
    'Keberlanjutan': { id: 'Keberlanjutan', en: 'Sustainability' },
    'Mengolah 100% bahan alami yang dapat terurai secara alami dan ramah lingkungan.': { id: 'Mengolah 100% bahan alami yang dapat terurai secara alami dan ramah lingkungan.', en: 'Utilizing 100% natural, biodegradable agricultural byproducts.' },
    'Kemitraan': { id: 'Kemitraan', en: 'Partnership' },
    'Membangun hubungan jangka panjang yang saling menguntungkan dengan buyer internasional dan kelompok tani lokal.': { id: 'Membangun hubungan jangka panjang yang saling menguntungkan dengan buyer internasional dan kelompok tani lokal.', en: 'Fostering long-term relationships with international buyers and local farming communities.' },
    'Hydraulic Compressed Baled Cocofiber': { id: 'Cocofiber Emas (Serat Kelapa)', en: 'Golden Coco Fiber (Coconut Fiber)' },
    'Serat sabut kelapa yang dikeringkan, disortir, lalu dipadatkan dengan mesin press hidrolik untuk memaksimalkan efisiensi muatan. Ditujukan bagi kebutuhan industri matras, otomotif, geotekstil, hortikultura, dan komposit.': { id: 'Serat alami yang diekstraksi dari sabut kelapa berkualitas asal Sulawesi Tengah. Diproses secara cermat untuk menghasilkan serat kuning keemasan yang bersih, kuat, dan panjang.', en: 'Natural fiber extracted from the fibrous husk of Central Sulawesi coconuts. Processed using modern decorticating machinery to ensure long, clean, and golden-yellow fibers.' },
    'Hydraulic high-density baled fiber': { id: 'Serat kelapa panjang, bersih, dan kuning keemasan', en: 'Long, clean, golden-yellow coconut fiber' },
    'Max. 15–17%': { id: 'Kadar air rendah (sesuai grade)', en: 'Low moisture content (grade-specific)' },
    'Max. 3% – 5%': { id: 'Tingkat debu rendah', en: 'Low dust percentage' },
    '8 – 22 cm (Sorted Mix)': { id: 'Serat panjang (sesuai grade)', en: 'Long fiber (grade-specific)' },
    '100 – 120 kg / Hydraulic Bale (PP/Steel Strapped)': { id: 'Berat bal kustom sesuai permintaan', en: 'Custom bale weight upon request' },
    'Decorticated, Sun-Dried, Hydraulic Pressed': { id: 'Mesin decorticator modern; bal press hidrolik', en: 'Modern decorticating machinery; hydraulic pressed bales' },
    'Serbuk sabut kelapa untuk kebutuhan buyer hortikultura dan media tanam.': { id: 'Media tanam organik alami yang dihasilkan dari proses pemisahan serat kelapa. Memiliki kemampuan menyerap dan menyimpan air yang sangat baik.', en: 'Organic growing medium produced during coconut fiber extraction, with exceptional moisture retention and aeration properties.' },
    'Sekam padi untuk inquiry pasokan hasil pertanian.': { id: 'Kulit biji padi kering hasil penggilingan Sulawesi yang telah dibersihkan.', en: 'Cleaned husk hulls obtained from dry paddy milling in agricultural hubs across Sulawesi.' },
    'Confirm by grade': { id: 'Tingkat EC optimal', en: 'Optimal EC levels' },
    'Expansion ratio': { id: 'Daya simpan air', en: 'Water-holding capacity' },
    'Provided on inquiry': { id: 'Daya simpan air tinggi', en: 'High water-holding capacity' },
    'Moisture': { id: 'Rentang pH', en: 'pH range' },
    'Confirmed before quotation': { id: 'Netral (sesuai grade)', en: 'Neutral (grade-specific)' },
    'Confirmed per batch': { id: 'Bahan kering (sesuai batch)', en: 'Dry material (batch-specific)' },
    'Bulk / container loading': { id: 'Curah / muat kontainer', en: 'Bulk / container loading' },
    'Natural golden brown': { id: 'Kuning keemasan alami', en: 'Golden-yellow' },
    'Indonesia origin': { id: 'Asal Sulawesi Tengah', en: 'Central Sulawesi origin' },
    'Request coco peat specs ↗': { id: 'Minta spesifikasi coco peat ↗', en: 'Request coco peat specifications ↗' },
    'Request rice husk specs ↗': { id: 'Minta spesifikasi sekam padi ↗', en: 'Request rice husk specifications ↗' },
    'Natural coir fiber, prepared for global industry.': { id: 'Produsen & Eksportir Serat Kelapa Premium Sulawesi Tengah', en: 'Premium Indonesian Coco Fiber & Sustainable Coconut Derivatives' },
    'Pemasok dan eksportir serat sabut kelapa langsung dari Indonesia. Cocofiber tersortir dengan kadar air terkontrol dan kemasan bal press untuk kebutuhan matras, geotekstil, sikat, hortikultura, serta komposit alami.': { id: 'Memasok bahan baku pertanian berkualitas tinggi langsung dari Indonesia Timur ke pasar global dengan jaminan standar ekspor, rantai pasok berkelanjutan, dan pelayanan terpercaya.', en: 'Exporting high-grade agricultural raw materials directly from Central Sulawesi to global markets with guaranteed quality, fair trade, and reliable supply chains.' },
    'Request Export Quote': { id: 'Minta Penawaran Harga', en: 'Request a Quote' },
    'Explore Cocofiber': { id: 'Lihat Katalog Produk', en: 'Explore Products' },
    'Quality control': { id: 'Bahan Baku Berkualitas', en: 'Superior Raw Material' },
    'Pengecekan kadar air, panjang serat, dan impuritas pada setiap batch.': { id: 'Dipilih dari perkebunan kelapa terbaik di Sulawesi Tengah dan sekitarnya.', en: 'Sourced from rich coconut plantations across Central Sulawesi and East Indonesia.' },
    'Steady sourcing': { id: 'Standar Ekspor Internasional', en: 'International Export Standard' },
    'Kemitraan dengan sentra kelapa untuk mendukung kesinambungan pasokan.': { id: 'Pengawasan ketat pada kadar air, panjang serat, dan kerapatan bal ekspor.', en: 'Strictly monitored fiber length, low moisture content, and optimal compaction.' },
    'Efficient packing': { id: 'Pemberdayaan Petani Lokal', en: 'Farmer Empowerment' },
    'Bal press hidrolik dan pengaturan muatan untuk efisiensi pengiriman.': { id: 'Bermitra langsung dengan kelompok tani kelapa untuk menciptakan perdagangan yang adil.', en: 'Building fair supply chains by directly collaborating with local coconut processing communities.' },
    'Export support': { id: 'Pengiriman Tepat Waktu', en: 'Global Shipping Reliability' },
    'Dukungan spesifikasi dan koordinasi dokumen ekspor untuk buyer B2B.': { id: 'Komunikasi responsif dan kepastian jadwal kontainer untuk buyer internasional.', en: 'On-time container shipping and responsive communication for international buyers.' },
    'Natural coir fiber, prepared for global industry.': { id: 'Produsen & Eksportir Serat Kelapa Premium Sulawesi Tengah', en: 'Premium Indonesian Coco Fiber & Sustainable Coconut Derivatives' },
    'Three export commodities.': { id: 'Ringkasan Produk Unggulan', en: 'Featured Products Teaser' },
    'Cocofiber': { id: 'Cocofiber Emas', en: 'Golden Coco Fiber' },
    'Coco peat': { id: 'Coco Peat Organik', en: 'Organic Coco Peat' },
    'Rice husk': { id: 'Sekam Padi Alami', en: 'Natural Rice Husk' },
    'Serat sabut kelapa': { id: 'Serat alam fleksibel dan kuat untuk bahan kasur, jok otomotif, dan sabut pengendali erosi.', en: 'High-tensile natural fiber for mattresses, automotive seating, and erosion-control mats.' },
    'Serbuk sabut kelapa': { id: 'Media tanam berkualitas dengan daya serap air tinggi untuk hortikultura dan rumah kaca.', en: 'High water-retention growing medium for horticulture, commercial greenhouses, and soil conditioning.' },
    'Sekam padi': { id: 'Produk sampingan pertanian ramah lingkungan untuk bahan bakar industri dan alas kandang unggas.', en: 'Eco-friendly agricultural byproduct for industrial fuel, poultry bedding, and silica extraction.' },
    'Planning your next agricultural supply?': { id: 'Siap Mengimpor Cocofiber Berkualitas dari Indonesia?', en: 'Ready to Source Premium Coco Fiber from Indonesia?' },
    'Request a quotation': { id: 'Hubungi Tim Sales via WhatsApp', en: 'Contact Sales via WhatsApp' },
    'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.': { id: 'Hubungi tim ekspor kami hari ini untuk mendapatkan lembar spesifikasi teknis dan penawaran harga FOB/CIF terbaik.', en: 'Contact our sales export team today to receive detailed specification sheets and competitive FOB/CIF shipping quotes.' },
    'Rooted in Indonesia.': { id: 'Tentang Kami', en: 'About Us' },
    'Ready for industry.': { id: 'Profil Perusahaan', en: 'Company Profile' },
    'Natural fiber, prepared with industrial needs in mind.': { id: 'Profil Perusahaan', en: 'Company Profile' },
    'Membangun rantai pasok cocofiber yang konsisten melalui kemitraan sumber bahan baku, pengolahan terukur, dan komunikasi ekspor yang jelas.': { id: 'Berbasis di Sulawesi Tengah, PT Multi Agro Sulawesi berfokus pada pengolahan dan ekspor cocofiber berkualitas tinggi beserta produk turunan pertanian yang ramah lingkungan.', en: 'Operating from Central Sulawesi, PT Multi Agro Sulawesi specializes in processing and exporting high-grade cocofiber and eco-friendly agricultural derivatives.' },
    'bermitra dengan jaringan petani dan sentra pengolahan sabut kelapa di Indonesia. Produk cocofiber disiapkan untuk kebutuhan manufaktur di Asia Timur, Timur Tengah, Eropa, dan Amerika Utara.': { id: 'adalah perusahaan pemasok ekspor komoditas pertanian asal Indonesia yang didirikan pada tahun 2025 di bawah kepemimpinan Adit Prayogo selaku pemilik (owner). Berbasis di Sulawesi Tengah, perusahaan berfokus pada pengolahan dan ekspor serat kelapa (cocofiber) berkualitas tinggi beserta produk turunan pertanian yang ramah lingkungan.', en: 'is an Indonesian export supplier founded in 2025 under the leadership of Owner Adit Prayogo. Operating from Central Sulawesi, the company specializes in processing and exporting high-grade coconut fiber (cocofiber) and eco-friendly agricultural derivatives.' },
    'Jaminan Kualitas': { id: 'Jaminan Kualitas', en: 'Quality Assurance' },
    'Rantai Pasok Berkelanjutan': { id: 'Rantai Pasok Berkelanjutan', en: 'Sustainable Supply Chain' },
    'Kepuasan Buyer': { id: 'Kepuasan Buyer', en: 'Buyer Satisfaction' },
    'Inovasi Nilai Tambah': { id: 'Inovasi Nilai Tambah', en: 'Value-Added Innovation' },
    'Our core values': { id: 'Nilai-Nilai Utama Perusahaan', en: 'Our Core Values' },
    'Values that guide every partnership.': { id: 'Nilai yang Memandu Setiap Kemitraan', en: 'Values That Guide Every Partnership' },
    'Integritas': { id: 'Integritas', en: 'Integrity' },
    'Transparansi penuh dalam dokumentasi perdagangan, spesifikasi barang, dan penetapan harga.': { id: 'Transparansi penuh dalam dokumentasi perdagangan, spesifikasi barang, dan penetapan harga.', en: 'Full transparency in trade documentation, product specifications, and pricing.' },
    'Keberlanjutan': { id: 'Keberlanjutan', en: 'Sustainability' },
    'Mengolah 100% bahan alami yang dapat terurai secara alami dan ramah lingkungan.': { id: 'Mengolah 100% bahan alami yang dapat terurai secara alami dan ramah lingkungan.', en: 'Utilizing 100% natural, biodegradable agricultural byproducts.' },
    'Kemitraan': { id: 'Kemitraan', en: 'Partnership' },
    'Membangun hubungan jangka panjang yang saling menguntungkan dengan buyer internasional dan kelompok tani lokal.': { id: 'Membangun hubungan jangka panjang yang saling menguntungkan dengan buyer internasional dan kelompok tani lokal.', en: 'Fostering long-term relationships with international buyers and local farming communities.' },
    'Golden Coco Fiber (Coconut Fiber)': { id: 'Cocofiber Emas (Serat Kelapa)', en: 'Golden Coco Fiber (Coconut Fiber)' },
    'Natural fiber extracted from the fibrous husk of Central Sulawesi coconuts. Processed using modern decorticating machinery to ensure long, clean, and golden-yellow fibers.': { id: 'Serat alami yang diestraksi dari sabut kelapa berkualitas asal Sulawesi Tengah. Diproses secara cermat untuk menghasilkan serat berwarna kuning keemasan yang bersih, kuat, dan panjang.', en: 'Natural fiber extracted from the fibrous husk of Central Sulawesi coconuts. Processed using modern decorticating machinery to ensure long, clean, and golden-yellow fibers.' },
    'High water-retention growing medium for horticulture, commercial greenhouses, and soil conditioning.': { id: 'Media tanam berkualitas dengan daya serap air tinggi untuk hortikultura, rumah kaca, dan perbaikan tanah.', en: 'High water-retention growing medium ideal for horticulture, commercial greenhouses, and soil conditioning.' },
    'Eco-friendly agricultural byproduct for industrial fuel, poultry bedding, and silica extraction.': { id: 'Produk sampingan pertanian ramah lingkungan untuk bahan bakar industri, alas kandang unggas, dan ekstraksi silika.', en: 'Eco-friendly agricultural byproduct for industrial fuel, poultry bedding, and silica extraction.' },
    'Long, clean, golden-yellow coconut fiber': { id: 'Serat kelapa panjang, bersih, dan kuning keemasan', en: 'Long, clean, golden-yellow coconut fiber' },
    'Low moisture content (grade-specific)': { id: 'Kadar air rendah (sesuai grade)', en: 'Low moisture content (grade-specific)' },
    'Custom bale weight upon request': { id: 'Berat bal kustom sesuai permintaan', en: 'Custom bale weight upon request' },
    'Modern decorticating machinery; hydraulic pressed bales': { id: 'Mesin decorticator modern; bal press hidrolik', en: 'Modern decorticating machinery; hydraulic pressed bales' },
    'Coconut fiber mats': { id: 'Matras serat kelapa', en: 'Coconut fiber mats' },
    'Erosion control netting': { id: 'Jaring pengendali erosi', en: 'Erosion control netting' },
    'Acoustic insulation panels': { id: 'Panel insulasi akustik', en: 'Acoustic insulation panels' },
    'High water-holding capacity': { id: 'Daya simpan air tinggi', en: 'High water-holding capacity' },
    'Optimal EC levels': { id: 'Tingkat EC optimal', en: 'Optimal EC levels' },
    'Neutral pH range': { id: 'Rentang pH netral', en: 'Neutral pH range' },
    '100% natural organic material': { id: '100% bahan organik alami', en: '100% natural organic material' },
    'Hydroponic farming': { id: 'Pertanian hidroponik', en: 'Hydroponic farming' },
    'Commercial greenhouse soil conditioning': { id: 'Perbaikan tanah rumah kaca komersial', en: 'Commercial greenhouse soil conditioning' },
    'Potting mixes': { id: 'Campuran media tanam', en: 'Potting mixes' },
    'Nursery bedding': { id: 'Media pembibitan', en: 'Nursery bedding' },
    'High-density blocks / briquettes or bulk bags': { id: 'Blok padat (briket) atau karung curah', en: 'High-density blocks/briquettes or bulk bags' },
    'Dry material': { id: 'Bahan kering', en: 'Dry material' },
    'High silica content': { id: 'Kandungan silika tinggi', en: 'High silica content' },
    'Excellent thermal properties': { id: 'Sifat termal sangat baik', en: 'Excellent thermal properties' },
    'Biomass industrial fuel': { id: 'Bahan bakar biomassa industri', en: 'Biomass industrial fuel' },
    'Poultry bedding': { id: 'Alas kandang unggas', en: 'Poultry bedding' },
    'Soil aeration additive': { id: 'Bahan tambahan aerasi tanah', en: 'Soil aeration additive' },
    'Ash production': { id: 'Produksi abu', en: 'Ash production' },
    'Pressed bags or woven polypropylene sacks': { id: 'Karung pres atau karung anyaman polypropylene', en: 'Pressed bags or woven polypropylene sacks' },
    'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.': { id: 'Isi formulir ini lalu teruskan inquiry melalui WhatsApp. Pengiriman email memerlukan endpoint perusahaan.', en: 'Complete the form, then continue via WhatsApp to send your inquiry. Email delivery requires a company endpoint.' },
    'Country / destination port *': { id: 'Negara Tujuan *', en: 'Country of Destination *' },
    'Phone / WhatsApp Number': { id: 'Nomor HP / WhatsApp', en: 'Phone / WhatsApp Number' },
    'Target Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Estimated volume *': { id: 'Estimasi Kuantitas *', en: 'Estimated Quantity *' },
    'Special Specifications / Message': { id: 'Pesan / Spesifikasi Khusus', en: 'Special Specifications / Message' },
    'Please enter the destination port.': { id: 'Mohon isi pelabuhan tujuan.', en: 'Please enter the destination port.' },
    'Mohon isi negara atau pelabuhan tujuan.': { id: 'Mohon isi negara tujuan.', en: 'Please enter the country of destination.' },
    'Mohon cantumkan estimasi volume / jumlah kontainer.': { id: 'Mohon isi estimasi kuantitas dalam ton atau kontainer 40ft HC.', en: 'Please enter an estimated quantity in tons or 40ft HC containers.' },
    'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.': { id: 'Kirimkan permintaan penawaran harga produk secara langsung ke divisi ekspor kami. Isi formulir di bawah ini dengan menyertakan spesifikasi target, volume kontainer, dan pelabuhan tujuan. Tim kami akan mengirimkan draf penawaran resmi (Proforma Invoice) dalam waktu 1x24 jam kerja.', en: 'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.' },
    'Buyer Trade Assurance': { id: 'Jaminan Keamanan Transaksi Buyer', en: 'Buyer Trade Assurance' },
    'Direct Manufacturer Communication': { id: 'Komunikasi Langsung Produsen', en: 'Direct Manufacturer Communication' },
    'Deal directly with the Indonesian supplier.': { id: 'Berhubungan langsung dengan manajemen PT Multi Agro Sulawesi.', en: 'Deal directly with the Indonesian supplier.' },
    'Export Quality Inspection': { id: 'Pemeriksaan Kualitas Ekspor', en: 'Export Quality Inspection' },
    'Pre-shipment quality check to match contract parameters.': { id: 'Inspeksi ketat sebelum pemuatan kontainer (pre-shipment inspection).', en: 'Pre-shipment quality check to match contract parameters.' },
    'Secure Shipping Documents': { id: 'Kelengkapan Dokumen Ekspor', en: 'Secure Shipping Documents' },
    'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.': { id: 'Dokumen Bill of Lading (B/L), Certificate of Origin (COO), dan Sertifikat Fitosanitari lengkap.', en: 'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.' },
    '@ptmultiagrosulawesi (Instagram)': { id: '@ptmultiagrosulawesi (Instagram)', en: '@ptmultiagrosulawesi (Instagram)' },
    'Prepare email inquiry draft': { id: 'Siapkan Draf Email Penawaran', en: 'Prepare Email Inquiry Draft' },
    'Add the recipient address before sending; no company email was provided.': { id: 'Tambahkan alamat penerima sebelum mengirim; alamat email perusahaan belum tersedia.', en: 'Add the recipient address before sending; no company email was provided.' },
    'Golden Coco Fiber': { id: 'Cocofiber Emas', en: 'Golden Coco Fiber' },
    'Golden Coco Fiber (Coconut Fiber)': { id: 'Cocofiber Emas (Serat Kelapa)', en: 'Golden Coco Fiber (Coconut Fiber)' },
    'Long, clean, golden-yellow coconut fiber': { id: 'Serat kelapa panjang, bersih, dan kuning keemasan', en: 'Long, clean, golden-yellow coconut fiber' },
    'Low moisture content (grade-specific)': { id: 'Kadar air rendah (sesuai grade)', en: 'Low moisture content (grade-specific)' },
    'Custom bale weight upon request': { id: 'Berat bal kustom sesuai permintaan', en: 'Custom bale weight upon request' },
    'Modern decorticating machinery; hydraulic pressed bales': { id: 'Mesin decorticator modern; bal press hidrolik', en: 'Modern decorticating machinery; hydraulic pressed bales' },
    'Coconut fiber mats': { id: 'Matras serat kelapa', en: 'Coconut fiber mats' },
    'Erosion control netting': { id: 'Jaring pengendali erosi', en: 'Erosion control netting' },
    'Acoustic insulation panels': { id: 'Panel insulasi akustik', en: 'Acoustic insulation panels' },
    'High water-holding capacity': { id: 'Daya simpan air tinggi', en: 'High water-holding capacity' },
    'Optimal EC levels': { id: 'Tingkat EC optimal', en: 'Optimal EC levels' },
    'Neutral pH range': { id: 'Rentang pH netral', en: 'Neutral pH range' },
    '100% natural organic material': { id: '100% bahan organik alami', en: '100% natural organic material' },
    'Hydroponic farming': { id: 'Pertanian hidroponik', en: 'Hydroponic farming' },
    'Commercial greenhouse soil conditioning': { id: 'Perbaikan tanah rumah kaca komersial', en: 'Commercial greenhouse soil conditioning' },
    'Potting mixes': { id: 'Campuran media tanam', en: 'Potting mixes' },
    'Nursery bedding': { id: 'Media pembibitan', en: 'Nursery bedding' },
    'High-density blocks / briquettes or bulk bags': { id: 'Blok padat (briket) atau karung curah', en: 'High-density blocks/briquettes or bulk bags' },
    'Dry material': { id: 'Bahan kering', en: 'Dry material' },
    'High silica content': { id: 'Kandungan silika tinggi', en: 'High silica content' },
    'Excellent thermal properties': { id: 'Sifat termal sangat baik', en: 'Excellent thermal properties' },
    'Biomass industrial fuel': { id: 'Bahan bakar biomassa industri', en: 'Biomass industrial fuel' },
    'Poultry bedding': { id: 'Alas kandang unggas', en: 'Poultry bedding' },
    'Soil aeration additive': { id: 'Bahan tambahan aerasi tanah', en: 'Soil aeration additive' },
    'Ash production': { id: 'Produksi abu', en: 'Ash production' },
    'Pressed bags or woven polypropylene sacks': { id: 'Karung pres atau karung anyaman polypropylene', en: 'Pressed bags or woven polypropylene sacks' },
    'Full Name': { id: 'Nama Lengkap', en: 'Full Name' },
    'Company Name': { id: 'Nama Perusahaan', en: 'Company Name' },
    'Business Email': { id: 'Email Bisnis', en: 'Business Email' },
    'Phone / WhatsApp Number': { id: 'Nomor HP / WhatsApp', en: 'Phone / WhatsApp Number' },
    'Country of Destination *': { id: 'Negara Tujuan *', en: 'Country of Destination *' },
    'Selected Product *': { id: 'Pilihan Produk *', en: 'Selected Product *' },
    'Estimated Quantity *': { id: 'Estimasi Kuantitas *', en: 'Estimated Quantity *' },
    'Target Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Special Specifications / Message': { id: 'Pesan / Spesifikasi Khusus', en: 'Special Specifications / Message' },
    'e.g., Qingdao Port / Busan Port / Nhava Sheva': { id: 'Nama Pelabuhan Tujuan', en: 'e.g., Qingdao Port / Busan Port / Nhava Sheva' },
    'China / South Korea / India / United States': { id: 'Negara Tujuan Ekspor', en: 'China / South Korea / India / United States' },
    'Enter required moisture level, bale weight, or packaging preferences.': { id: 'Tuliskan target kadar air, berat bal, atau kebutuhan kemasan khusus.', en: 'Enter required moisture level, bale weight, or packaging preferences.' },
    'Please enter the destination port.': { id: 'Mohon isi pelabuhan tujuan.', en: 'Please enter the destination port.' },
    'Please enter the country of destination.': { id: 'Mohon isi negara tujuan.', en: 'Please enter the country of destination.' },
    'Please enter an estimated quantity in tons or 40ft HC containers.': { id: 'Mohon isi estimasi kuantitas dalam ton atau kontainer 40ft HC.', en: 'Please enter an estimated quantity in tons or 40ft HC containers.' },
    'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.': { id: 'Kirimkan permintaan penawaran harga produk secara langsung ke divisi ekspor kami. Isi formulir di bawah ini dengan menyertakan spesifikasi target, volume kontainer, dan pelabuhan tujuan. Tim kami akan mengirimkan draf penawaran resmi (Proforma Invoice) dalam waktu 1x24 jam kerja.', en: 'Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.' },
    'Buyer Trade Assurance': { id: 'Jaminan Keamanan Transaksi Buyer', en: 'Buyer Trade Assurance' },
    'Direct Manufacturer Communication': { id: 'Komunikasi Langsung Produsen', en: 'Direct Manufacturer Communication' },
    'Deal directly with the Indonesian supplier.': { id: 'Berhubungan langsung dengan manajemen PT Multi Agro Sulawesi.', en: 'Deal directly with the Indonesian supplier.' },
    'Export Quality Inspection': { id: 'Pemeriksaan Kualitas Ekspor', en: 'Export Quality Inspection' },
    'Pre-shipment quality check to match contract parameters.': { id: 'Inspeksi ketat sebelum pemuatan kontainer (pre-shipment inspection).', en: 'Pre-shipment quality check to match contract parameters.' },
    'Secure Shipping Documents': { id: 'Kelengkapan Dokumen Ekspor', en: 'Secure Shipping Documents' },
    'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.': { id: 'Dokumen Bill of Lading (B/L), Certificate of Origin (COO), dan Sertifikat Fitosanitari lengkap.', en: 'Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.' },
    '@ptmultiagrosulawesi (Instagram)': { id: '@ptmultiagrosulawesi (Instagram)', en: '@ptmultiagrosulawesi (Instagram)' },
    'Prepare email inquiry draft': { id: 'Siapkan Draf Email Penawaran', en: 'Prepare Email Inquiry Draft' },
    'Add the recipient address before sending; no company email was provided.': { id: 'Tambahkan alamat penerima sebelum mengirim; alamat email perusahaan belum tersedia.', en: 'Add the recipient address before sending; no company email was provided.' },
    'Country / destination port *': { id: 'Negara Tujuan *', en: 'Country of Destination *' },
    'Target Port of Discharge *': { id: 'Pelabuhan Tujuan (Port of Discharge) *', en: 'Target Port of Discharge *' },
    'Phone / WhatsApp Number': { id: 'Nomor HP / WhatsApp', en: 'Phone / WhatsApp Number' },
    'Estimated volume *': { id: 'Estimasi Kuantitas *', en: 'Estimated Quantity *' },
    'e.g. Japan / Osaka': { id: 'China / Korea Selatan / India / Amerika Serikat', en: 'China / South Korea / India / United States' },
    'e.g. 1 x 40ft HC (24 MT)': { id: 'Contoh: 1 Kontainer 40ft High Cube', en: 'e.g., 1 x 40ft High Cube Container' },
    'Moisture target, bale weight, documentation or preferred shipping schedule': { id: 'Tuliskan target kadar air, berat bal, atau kebutuhan kemasan khusus.', en: 'Enter required moisture level, bale weight, or packaging preferences.' },
    'Customer/Buyer Trade Assurance': { id: 'Jaminan Keamanan Transaksi Buyer', en: 'Buyer Trade Assurance' },
    '+1 234 567 890': { id: '+62 812 3456 7890', en: '+1 234 567 890' },
    'Official WhatsApp': { id: 'WhatsApp Resmi', en: 'Official WhatsApp' },
    'Social Media': { id: 'Media Sosial', en: 'Social Media' },
    'Trade Inquiry: Agricultural Commodity Import - PT Multi Agro Sulawesi': { id: 'Permintaan Penawaran Komoditas Ekspor - PT Multi Agro Sulawesi', en: 'Trade Inquiry: Agricultural Commodity Import - PT Multi Agro Sulawesi' },
    'WhatsApp resmi tersedia untuk komunikasi langsung. Inquiry formal juga dapat dikirim melalui profil go4WorldBusiness.': { id: 'WhatsApp resmi tersedia untuk komunikasi langsung. Inquiry formal juga dapat dikirim melalui profil go4WorldBusiness.', en: 'Official WhatsApp is available for direct communication. Formal inquiries can also be sent through the go4WorldBusiness profile.' }
  };

  const state = {
    activeCategory: 'all',
    calcMode: 'container', // 'container' | 'weight'
    selectedGradeId: DATA.products[1]?.id || DATA.products[0].id
  };

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatNumber(num, decimals = 1) {
    return Number(num).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatInt(num) {
    return Math.round(num).toLocaleString('en-US');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function localizeText(text, locale = currentLocale) {
    const normalizedText = String(text).replace(/\s+/g, ' ').trim();
    const translation = TRANSLATIONS[text] || Object.entries(TRANSLATIONS)
      .find(([key]) => key.replace(/\s+/g, ' ').trim() === normalizedText)?.[1];
    if (translation) return translation[locale] || text;
    const reverse = Object.values(TRANSLATIONS).find((entry) =>
      entry.en.replace(/\s+/g, ' ').trim() === normalizedText || entry.id.replace(/\s+/g, ' ').trim() === normalizedText
    );
    return reverse?.[locale] || text;
  }

  // Localize only new fragments before they enter the document; existing page
  // content is already authored in the language selected by its route.
  function localizeMarkup(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const current = node.nodeValue;
      const source = current.trim();
      if (source) node.nodeValue = current.replace(source, localizeText(source));
      node = walker.nextNode();
    }

    template.content.querySelectorAll('[placeholder], [aria-label], [title], [alt]').forEach((element) => {
      ['placeholder', 'aria-label', 'title', 'alt'].forEach((attribute) => {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, localizeText(element.getAttribute(attribute)));
      });
    });
    return template.innerHTML;
  }

  function whatsappUrl(message) {
    return `https://wa.me/${DATA.company.whatsappDigits}?text=${encodeURIComponent(message)}`;
  }

  function whatsappMessageTemplate(locale = currentLocale) {
    return locale === 'id'
      ? 'Halo tim PT Multi Agro Sulawesi, saya tertarik untuk mempelajari produk Cocofiber / Coco Peat Anda. Mohon informasi lembar spesifikasi dan harga pengiriman.'
      : 'Hello PT Multi Agro Sulawesi team, I am interested in importing your Coco Fiber / Coco Peat products. Please provide me with product specs and shipping rates.';
  }

  function initWhatsAppLinks() {
    const defaultMessage = whatsappMessageTemplate();
    if (document.body.dataset.page === 'home') {
      const quoteCta = qs('main a[href*="#rfq-form"]');
      if (quoteCta && !quoteCta.parentElement.querySelector('[data-whatsapp-link]')) {
        const cta = document.createElement('a');
        cta.dataset.whatsappLink = '';
        cta.className = 'inline-flex items-center gap-3 border border-leaf-green bg-leaf-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#245b34]';
        cta.textContent = localizeText('Contact via WhatsApp');
        quoteCta.after(cta);
      }
    }

    if (document.body.dataset.page === 'contact') {
      const profileLink = qsa('main aside a').find((link) => link.href.includes('go4worldbusiness.com'));
      if (profileLink && !profileLink.parentElement.querySelector('[data-whatsapp-link]')) {
        const cta = document.createElement('a');
        cta.dataset.whatsappLink = '';
        cta.className = 'mt-3 flex items-center justify-center gap-2 bg-leaf-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245b34]';
        cta.textContent = localizeText('Contact via WhatsApp · +62 851-5128-1115');
        profileLink.after(cta);
      }
    }

    qsa('[data-whatsapp-link]').forEach((link) => {
      link.href = whatsappUrl(defaultMessage);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });

    const floatingLink = qs('.whatsapp-float') || document.createElement('a');
    floatingLink.className = 'whatsapp-float';
    floatingLink.href = whatsappUrl(defaultMessage);
    floatingLink.target = '_blank';
    floatingLink.rel = 'noopener noreferrer';
    floatingLink.setAttribute('aria-label', localizeText('Contact via WhatsApp'));
    const icon = floatingLink.querySelector('svg')?.outerHTML || '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.5 0 .15 5.34.15 11.92c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.49-8.43ZM12.09 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.84 9.84 0 0 1-1.51-5.27c0-5.46 4.45-9.91 9.92-9.91 2.64 0 5.12 1.03 6.99 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.94 9.9Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>';
    floatingLink.innerHTML = `${icon}<span>${localizeText('Chat via WhatsApp')}</span>`;
    if (!floatingLink.isConnected) document.body.append(floatingLink);
    initContactExtras();
  }

  function initContactMap() {
    if (document.body.dataset.page !== 'contact') return;
    const aside = qs('main aside');
    if (!aside) return;

    const map = document.createElement('div');
    map.className = 'mt-6 overflow-hidden border border-[#E5DACB] bg-white';
    map.innerHTML = localizeMarkup(`
      <iframe title="Map of Central Sulawesi, Indonesia" class="h-56 w-full border-0" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=119.2%2C-3.1%2C124.2%2C1.5&amp;layer=mapnik&amp;marker=-1.0%2C120.5" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <div class="p-3"><strong class="block text-xs text-espresso-950">Sulawesi Tengah, Indonesia</strong><span class="text-[10px] text-[#5A4A3F]">Regional operating area, not an office pin</span></div>
    `);
    const mapFrame = map.querySelector('iframe');
    if (mapFrame) {
      mapFrame.width = '640';
      mapFrame.height = '320';
    }
    aside.append(map);
  }

  function initContactExtras() {
    if (document.body.dataset.page !== 'contact') return;
    const aside = qs('main aside');
    const whatsappLink = qs('[data-whatsapp-link]', aside);
    if (!aside || !whatsappLink) return;

    const phoneLabel = qsa('span', aside).find((element) => element.textContent.trim() === localizeText('Public telephone'));
    if (phoneLabel?.nextElementSibling) {
      phoneLabel.textContent = localizeText('Official WhatsApp');
      phoneLabel.nextElementSibling.textContent = DATA.company.whatsapp;
    }
    const contactNote = qsa('p', aside).find((element) => /nomor telepon tidak dipublikasikan|telephone is not listed/i.test(element.textContent));
    if (contactNote) contactNote.textContent = localizeText('Official WhatsApp is available for direct communication. Formal inquiries can also be sent through the go4WorldBusiness profile.');

    const form = qs('#rfq-form');
    if (form && !qs('[data-rfq-instructions]', form)) {
      const instructions = document.createElement('p');
      instructions.dataset.rfqInstructions = '';
      instructions.textContent = localizeText('Submit your product inquiry directly to our sales export department. Please fill out the form below with your target specifications, required volume, and destination port. Our team will respond with a formal proforma quotation within 24 business hours.');
      instructions.className = 'mb-6 max-w-2xl text-sm leading-6 text-[#5A4A3F]';
      form.firstElementChild?.after(instructions);
    }

    let instagramLink = qs('[data-instagram-link]', aside);
    if (!instagramLink) {
      instagramLink = document.createElement('a');
      instagramLink.dataset.instagramLink = '';
      instagramLink.className = 'mt-3 block text-center text-xs font-semibold text-espresso-950 underline decoration-gold-500 underline-offset-4';
      instagramLink.href = 'https://www.instagram.com/ptmultiagrosulawesi/';
      instagramLink.target = '_blank';
      instagramLink.rel = 'noopener noreferrer';
      instagramLink.textContent = '@ptmultiagrosulawesi (Instagram)';
      whatsappLink.after(instagramLink);
    }

    let emailLink = qs('[data-email-template]', aside);
    if (!emailLink) {
      emailLink = document.createElement('a');
      emailLink.dataset.emailTemplate = '';
      emailLink.className = 'mt-3 block text-center text-xs font-semibold text-espresso-950 underline decoration-gold-500 underline-offset-4';
      instagramLink.after(emailLink);
    }

    const subject = currentLocale === 'id'
      ? 'Permintaan Penawaran Komoditas Ekspor - PT Multi Agro Sulawesi'
      : 'Trade Inquiry: Agricultural Commodity Import - PT Multi Agro Sulawesi';
    const body = currentLocale === 'id'
      ? 'Kepada Tim Sales Ekspor,\n\nMelalui email ini, kami ingin mengajukan permintaan penawaran produk komoditas pertanian dari PT Multi Agro Sulawesi. Mohon kirimkan katalog resmi serta penawaran harga FOB/CIF sesuai rincian berikut:\n\nKami menantikan konfirmasi dan balasan dari tim Anda.\n\nHormat kami,\nNama Anda\nPerusahaan\nNegara'
      : 'Dear Export Sales Team,\n\nI am writing to inquire about sourcing coconut fiber / agricultural derivatives from PT Multi Agro Sulawesi. Please send us your official catalog and best FOB/CIF quotation based on the details below:\n\nWe look forward to receiving your prompt response.\n\nBest regards,\nYour Name\nYour Company Name\nCountry';
    emailLink.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    emailLink.textContent = currentLocale === 'id' ? 'Siapkan Draf Email Penawaran' : 'Prepare Email Inquiry Draft';
    emailLink.title = currentLocale === 'id'
      ? 'Tambahkan alamat penerima; alamat email perusahaan belum tersedia.'
      : 'Add the recipient address; no company email was provided.';

    if (!qs('#buyer-trade-assurance')) {
      const rfqSection = qs('#rfq-form')?.closest('section');
      if (rfqSection) {
        const assurance = document.createElement('section');
        assurance.id = 'buyer-trade-assurance';
        assurance.className = 'bg-white py-14';
        assurance.innerHTML = localizeMarkup(`
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mb-7"><p class="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Buyer Trade Assurance</p><h2 class="mt-2 font-display text-3xl text-espresso-950">Confidence in every inquiry.</h2></div>
            <div class="grid gap-4 md:grid-cols-3">
              <article class="border border-[#E5DACB] bg-ivory-50 p-5"><h3 class="font-semibold text-espresso-950">Direct Manufacturer Communication</h3><p class="mt-2 text-sm leading-6 text-[#5A4A3F]">Deal directly with the Indonesian supplier.</p></article>
              <article class="border border-[#E5DACB] bg-ivory-50 p-5"><h3 class="font-semibold text-espresso-950">Export Quality Inspection</h3><p class="mt-2 text-sm leading-6 text-[#5A4A3F]">Pre-shipment quality check to match contract parameters.</p></article>
              <article class="border border-[#E5DACB] bg-ivory-50 p-5"><h3 class="font-semibold text-espresso-950">Secure Shipping Documents</h3><p class="mt-2 text-sm leading-6 text-[#5A4A3F]">Complete Bill of Lading, Certificate of Origin, and Phytosanitary Certificates provided.</p></article>
            </div>
          </div>
        `);
        rfqSection.after(assurance);
      }
    }
  }

  /* --------------------------------------------------------------------------
     1. Header Scroll State, Scroll-Spy & Mobile Menu
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = qs('#site-header');
    const mobileBtn = qs('#mobile-menu-btn');
    const mobileMenu = qs('#mobile-menu');
    const iconOpen = qs('#menu-icon-open');
    const iconClose = qs('#menu-icon-close');
    const navLinks = qsa('.nav-link');
    const mobileNavLinks = qsa('.mobile-nav-link:not(.bg-gold-500)');
    const currentPage = document.body.dataset.page;

    function toggleMobileMenu(forceClose = false) {
      if (!mobileMenu || !mobileBtn) return;
      const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
      const shouldOpen = forceClose ? false : !isCurrentlyOpen;
      mobileMenu.classList.toggle('hidden', !shouldOpen);
      iconOpen?.classList.toggle('hidden', shouldOpen);
      iconClose?.classList.toggle('hidden', !shouldOpen);
      mobileBtn.setAttribute('aria-expanded', String(shouldOpen));
    }

    mobileBtn?.addEventListener('click', () => toggleMobileMenu());
    qsa('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    function updateHeaderOnScroll() {
      header?.classList.toggle('scrolled', window.scrollY > 30);
    }

    [...navLinks, ...mobileNavLinks].forEach((link) => {
      const targetPage = link.getAttribute('href')?.split('#')[0].replace('.html', '') || 'index';
      const isActive = targetPage === currentPage || (currentPage === 'home' && targetPage === 'index');
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();
  }

  function initProductGallery() {
    const mainImage = qs('#product-main-image');
    if (!mainImage) return;

    qsa('[data-product-image]').forEach((button) => {
      button.addEventListener('click', () => {
        const image = button.dataset.productImage;
        const alt = localizeText(button.dataset.productAlt || '');
        if (!image) return;
        mainImage.src = image;
        mainImage.alt = alt;
        qsa('[data-product-image]').forEach((thumbnail) => {
          const selected = thumbnail === button;
          thumbnail.classList.toggle('is-selected', selected);
          thumbnail.setAttribute('aria-pressed', String(selected));
        });
      });
    });
  }

  function initLoadEstimator() {
    const estimator = qs('#load-estimator');
    if (!estimator) return;

    const weightSlider = qs('#bale-weight');
    const weightOutput = qs('#bale-weight-value');
    const loadOutput = qs('#load-estimate');
    const baleOutput = qs('#bale-estimate');
    const quoteLink = qs('#load-quote-link');
    const featuredGrade = DATA.products.find((product) => product.id === 'cf-raw-golden') || DATA.products[0];
    const capacity = {
      '20ft': featuredGrade.containerLoad['20ft'],
      '40hc': featuredGrade.containerLoad['40hc']
    };

    function updateEstimate() {
      const type = qs('input[name="load-container"]:checked', estimator)?.value || '40hc';
      const weightKg = Number(weightSlider?.value) || 100;
      const load = capacity[type];
      const bales = Math.floor(load.bales * (featuredGrade.baleAvgKg / weightKg));
      const totalMt = (bales * weightKg) / 1000;
      const containerLabel = type === '40hc' ? '40ft HC' : '20ft';
      const volume = currentLocale === 'id'
        ? `1 x ${containerLabel} (estimasi ${totalMt.toFixed(1)} MT / ${bales} bal @ ${weightKg} kg)`
        : `1 x ${containerLabel} (estimate ${totalMt.toFixed(1)} MT / ${bales} bales @ ${weightKg} kg)`;

      if (weightOutput) weightOutput.textContent = `${weightKg} kg / ${currentLocale === 'id' ? 'bal' : 'bale'}`;
      if (loadOutput) loadOutput.textContent = `${totalMt.toFixed(1)} MT`;
      if (baleOutput) baleOutput.textContent = `${bales} ${currentLocale === 'id' ? 'bal' : 'bales'}`;
      if (quoteLink) {
        const params = new URLSearchParams({
          grade: featuredGrade.name,
          volume,
          message: currentLocale === 'id'
            ? `Estimasi muatan: ${volume}. Mohon konfirmasi kapasitas aktual dan penawaran.`
            : `Estimated load: ${volume}. Please confirm actual capacity and quotation.`
        });
        quoteLink.href = `contact.html?${params.toString()}#rfq-form`;
      }
    }

    estimator.addEventListener('change', updateEstimate);
    weightSlider?.addEventListener('input', updateEstimate);
    updateEstimate();
  }

  function initRfqQuery() {
    const params = new URLSearchParams(window.location.search);
    const grade = params.get('grade');
    const volume = params.get('volume');
    const phone = params.get('phone');
    const port = params.get('port');
    const message = params.get('message');
    if (!grade && !volume && !phone && !port && !message) return;

    const form = qs('#rfq-form');
    if (!form) return;
    if (grade && qs('#rfq-grade')) qs('#rfq-grade').value = grade;
    if (volume && qs('#rfq-volume')) qs('#rfq-volume').value = volume;
    if (phone && qs('#rfq-phone')) qs('#rfq-phone').value = phone;
    if (port && qs('#rfq-port')) qs('#rfq-port').value = port;
    if (message && qs('#rfq-message')) qs('#rfq-message').value = message;
    const banner = qs('#rfq-autofill-banner');
    const label = qs('#rfq-autofill-label');
    if (banner) {
      if (label) label.textContent = grade ? localizeText(grade) : localizeText('Container load estimator');
      banner.classList.remove('hidden');
      banner.classList.add('flex');
    }
  }

  /* --------------------------------------------------------------------------
     2. Scroll Reveal Animation
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    if (typeof window.initCocofiberMotion === 'function') {
      window.initCocofiberMotion();
    }
  }

  /* --------------------------------------------------------------------------
     3. Product Catalog Filtering, Rendering & Detail Modal
     -------------------------------------------------------------------------- */
  function renderFilterButtons() {
    const container = qs('#catalog-filters');
    if (!container) return;

    container.innerHTML = localizeMarkup(DATA.categories
      .map((cat) => {
        const isActive = cat.id === state.activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-category="${escapeHtml(cat.id)}"
            class="filter-btn px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border ${isActive
            ? 'active border-espresso-900 bg-espresso-900 text-ivory-50'
            : 'border-ivory-200 bg-ivory-50 text-espresso-900 hover:border-gold-500'
          }"
          >
            ${escapeHtml(cat.label)}
          </button>
        `;
      })
      .join(''));

    qsa('.filter-btn', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-category');
        renderFilterButtons();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = qs('#product-grid');
    const countEl = qs('#catalog-count');
    if (!grid) return;

    const filtered =
      state.activeCategory === 'all'
        ? DATA.products
        : DATA.products.filter((p) => p.category === state.activeCategory);

    if (countEl) countEl.textContent = String(filtered.length);

    grid.innerHTML = localizeMarkup(filtered
      .map(
        (product) => `
      <article
        class="product-card bg-ivory-50 rounded-2xl border border-ivory-200 overflow-hidden flex flex-col justify-between cursor-pointer"
        data-product-id="${escapeHtml(product.id)}"
      >
        <div>
          <!-- Image Header -->
          <div class="relative h-52 overflow-hidden bg-espresso-900">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              width="800"
              height="600"
              loading="lazy"
              class="product-card-img w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-espresso-950/85 text-gold-400 text-[11px] font-semibold border border-gold-500/40 backdrop-blur-sm">
                ${escapeHtml(product.categoryLabel)}
              </span>
              <span class="px-2.5 py-1 rounded-md bg-gold-500 text-espresso-950 text-[11px] font-bold shadow">
                ${escapeHtml(product.badge)}
              </span>
            </div>
            <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-ivory-100">
              <span class="font-medium">Origin: ${escapeHtml(product.specs.origin.split('(')[0].trim())}</span>
              <span class="text-gold-400 font-semibold">HS ${escapeHtml(product.specs.hsCode)}</span>
            </div>
          </div>

          <!-- Content & Specs -->
          <div class="p-5 sm:p-6 space-y-4">
            <div>
              <h3 class="font-display text-xl font-bold text-espresso-950 leading-snug">
                ${escapeHtml(product.name)}
              </h3>
              <p class="text-xs sm:text-sm text-cocoa-700 mt-1.5 line-clamp-2 leading-relaxed">
                ${escapeHtml(product.summary)}
              </p>
              ${product.keyFeatures?.length ? `<div class="mt-2 flex flex-wrap gap-1.5">${product.keyFeatures.map((feature) => `<span class="border border-gold-500/30 bg-white px-2 py-1 text-[10px] text-espresso-900">${escapeHtml(feature)}</span>`).join('')}</div>` : ''}
            </div>

            <!-- Technical Spec Table -->
            <dl class="bg-white rounded-xl border border-ivory-200 p-3.5 space-y-2 text-xs">
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Grade / Type</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.gradeType)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Moisture Content</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.moistureContent)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Impurity / Dust</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.impurityDust)}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">Length / Bale Weight</dt>
                <dd class="font-semibold text-espresso-950 text-right">${escapeHtml(product.specs.fiberLength)} &bull; ${escapeHtml(product.specs.baleWeight.split('/')[0].trim())}</dd>
              </div>
              <div class="flex justify-between gap-3 border-b border-ivory-100 pb-1.5">
                <dt class="text-cocoa-700 shrink-0">MOQ</dt>
                <dd class="font-semibold text-gold-700 text-right">${escapeHtml(product.specs.moq)}</dd>
              </div>
              <div class="flex justify-between gap-3">
                <dt class="text-cocoa-700 shrink-0">Processing</dt>
                <dd class="font-medium text-espresso-950 text-right">${escapeHtml(product.specs.processing)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Card Actions -->
        <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            class="btn-view-detail px-3.5 py-2.5 rounded-xl border border-espresso-900/25 bg-white text-espresso-950 text-xs font-bold hover:border-gold-500 hover:bg-ivory-100 transition-colors"
            data-product-id="${escapeHtml(product.id)}"
          >
            Lihat Detail
          </button>
          <button
            type="button"
            class="btn-inquire-grade px-3.5 py-2.5 rounded-xl bg-espresso-900 text-gold-400 text-xs font-bold hover:bg-gold-500 hover:text-espresso-950 transition-colors"
            data-product-id="${escapeHtml(product.id)}"
          >
            Inquire This Grade
          </button>
        </div>
      </article>
    `
      )
      .join(''));

    qsa('.product-card', grid).forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-inquire-grade')) return;
        const pid = card.getAttribute('data-product-id');
        openProductModal(pid);
      });
    });

    qsa('.btn-inquire-grade', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-product-id');
        prefillRfqWithProduct(pid);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Product Specification Detail Modal
     -------------------------------------------------------------------------- */
  function openProductModal(productId) {
    const product = DATA.products.find((p) => p.id === productId);
    const modal = qs('#product-modal');
    const modalBody = qs('#modal-body');
    if (!product || !modal || !modalBody) return;

    modalBody.innerHTML = localizeMarkup(`
      <div class="grid md:grid-cols-12 gap-6 items-start">
        <div class="md:col-span-5 space-y-4">
          <div class="rounded-xl overflow-hidden border border-ivory-200 shadow-sm">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              width="800"
              height="600"
              class="w-full h-56 object-cover"
            />
          </div>
          <div class="rounded-xl bg-espresso-950 text-white p-4 space-y-2 text-xs">
            <span class="text-gold-400 font-bold uppercase tracking-wider block">Container Loadability</span>
            <div class="flex justify-between border-b border-white/10 pb-1.5">
              <span class="text-ivory-200/80">20ft Standard Container</span>
              <strong class="text-white">~${product.containerLoad['20ft'].mt} MT (${product.containerLoad['20ft'].bales} units)</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-ivory-200/80">40ft High Cube (HC)</span>
              <strong class="text-gold-400">~${product.containerLoad['40hc'].mt} MT (${product.containerLoad['40hc'].bales} units)</strong>
            </div>
          </div>
        </div>

        <div class="md:col-span-7 space-y-4">
          ${product.keyFeatures?.length || product.exportPackaging ? `
          <div class="rounded-xl border border-ivory-200 bg-ivory-50 p-4 text-xs">
            ${product.keyFeatures?.length ? `<div><h4 class="font-bold uppercase tracking-wider text-espresso-900">Key Features</h4><div class="mt-2 flex flex-wrap gap-1.5">${product.keyFeatures.map((feature) => `<span class="rounded-lg border border-ivory-200 bg-white px-2 py-1 leading-5 text-cocoa-700">${escapeHtml(feature)}</span>`).join('')}</div></div>` : ''}
            ${product.exportPackaging ? `<div class="mt-3 border-t border-ivory-200 pt-3"><h4 class="font-bold uppercase tracking-wider text-espresso-900">Export Packaging</h4><p class="mt-1 leading-5 text-cocoa-700">${escapeHtml(product.exportPackaging)}</p></div>` : ''}
          </div>
          ` : ''}

          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-ivory-100 text-gold-700 text-xs font-bold mb-2">
              ${escapeHtml(product.categoryLabel)} &bull; ${escapeHtml(product.badge)}
            </span>
            <h3 id="modal-product-title" class="font-display text-2xl font-bold text-espresso-950">
              ${escapeHtml(product.name)}
            </h3>
            <p class="text-sm text-cocoa-700 mt-2 leading-relaxed">
              ${escapeHtml(product.summary)}
            </p>
          </div>

          <div class="rounded-xl bg-ivory-50 border border-ivory-200 p-4 space-y-2 text-xs">
            <h4 class="font-bold uppercase tracking-wider text-espresso-900 mb-2">Technical Specification Sheet</h4>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Grade / Type</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.gradeType)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Moisture Content</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.moistureContent)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Impurity / Dust</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.impurityDust)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Fiber Length</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.fiberLength)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Bale / Unit Weight</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.baleWeight)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">MOQ</span>
              <span class="col-span-2 font-semibold text-gold-700">${escapeHtml(product.specs.moq)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 border-b border-ivory-200 pb-1.5">
              <span class="text-cocoa-700">Processing</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.processing)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <span class="text-cocoa-700">Origin &amp; HS Code</span>
              <span class="col-span-2 font-semibold text-espresso-950">${escapeHtml(product.specs.origin)} &bull; ${escapeHtml(product.specs.hsCode)}</span>
            </div>
          </div>

          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-espresso-900 mb-2">Primary Industrial Applications</h4>
            <div class="flex flex-wrap gap-2">
              ${product.applications
        .map(
          (app) =>
            `<span class="px-3 py-1 rounded-lg bg-white border border-ivory-200 text-xs font-medium text-cocoa-700">${escapeHtml(app)}</span>`
        )
        .join('')}
            </div>
          </div>

          <div class="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              id="modal-inquire-btn"
              class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-espresso-950 font-bold text-sm hover:from-gold-400 hover:to-gold-500 shadow-md transition-colors"
            >
              <span>Inquire This Grade (Quick RFQ)</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `);

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    qs('#modal-inquire-btn')?.addEventListener('click', () => {
      closeModal('#product-modal');
      prefillRfqWithProduct(product.id);
    });
  }

  function closeModal(selector) {
    const modal = qs(selector);
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initModals() {
    qs('#modal-close-btn')?.addEventListener('click', () => closeModal('#product-modal'));
    qs('#product-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'product-modal') closeModal('#product-modal');
    });

    qs('#lightbox-close-btn')?.addEventListener('click', () => closeModal('#gallery-modal'));
    qs('#gallery-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'gallery-modal') closeModal('#gallery-modal');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('#product-modal');
        closeModal('#gallery-modal');
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Prefill RFQ Form Helper (from Catalog, Modal, or Calculator)
     -------------------------------------------------------------------------- */
  function populateRfqGradeDropdown() {
    const select = qs('#rfq-grade');
    if (!select) return;
    const options = DATA.products
      .map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.shortName)} (${escapeHtml(p.categoryLabel)})</option>`)
      .concat(
        DATA.company.commodities
          .filter((name) => !/cocofiber/i.test(name))
          .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
      )
      .join('');
    select.insertAdjacentHTML('beforeend', localizeMarkup(options));
  }

  function defaultProductVolume(product) {
    const bales = product.containerLoad['40hc'].bales;
    const mt = product.containerLoad['40hc'].mt;
    return currentLocale === 'id' ? `1 x 40ft HC (~${mt} MT / ${bales} bal)` : `1 x 40ft HC (~${mt} MT / ${bales} units)`;
  }

  function prefillRfqWithProduct(productId, customVolumeText = '', customNoteText = '') {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;
    if (!qs('#rfq-form')) {
      const params = new URLSearchParams({
        grade: product.name,
        volume: customVolumeText || defaultProductVolume(product),
        message: customNoteText
      });
      const targetUrl = `contact.html?${params.toString()}#rfq-form`;
      window.cocofiberNavigate(targetUrl);
      return;
    }

    const gradeSelect = qs('#rfq-grade');
    const volumeInput = qs('#rfq-volume');
    const msgInput = qs('#rfq-message');
    const banner = qs('#rfq-autofill-banner');
    const bannerLabel = qs('#rfq-autofill-label');
    if (gradeSelect) {
      gradeSelect.value = product.name;
      gradeSelect.classList.remove('rfq-autofill-flash');
      void gradeSelect.offsetWidth;
      gradeSelect.classList.add('rfq-autofill-flash');
    }

    if (volumeInput) {
      volumeInput.value =
        customVolumeText ||
        defaultProductVolume(product);
      volumeInput.classList.remove('rfq-autofill-flash');
      void volumeInput.offsetWidth;
      volumeInput.classList.add('rfq-autofill-flash');
    }

    if (msgInput && customNoteText) {
      msgInput.value = customNoteText;
    }

    if (banner && bannerLabel) {
      bannerLabel.textContent = localizeText(product.name);
      banner.classList.remove('hidden');
      banner.classList.add('flex');
    }

    qs('#contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  /* --------------------------------------------------------------------------
     6. Interactive Container & Volume Estimator Calculator
     -------------------------------------------------------------------------- */
  function initCalculator() {
    const gradeSelect = qs('#calc-grade');
    const modeButtons = qsa('.calc-mode-btn');
    const panelContainer = qs('#calc-panel-container');
    const panelWeight = qs('#calc-panel-weight');
    const qtySlider = qs('#calc-container-qty');
    const qtyLabel = qs('#calc-container-qty-label');
    const unitSelect = qs('#calc-input-unit');
    const valInput = qs('#calc-input-value');
    const containerRadios = qsa('input[name="container-type"]');
    const transferBtn = qs('#calc-to-rfq-btn');

    if (!gradeSelect) return;

    gradeSelect.innerHTML = localizeMarkup(DATA.products
      .map(
        (p) =>
          `<option value="${escapeHtml(p.id)}" ${p.id === state.selectedGradeId ? 'selected' : ''}>
            ${escapeHtml(p.shortName)} — ${escapeHtml(p.specs.baleWeight.split('/')[0].trim())} / unit
          </option>`
      )
      .join(''));

    let lastEstimateSummary = '';
    let lastEstimateVolume = '';

    function recalculate() {
      const product = DATA.products.find((p) => p.id === gradeSelect.value) || DATA.products[0];
      state.selectedGradeId = product.id;

      const resGrade = qs('#calc-res-grade');
      const resBadge = qs('#calc-res-badge');
      const resMt = qs('#calc-res-mt');
      const resKg = qs('#calc-res-kg');
      const resBales = qs('#calc-res-bales');
      const resBaleWeight = qs('#calc-res-bale-weight');
      const resContainers = qs('#calc-res-containers');
      const resUtil = qs('#calc-res-utilization');
      const resLeadtime = qs('#calc-res-leadtime');

      resGrade.textContent = localizeText(product.shortName);
      resBaleWeight.textContent = `\u00b1${product.baleAvgKg} kg / ${product.category === 'curled' ? (currentLocale === 'id' ? 'gulungan' : 'coil') : (currentLocale === 'id' ? 'bal' : 'bale')}`;

      let totalMt = 0;
      let totalBales = 0;
      let containerText = '';
      let badgeText = '';
      let utilizationText = '';
      let leadTimeText = '';

      if (state.calcMode === 'container') {
        const cType = qs('input[name="container-type"]:checked')?.value || '40hc';
        const qty = Number(qtySlider.value) || 1;
        qtyLabel.textContent = currentLocale === 'id' ? `${qty} kontainer` : `${qty} containers`;

        const specLoad = product.containerLoad[cType];
        totalMt = specLoad.mt * qty;
        totalBales = specLoad.bales * qty;
        badgeText = cType === '40hc' ? '40ft HC' : '20ft Std';
        containerText = `${qty} x ${cType === '40hc' ? '40ft High Cube' : (currentLocale === 'id' ? 'kontainer standar 20ft' : '20ft Standard')}`;
        utilizationText = cType === '40hc' ? (currentLocale === 'id' ? '95% \u2013 98% kapasitas muat' : '95% \u2013 98% max load') : (currentLocale === 'id' ? '90% \u2013 94% kapasitas muat' : '90% \u2013 94% max load');
        leadTimeText = qty <= 2 ? (currentLocale === 'id' ? '10 \u2013 15 hari kerja' : '10 \u2013 15 business days') : qty <= 5 ? (currentLocale === 'id' ? '18 \u2013 24 hari kerja' : '18 \u2013 24 business days') : (currentLocale === 'id' ? '25 \u2013 35 hari kerja' : '25 \u2013 35 business days');
      } else {
        const unit = unitSelect.value;
        const rawVal = Math.max(0.5, Number(valInput.value) || 1);

        if (unit === 'mt') {
          totalMt = rawVal;
          totalBales = Math.ceil((totalMt * 1000) / product.baleAvgKg);
        } else {
          totalBales = Math.round(rawVal);
          totalMt = (totalBales * product.baleAvgKg) / 1000;
        }

        const cap20 = product.containerLoad['20ft'].mt;
        const cap40 = product.containerLoad['40hc'].mt;

        if (totalMt <= cap20) {
          const pct = Math.min(100, Math.round((totalMt / cap20) * 100));
          badgeText = currentLocale === 'id' ? '20ft cocok' : '20ft fit';
          containerText = currentLocale === 'id' ? '1 x kontainer standar 20ft' : '1 x 20ft Standard';
          utilizationText = currentLocale === 'id' ? `${pct}% kapasitas 20ft` : `${pct}% of 20ft capacity`;
          leadTimeText = currentLocale === 'id' ? '10 – 14 hari kerja' : '10 – 14 business days';
        } else {
          const count40 = Math.ceil(totalMt / cap40);
          const pct = Math.min(100, Math.round((totalMt / (count40 * cap40)) * 100));
          badgeText = `${count40}x 40ft HC`;
          containerText = `${count40} x 40ft High Cube`;
          utilizationText = currentLocale === 'id' ? `${pct}% kapasitas ${count40}x 40ft HC` : `${pct}% of ${count40}x 40ft HC capacity`;
          leadTimeText = count40 <= 2 ? (currentLocale === 'id' ? '12 \u2013 18 hari kerja' : '12 \u2013 18 business days') : (currentLocale === 'id' ? '20 \u2013 30 hari kerja' : '20 \u2013 30 business days');
        }
      }

      const unitLabel = product.category === 'curled' ? (currentLocale === 'id' ? 'gulungan' : 'coils') : (currentLocale === 'id' ? 'bal' : 'bales');
      resBadge.textContent = badgeText;
      resMt.textContent = `${formatNumber(totalMt, 1)} MT`;
      resKg.textContent = `${formatInt(totalMt * 1000)} ${currentLocale === 'id' ? 'kg bersih' : 'kg net'}`;
      resBales.textContent = `${formatInt(totalBales)} ${unitLabel}`;
      resContainers.textContent = containerText;
      resUtil.textContent = utilizationText;
      resLeadtime.textContent = leadTimeText;

      lastEstimateVolume = `${containerText} (\u00b1${formatNumber(totalMt, 1)} MT / ${formatInt(totalBales)} ${unitLabel})`;
      lastEstimateSummary = currentLocale === 'id' ? `Estimasi kebutuhan: ${product.name}, volume ${lastEstimateVolume}, utilisasi ${utilizationText}. Mohon penawaran FOB/CIF dan jadwal kapal terdekat.` : `Calculator estimate: ${product.name}, volume ${lastEstimateVolume}, utilization ${utilizationText}. Please provide your best FOB/CIF quotation and nearest shipping schedule.`;
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.calcMode = btn.getAttribute('data-calc-mode');
        modeButtons.forEach((b) => {
          const isSelected = b.getAttribute('data-calc-mode') === state.calcMode;
          b.classList.toggle('bg-gold-500', isSelected);
          b.classList.toggle('text-espresso-950', isSelected);
          b.classList.toggle('border-gold-500', isSelected);
          b.classList.toggle('bg-espresso-950/70', !isSelected);
          b.classList.toggle('text-ivory-100', !isSelected);
          b.classList.toggle('border-gold-500/30', !isSelected);
        });
        panelContainer.classList.toggle('hidden', state.calcMode !== 'container');
        panelWeight.classList.toggle('hidden', state.calcMode !== 'weight');
        recalculate();
      });
    });

    gradeSelect.addEventListener('change', recalculate);
    qtySlider.addEventListener('input', recalculate);
    unitSelect.addEventListener('change', recalculate);
    valInput.addEventListener('input', recalculate);
    containerRadios.forEach((r) => r.addEventListener('change', recalculate));

    transferBtn?.addEventListener('click', () => {
      prefillRfqWithProduct(state.selectedGradeId, lastEstimateVolume, lastEstimateSummary);
    });

    recalculate();
  }

  /* --------------------------------------------------------------------------
     7. Gallery Grid & Lightbox
     -------------------------------------------------------------------------- */
  function initGallery() {
    const grid = qs('#gallery-grid');
    if (!grid) return;

    grid.innerHTML = localizeMarkup(DATA.gallery
      .map(
        (item) => `
      <figure
        class="gallery-card group relative rounded-2xl overflow-hidden bg-espresso-950 border border-ivory-200 shadow-sm hover:shadow-xl cursor-pointer transition-shadow"
        data-gallery-id="${escapeHtml(item.id)}"
      >
        <div class="h-64 overflow-hidden">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            width="800"
            height="600"
            loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div class="p-5 bg-white">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-600">
            ${escapeHtml(item.category)}
          </span>
          <h3 class="font-display text-lg font-bold text-espresso-950 mt-1 group-hover:text-cocoa-700 transition-colors">
            ${escapeHtml(item.title)}
          </h3>
          <p class="text-xs text-cocoa-700 mt-1.5 leading-relaxed">
            ${escapeHtml(item.caption)}
          </p>
        </div>
      </figure>
    `
      )
      .join(''));

    qsa('.gallery-card', grid).forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-gallery-id');
        const item = DATA.gallery.find((g) => g.id === id);
        if (!item) return;

        qs('#lightbox-img').src = item.image;
        qs('#lightbox-img').alt = item.title;
        qs('#lightbox-category').textContent = item.category;
        qs('#lightbox-title').textContent = item.title;
        qs('#lightbox-caption').textContent = item.caption;
        qs('#gallery-modal').classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. FAQ Interactive Accordion
     -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    const container = qs('#faq-accordion');
    if (!container) return;

    container.innerHTML = localizeMarkup(DATA.faqs
      .map(
        (faq, idx) => `
      <div
        class="faq-item rounded-2xl border border-ivory-200 bg-ivory-50/70"
        data-open="${idx === 0 ? 'true' : 'false'}"
      >
        <button
          type="button"
          class="faq-trigger w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
        >
          <span class="font-display text-base sm:text-lg font-bold text-espresso-950">
            ${escapeHtml(currentLocale === 'id' ? faq.question : faq.questionEn || faq.question)}
          </span>
          <span class="faq-chevron w-8 h-8 rounded-full bg-white border border-ivory-200 text-espresso-900 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
        <div class="faq-content">
          <div class="faq-inner">
            <div class="px-6 pb-5 pt-0 text-sm text-cocoa-700 leading-relaxed border-t border-ivory-200/70 mt-1 pt-4">
              ${escapeHtml(currentLocale === 'id' ? faq.answer : faq.answerEn || faq.answer)}
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join(''));

    qsa('.faq-trigger', container).forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.getAttribute('data-open') === 'true';
        const nextState = !isOpen;
        item.setAttribute('data-open', String(nextState));
        trigger.setAttribute('aria-expanded', String(nextState));
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. RFQ Form Validation & Submission Feedback
     -------------------------------------------------------------------------- */
  function initRfqForm() {
    const form = qs('#rfq-form');
    const statusBox = qs('#rfq-status');
    const clearAutofillBtn = qs('#rfq-clear-autofill');
    const autofillBanner = qs('#rfq-autofill-banner');
    if (!form) return;

    const fieldGrid = qs('#rfq-grade')?.parentElement?.parentElement;
    const incotermsField = qs('#rfq-incoterms')?.parentElement;
    if (fieldGrid && incotermsField && !qs('#rfq-phone')) {
      const phoneField = document.createElement('div');
      phoneField.innerHTML = localizeMarkup('<label for="rfq-phone" class="mb-2 block text-xs font-bold text-espresso-900">Phone / WhatsApp Number</label><input id="rfq-phone" name="phone" type="tel" autocomplete="tel" placeholder="+1 234 567 890" class="form-control w-full border border-[#D8CCBF] bg-ivory-50 px-4 py-3 text-sm" />');
      const portField = document.createElement('div');
      portField.innerHTML = localizeMarkup('<label for="rfq-port" class="mb-2 block text-xs font-bold text-espresso-900">Target Port of Discharge *</label><input id="rfq-port" name="port" type="text" required placeholder="e.g., Qingdao Port / Busan Port / Nhava Sheva" class="form-control w-full border border-[#D8CCBF] bg-ivory-50 px-4 py-3 text-sm" /><p class="rfq-error mt-1 hidden text-xs text-red-700" data-error-for="rfq-port"></p>');
      fieldGrid.insertBefore(phoneField, incotermsField);
      fieldGrid.insertBefore(portField, incotermsField);
    }

    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.id = 'rfq-website';
    honeypot.className = 'honeypot';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    honeypot.setAttribute('aria-hidden', 'true');
    form.append(honeypot);

    clearAutofillBtn?.addEventListener('click', () => {
      qs('#rfq-grade').value = '';
      qs('#rfq-volume').value = '';
      autofillBanner.classList.add('hidden');
      autofillBanner.classList.remove('flex');
    });

    function setFieldError(fieldId, message) {
      const input = qs(`#${fieldId}`);
      const errorEl = qs(`[data-error-for="${fieldId}"]`);
      if (!input || !errorEl) return;

      if (message) {
        input.classList.add('border-red-500');
        errorEl.textContent = localizeText(message);
        errorEl.classList.remove('hidden');
      } else {
        input.classList.remove('border-red-500');
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }

    ['rfq-name', 'rfq-company', 'rfq-country', 'rfq-email', 'rfq-grade', 'rfq-volume', 'rfq-port', 'rfq-phone'].forEach((id) => {
      qs(`#${id}`)?.addEventListener('input', () => setFieldError(id, ''));
      qs(`#${id}`)?.addEventListener('change', () => setFieldError(id, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (honeypot.value.trim()) return;

      const name = qs('#rfq-name').value.trim();
      const company = qs('#rfq-company').value.trim();
      const country = qs('#rfq-country').value.trim();
      const email = qs('#rfq-email').value.trim();
      const phone = qs('#rfq-phone')?.value.trim() || '';
      const port = qs('#rfq-port')?.value.trim() || '';
      const grade = qs('#rfq-grade').value.trim();
      const volume = qs('#rfq-volume').value.trim();
      const incoterms = qs('#rfq-incoterms').value.trim();
      const message = qs('#rfq-message').value.trim();

      let valid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name) {
        setFieldError('rfq-name', 'Mohon isi nama lengkap Anda.');
        valid = false;
      }
      if (!company) {
        setFieldError('rfq-company', 'Mohon isi nama perusahaan.');
        valid = false;
      }
      if (!country) {
        setFieldError('rfq-country', 'Mohon isi negara atau pelabuhan tujuan.');
        valid = false;
      }
      if (!port) {
        setFieldError('rfq-port', 'Mohon isi pelabuhan tujuan.');
        valid = false;
      }
      if (!email || !emailPattern.test(email)) {
        setFieldError('rfq-email', 'Mohon masukkan alamat email bisnis yang valid.');
        valid = false;
      }
      if (!grade) {
        setFieldError('rfq-grade', 'Silakan pilih grade cocofiber yang diminati.');
        valid = false;
      }
      if (!volume) {
        setFieldError('rfq-volume', 'Mohon cantumkan estimasi volume / jumlah kontainer.');
        valid = false;
      }

      if (!valid) {
        statusBox.className = 'rounded-xl p-4 text-sm bg-red-50 border border-red-200 text-red-800';
        statusBox.innerHTML = localizeMarkup('<strong>Periksa kembali formulir:</strong> Beberapa kolom wajib belum diisi dengan benar.');
        statusBox.classList.remove('hidden');
        return;
      }

      const refCode = `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const summaryText = [
        currentLocale === 'id' ? `Referensi: ${refCode}` : `Reference: ${refCode}`,
        currentLocale === 'id' ? `Pembeli: ${name} (${company})` : `Buyer: ${name} (${company})`,
        currentLocale === 'id' ? `Tujuan: ${country}` : `Destination: ${country}`,
        currentLocale === 'id' ? `Pelabuhan tujuan: ${port}` : `Port of discharge: ${port}`,
        `Email: ${email}`,
        phone ? `Phone / WhatsApp: ${phone}` : '',
        currentLocale === 'id' ? `Produk/Grade: ${grade}` : `Product/Grade: ${grade}`,
        currentLocale === 'id' ? `Estimasi kuantitas: ${volume}` : `Estimated quantity: ${volume}`,
        `Incoterms: ${incoterms}`,
        message ? `${currentLocale === 'id' ? 'Catatan' : 'Notes'}: ${message}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      const messageBody = [
        whatsappMessageTemplate(),
        '',
        summaryText
      ].join('\n');

      if (DATA.company.rfqEndpoint) {
        statusBox.className = 'mt-5 border border-gold-500/40 bg-ivory-50 p-4 text-sm text-espresso-950';
        statusBox.textContent = currentLocale === 'id' ? 'Mengirim permintaan Anda\u2026' : 'Sending your inquiry\u2026';
        statusBox.classList.remove('hidden');
        fetch(DATA.company.rfqEndpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        })
          .then((response) => {
            if (!response.ok) throw new Error('RFQ endpoint rejected the request');
            statusBox.textContent = currentLocale === 'id'
              ? 'Permintaan terkirim. Terima kasih telah menghubungi PT MULTI AGRO SULAWESI.'
              : 'Inquiry sent. Thank you for contacting PT MULTI AGRO SULAWESI.';
            form.reset();
            autofillBanner?.classList.add('hidden');
            autofillBanner?.classList.remove('flex');
          })
          .catch(() => {
            statusBox.innerHTML = localizeMarkup(`Email delivery was unavailable. <a class="font-semibold underline" target="_blank" rel="noopener noreferrer" href="${escapeHtml(whatsappUrl(messageBody))}">Continue your inquiry via WhatsApp</a>.`);
          });
        return;
      }

      statusBox.className = 'mt-5 border border-leaf-green/30 bg-white p-4 text-sm text-espresso-950';
      statusBox.innerHTML = localizeMarkup(`
        <p class="font-semibold">Your inquiry is ready. Continue via WhatsApp to send it to the export team.</p>
        <p class="mt-2 text-xs text-[#5A4A3F]">Reference ${escapeHtml(refCode)} · ${escapeHtml(grade)} · ${escapeHtml(volume)} · ${escapeHtml(country)}</p>
        <div class="mt-4 flex flex-wrap gap-3">
          <a class="inline-flex items-center gap-2 bg-leaf-green px-4 py-2.5 text-xs font-semibold text-white" target="_blank" rel="noopener noreferrer" href="${escapeHtml(whatsappUrl(messageBody))}">Send inquiry via WhatsApp ↗</a>
          <button type="button" id="copy-rfq-summary-btn" class="border border-espresso-900 px-4 py-2.5 text-xs font-semibold text-espresso-950">Copy inquiry summary</button>
          <span id="copy-rfq-feedback" class="self-center text-xs text-leaf-green hidden">Copied</span>
        </div>
      `);
      statusBox.classList.remove('hidden');

      qs('#copy-rfq-summary-btn')?.addEventListener('click', () => {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(messageBody).then(() => {
            qs('#copy-rfq-feedback')?.classList.remove('hidden');
          });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Initialize Application
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = qs('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initScrollReveal();
    renderFilterButtons();
    renderProducts();
    populateRfqGradeDropdown();
    initModals();
    initCalculator();
    initProductGallery();
    initLoadEstimator();
    initGallery();
    initFaqAccordion();
    initRfqForm();
    initRfqQuery();
    initContactMap();
    initWhatsAppLinks();
  });
})();

/* =========================================
   Cocofiber Coordinated UI Motion System
   (Smooth Scroll, Cursor Motion, Bidirectional Reveal & Pressable Buttons)
   ========================================= */
(() => {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  const headerEl = document.getElementById('site-header');

  /* ------------------------------------------------------------------------
     1. Continuous Smooth Scroll (rAF Lerp, Non-locking, Passive Scroll Sync)
     ------------------------------------------------------------------------ */
  let currentScrollY = window.scrollY || window.pageYOffset || 0;
  let targetScrollY = currentScrollY;
  let scrollRafId = null;
  let lastFrameTime = 0;
  let lastObservedScrollY = currentScrollY;
  let scrollDirection = 'down';
  let scrollUiTicking = false;

  const stopSmoothScroll = (syncToNative = true) => {
    if (scrollRafId !== null) {
      window.cancelAnimationFrame(scrollRafId);
      scrollRafId = null;
    }
    document.documentElement.classList.remove('cf-scrolling-raf');
    if (syncToNative) {
      const y = window.scrollY || window.pageYOffset || 0;
      currentScrollY = y;
      targetScrollY = y;
    }
  };

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (Math.abs(scrollY - lastObservedScrollY) > 1) {
      scrollDirection = scrollY > lastObservedScrollY ? 'down' : 'up';
      lastObservedScrollY = scrollY;
    }

    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (scrollRafId === null) {
      currentScrollY = scrollY;
      targetScrollY = scrollY;
    }
  };

  const stepSmoothScroll = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    const factor = 1 - Math.exp(-13.5 * dt);
    currentScrollY += (targetScrollY - currentScrollY) * factor;

    if (Math.abs(targetScrollY - currentScrollY) < 0.5) {
      window.scrollTo(0, Math.round(targetScrollY));
      stopSmoothScroll(true);
      updateScrollUI();
      return;
    }

    window.scrollTo(0, currentScrollY);
    scrollRafId = window.requestAnimationFrame(stepSmoothScroll);
  };

  const isScrollableContainer = (target, deltaY) => {
    const openModal = document.querySelector('.modal-overlay.open');
    if (openModal) return true;

    let el = target instanceof Element ? target : null;
    while (el && el !== document.body && el !== document.documentElement) {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') && el.scrollHeight > el.clientHeight + 1) {
        if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (deltaY < 0 && el.scrollTop > 1) return true;
      }
      el = el.parentElement;
    }
    return false;
  };

  window.addEventListener(
    'wheel',
    (event) => {
      if (reducedMotionQuery.matches || event.ctrlKey || event.defaultPrevented) return;
      if (isScrollableContainer(event.target, event.deltaY)) return;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= window.innerHeight * 0.85;
      if (Math.abs(delta) < 0.01) return;

      event.preventDefault();

      if (scrollRafId === null) {
        const y = window.scrollY || window.pageYOffset || 0;
        currentScrollY = y;
        targetScrollY = y;
      }

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollY = Math.min(maxScroll, Math.max(0, targetScrollY + delta));

      if (scrollRafId === null) {
        document.documentElement.classList.add('cf-scrolling-raf');
        lastFrameTime = performance.now();
        scrollRafId = window.requestAnimationFrame(stepSmoothScroll);
      }
    },
    { passive: false }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollUiTicking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          scrollUiTicking = false;
        });
        scrollUiTicking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('touchstart', () => stopSmoothScroll(true), { passive: true });
  window.addEventListener(
    'pointerdown',
    (event) => {
      if (event.target === document.documentElement) {
        stopSmoothScroll(true);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (event) => {
    const tag = event.target instanceof Element ? event.target.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
      stopSmoothScroll(true);
    }
  });

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const rawHref = (link.getAttribute('href') || '').trim();
    if (rawHref.startsWith('#')) {
      stopSmoothScroll(true);
    }
  });

  window.addEventListener('resize', () => stopSmoothScroll(true), { passive: true });

  /* ------------------------------------------------------------------------
     2. Bidirectional Scroll Reveal (Arah Scroll Dinamis, Bebas Kedip)
     ------------------------------------------------------------------------ */
  const applyRevealState = (el, visible, offscreenDir = null) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0);
    if (visible) {
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      el.classList.add('is-visible', 'revealed');
      el.classList.remove('cf-reveal-pending');
    } else {
      el.style.setProperty('--reveal-delay', '0ms');
      if (offscreenDir) {
        el.setAttribute('data-reveal-dir', offscreenDir);
      }
      el.classList.remove('is-visible', 'revealed');
      el.classList.add('cf-reveal-pending');
    }
  };

  let revealObserver = null;

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (reducedMotionQuery.matches) {
            applyRevealState(el, true);
            return;
          }

          if (entry.isIntersecting) {
            applyRevealState(el, true);
            return;
          }

          const rect = entry.boundingClientRect;
          if (rect.width === 0 && rect.height === 0) return;

          if (rect.top >= window.innerHeight + 48) {
            applyRevealState(el, false, 'down');
          } else if (rect.bottom <= -48) {
            applyRevealState(el, false, 'up');
          }
        });
      },
      {
        threshold: [0, 0.06],
        rootMargin: '-12px 0px -12px 0px'
      }
    );
  }

  const observeRevealElements = (root = document) => {
    const scope = root instanceof Element || root instanceof Document ? root : document;
    const targets = scope.querySelectorAll('.reveal-on-scroll, .cf-reveal');

    targets.forEach((el) => {
      if (reducedMotionQuery.matches || !revealObserver) {
        applyRevealState(el, true);
        return;
      }

      if (!el.dataset.cfObserved) {
        el.dataset.cfObserved = '1';
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 || rect.height > 0) {
          if (rect.top < window.innerHeight - 12 && rect.bottom > 12) {
            applyRevealState(el, true);
          } else {
            const direction = rect.bottom <= -48 ? 'up' : scrollDirection === 'up' ? 'up' : 'down';
            applyRevealState(el, false, direction);
          }
        }
        revealObserver.observe(el);
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. Auto-Enhancement untuk Konten Statis & Dinamis (data.js / main.js)
     ------------------------------------------------------------------------ */
  const enhanceMotionTargets = (root = document) => {
    const scope = root instanceof Element || root instanceof Document ? root : document;

    scope.querySelectorAll('#product-grid .product-card').forEach((card, idx) => {
      if (!card.classList.contains('cf-reveal') && !card.classList.contains('reveal-on-scroll')) {
        card.classList.add('cf-reveal');
        card.setAttribute('data-reveal-delay', String((idx % 3) * 55));
      }
      card.classList.add('cf-cursor-card');
    });

    scope.querySelectorAll('#faq-accordion .faq-item').forEach((item, idx) => {
      if (!item.classList.contains('cf-reveal') && !item.classList.contains('reveal-on-scroll')) {
        item.classList.add('cf-reveal');
        item.setAttribute('data-reveal-delay', String(Math.min(idx, 4) * 40));
      }
      item.classList.add('cf-cursor-card');
    });

    scope
      .querySelectorAll('main article:not(.timeline-step), main aside, #load-estimator, .partner-mark')
      .forEach((el) => el.classList.add('cf-cursor-card'));

    scope
      .querySelectorAll('main figure.overflow-hidden, .product-card .relative.h-52.overflow-hidden')
      .forEach((el) => el.classList.add('cf-cursor-media'));

    const productMainImg = scope.querySelector('#product-main-image');
    if (productMainImg?.parentElement?.classList.contains('overflow-hidden')) {
      productMainImg.parentElement.classList.add('cf-cursor-media');
    }

    scope.querySelectorAll('main img[src*="processing-cocofiber"]').forEach((img) => {
      if (img.parentElement?.classList.contains('overflow-hidden')) {
        img.parentElement.classList.add('cf-cursor-media');
      }
    });

    scope.querySelectorAll('button:not(:disabled), a.whatsapp-float, main a.bg-gold-500, main a.bg-espresso-950, header a.bg-gold-500, main a[class*="border-white/"]').forEach((btn) => {
      if (btn.classList.contains('honeypot')) return;
      btn.classList.add('cf-pressable');
      const isMinorInline = btn.classList.contains('product-thumbnail') || Boolean(btn.closest('.language-switcher'));
      if (!isMinorInline) {
        btn.classList.add('cf-ripple-host');
      }
    });
  };

  /* ------------------------------------------------------------------------
     4. Cursor Motion (Delegated rAF, Khusus Pointer Halus)
     ------------------------------------------------------------------------ */
  let activeCursorCard = null;
  let activeCursorMedia = null;
  let pendingPointer = null;
  let cursorRafId = null;

  const resetCardVars = (card) => {
    if (!card) return;
    card.classList.remove('is-cursor-active');
    card.style.removeProperty('--cf-rx');
    card.style.removeProperty('--cf-ry');
    card.style.removeProperty('--cf-mx');
    card.style.removeProperty('--cf-my');
  };

  const resetMediaVars = (media) => {
    if (!media) return;
    media.classList.remove('is-cursor-active');
    media.style.removeProperty('--cf-px');
    media.style.removeProperty('--cf-py');
  };

  const clearAllCursorStates = () => {
    if (cursorRafId !== null) {
      window.cancelAnimationFrame(cursorRafId);
      cursorRafId = null;
    }
    pendingPointer = null;
    resetCardVars(activeCursorCard);
    resetMediaVars(activeCursorMedia);
    activeCursorCard = null;
    activeCursorMedia = null;
  };

  const flushCursorMotion = () => {
    cursorRafId = null;
    if (!pendingPointer || !finePointerQuery.matches || reducedMotionQuery.matches) return;

    const { clientX, clientY, target } = pendingPointer;
    const nextCard = target instanceof Element ? target.closest('.cf-cursor-card') : null;
    const nextMedia = target instanceof Element ? target.closest('.cf-cursor-media') : null;

    if (activeCursorCard && activeCursorCard !== nextCard) {
      resetCardVars(activeCursorCard);
    }
    if (activeCursorMedia && activeCursorMedia !== nextMedia) {
      resetMediaVars(activeCursorMedia);
    }

    activeCursorCard = nextCard;
    activeCursorMedia = nextMedia;

    if (activeCursorCard) {
      const rect = activeCursorCard.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const relX = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const relY = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        const rx = (0.5 - relY) * 3.0;
        const ry = (relX - 0.5) * 3.4;

        activeCursorCard.classList.add('is-cursor-active');
        activeCursorCard.style.setProperty('--cf-mx', `${(relX * 100).toFixed(1)}%`);
        activeCursorCard.style.setProperty('--cf-my', `${(relY * 100).toFixed(1)}%`);
        activeCursorCard.style.setProperty('--cf-rx', `${rx.toFixed(2)}deg`);
        activeCursorCard.style.setProperty('--cf-ry', `${ry.toFixed(2)}deg`);
      }
    }

    if (activeCursorMedia) {
      const rect = activeCursorMedia.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const relX = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const relY = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        const px = (0.5 - relX) * 8;
        const py = (0.5 - relY) * 8;

        activeCursorMedia.classList.add('is-cursor-active');
        activeCursorMedia.style.setProperty('--cf-px', `${px.toFixed(2)}px`);
        activeCursorMedia.style.setProperty('--cf-py', `${py.toFixed(2)}px`);
      }
    }
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      if (!finePointerQuery.matches || reducedMotionQuery.matches) return;

      pendingPointer = {
        clientX: event.clientX,
        clientY: event.clientY,
        target: event.target
      };

      if (cursorRafId === null) {
        cursorRafId = window.requestAnimationFrame(flushCursorMotion);
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (event) => {
      const related = event.relatedTarget;
      if (activeCursorCard && (!related || !activeCursorCard.contains(related))) {
        resetCardVars(activeCursorCard);
        activeCursorCard = null;
      }
      if (activeCursorMedia && (!related || !activeCursorMedia.contains(related))) {
        resetMediaVars(activeCursorMedia);
        activeCursorMedia = null;
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     5. Pressable Buttons & Ripple Feedback (Non-blocking)
     ------------------------------------------------------------------------ */
  let activePressedEl = null;

  const spawnRipple = (host, clientX, clientY) => {
    if (!host || reducedMotionQuery.matches || !host.classList.contains('cf-ripple-host')) return;

    const rect = host.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const size = Math.max(rect.width, rect.height) * 1.9;
    const x = typeof clientX === 'number' ? clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = typeof clientY === 'number' ? clientY - rect.top - size / 2 : rect.height / 2 - size / 2;

    const wave = document.createElement('span');
    wave.className = 'cf-ripple-wave';
    wave.setAttribute('aria-hidden', 'true');
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;

    host.appendChild(wave);

    const cleanup = () => {
      wave.remove();
    };
    wave.addEventListener('animationend', cleanup, { once: true });
    window.setTimeout(cleanup, 650);
  };

  const releasePressedEl = () => {
    if (activePressedEl) {
      activePressedEl.classList.remove('is-pressed');
      activePressedEl = null;
    }
  };

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0) return;
      const btn = event.target instanceof Element ? event.target.closest('.cf-pressable') : null;
      if (!btn || btn.disabled) return;

      releasePressedEl();
      activePressedEl = btn;
      btn.classList.add('is-pressed');
      spawnRipple(btn, event.clientX, event.clientY);
    },
    { passive: true }
  );

  document.addEventListener('pointerup', releasePressedEl, { passive: true });
  document.addEventListener('pointercancel', releasePressedEl, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const btn = event.target instanceof Element ? event.target.closest('.cf-pressable') : null;
    if (!btn || btn.disabled) return;
    spawnRipple(btn);
  });

  window.addEventListener('blur', () => {
    releasePressedEl();
    clearAllCursorStates();
  });

  /* ------------------------------------------------------------------------
     5b. Header Navigation Sliding Gold Indicator
     ------------------------------------------------------------------------ */
  let navEl = null;
  let navIndicator = null;
  let hoveredNavLink = null;

  const positionNavIndicator = (targetLink) => {
    if (!navEl || !navIndicator) return;
    if (reducedMotionQuery.matches || navEl.offsetWidth === 0) {
      navIndicator.classList.remove('is-visible');
      return;
    }

    const activeOrTarget = targetLink || navEl.querySelector('.nav-link.active');
    if (!activeOrTarget) {
      navIndicator.classList.remove('is-visible');
      return;
    }

    const padX = 10;
    const width = Math.max(12, activeOrTarget.offsetWidth - padX * 2);
    const left = activeOrTarget.offsetLeft + padX;

    navIndicator.style.setProperty('--nav-ind-x', `${left}px`);
    navIndicator.style.setProperty('--nav-ind-w', `${width}px`);
    navIndicator.classList.add('is-visible');
  };

  const initHeaderNavIndicator = () => {
    navEl = document.querySelector('#site-header nav[aria-label]') || document.querySelector('#site-header nav');
    if (!navEl) return;

    if (!navEl.dataset.cfNavInit) {
      navEl.dataset.cfNavInit = '1';
      navEl.classList.add('has-nav-indicator');

      navIndicator = document.createElement('span');
      navIndicator.className = 'cf-nav-indicator';
      navIndicator.setAttribute('aria-hidden', 'true');
      navEl.appendChild(navIndicator);

      navEl.addEventListener('pointerover', (event) => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        const link = event.target instanceof Element ? event.target.closest('.nav-link') : null;
        if (!link || !navEl.contains(link)) return;
        hoveredNavLink = link;
        positionNavIndicator(link);
      });

      navEl.addEventListener('pointerleave', () => {
        hoveredNavLink = null;
        positionNavIndicator(null);
      });

      navEl.addEventListener('focusin', (event) => {
        const link = event.target instanceof Element ? event.target.closest('.nav-link') : null;
        if (!link || !navEl.contains(link)) return;
        hoveredNavLink = link;
        positionNavIndicator(link);
      });

      navEl.addEventListener('focusout', (event) => {
        const nextFocus = event.relatedTarget;
        if (!nextFocus || !navEl.contains(nextFocus)) {
          hoveredNavLink = null;
          positionNavIndicator(null);
        }
      });

      if ('ResizeObserver' in window) {
        const navResizeObserver = new ResizeObserver(() => {
          positionNavIndicator(hoveredNavLink);
        });
        navResizeObserver.observe(navEl);
      }

      document.fonts?.ready?.then(() => {
        positionNavIndicator(hoveredNavLink);
      });
    }

    positionNavIndicator(hoveredNavLink);
  };

  window.refreshNavIndicator = () => {
    positionNavIndicator(hoveredNavLink);
  };

  /* ------------------------------------------------------------------------
     6. Init, Dynamic MutationObserver & bfcache Compatibility
     ------------------------------------------------------------------------ */
  window.initCocofiberMotion = () => {
    enhanceMotionTargets(document);
    observeRevealElements(document);
    initHeaderNavIndicator();
    updateScrollUI();
  };

  if ('MutationObserver' in window && document.body) {
    let mutationRaf = null;

    const flushMutations = () => {
      mutationRaf = null;
      enhanceMotionTargets(document);
      observeRevealElements(document);
    };

    const domObserver = new MutationObserver((mutations) => {
      let hasElementMutation = false;
      for (let i = 0; i < mutations.length; i += 1) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j += 1) {
          const node = added[j];
          if (node.nodeType === 1 && !node.classList?.contains('cf-ripple-wave')) {
            hasElementMutation = true;
            break;
          }
        }
        if (hasElementMutation) break;
      }

      if (hasElementMutation && mutationRaf === null) {
        mutationRaf = window.requestAnimationFrame(flushMutations);
      }
    });

    domObserver.observe(document.body, { childList: true, subtree: true });
  }

  window.addEventListener('pageshow', () => {
    stopSmoothScroll(true);
    releasePressedEl();
    clearAllCursorStates();
    hoveredNavLink = null;
    enhanceMotionTargets(document);
    observeRevealElements(document);
    initHeaderNavIndicator();
    updateScrollUI();
  });

  window.addEventListener('pagehide', () => {
    stopSmoothScroll(false);
    releasePressedEl();
    clearAllCursorStates();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initCocofiberMotion);
  } else {
    window.initCocofiberMotion();
  }
})();

/* =========================================
   Page Transition
   (Exit fade + enter fade gated on the Tailwind runtime stylesheet)
   ========================================= */
(() => {
  const rootEl = document.documentElement;
  const headerEl = document.getElementById('site-header');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BOOT_LIMIT_MS = 900;
  const BOOT_RETRY_MS = 40;
  const LEAVE_MS = 180;
  const ENTER_MS = 300;

  const enterCutoff = performance.now() + BOOT_LIMIT_MS - ENTER_MS;
  let bootReleased = !rootEl.classList.contains('cf-page-booting');
  let leaving = false;

  /* `fixed` on the header comes only from the deferred Tailwind runtime sheet;
     styles.css never positions #site-header. */
  const isTailwindApplied = () =>
    !!headerEl && window.getComputedStyle(headerEl).position === 'fixed';

  const releaseBootGate = () => {
    if (bootReleased) return;
    bootReleased = true;
    rootEl.classList.remove('cf-page-booting');
    if (reducedMotionQuery.matches || performance.now() > enterCutoff) return;
    rootEl.classList.add('cf-page-entering');
    window.setTimeout(() => rootEl.classList.remove('cf-page-entering'), ENTER_MS + 60);
  };

  const releaseWhenStyled = () => {
    if (bootReleased) return;
    if (isTailwindApplied()) {
      releaseBootGate();
      return;
    }
    if (performance.now() > enterCutoff) {
      releaseBootGate();
      return;
    }
    window.setTimeout(releaseWhenStyled, BOOT_RETRY_MS);
  };

  if (!bootReleased) {
    // Hard ceiling: covers main.js loading before the stylesheet ever settles.
    window.setTimeout(releaseBootGate, BOOT_LIMIT_MS);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', releaseWhenStyled);
    } else {
      releaseWhenStyled();
    }
    window.addEventListener('load', releaseWhenStyled, { once: true });
  }

  const leaveTo = (url) => {
    if (leaving) return;
    leaving = true;
    rootEl.classList.remove('cf-page-entering');
    rootEl.classList.add('cf-page-leaving');
    window.setTimeout(() => window.location.assign(url), LEAVE_MS);
  };

  window.cocofiberNavigate = leaveTo;

  const isSameSiteLink = (anchor) => {
    if (anchor.target && anchor.target !== '_self') return false;
    if (anchor.hasAttribute('download')) return false;
    const rawHref = (anchor.getAttribute('href') || '').trim();
    if (!rawHref || rawHref.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(rawHref)) return false;
    try {
      return new URL(anchor.href, window.location.href).origin === window.location.origin;
    } catch (err) {
      return false;
    }
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reducedMotionQuery.matches) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor || !isSameSiteLink(anchor)) return;
    event.preventDefault();
    leaveTo(anchor.href);
  });

  window.addEventListener('pageshow', () => {
    leaving = false;
    rootEl.classList.remove('cf-page-leaving');
  });
})();
