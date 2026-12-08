type Translation = readonly [id: string, en: string];
type Photo = { file: string; alt: Translation; source: string };

type CoastalGuide = {
  management: Translation;
  managementSource: string;
  experience: Translation;
  practical: Translation;
  transport: Translation;
  photoTip: Translation;
  faq: readonly { question: Translation; answer: Translation }[];
  photos?: Photo[];
  mapName?: string;
};

export const coast: Record<string, CoastalGuide | undefined> = {
  "pasar-labuan": {
    management: [
      "Pasar Labuan adalah pasar tradisional di Kecamatan Labuan, Kabupaten Pandeglang. Urusan harga, timbangan, dan pesanan ditangani oleh masing-masing pedagang. Untuk akses bongkar muat dan penataan lorong, ikuti arahan petugas pasar.",
      "Pasar Labuan is a traditional market in Labuan district, Pandeglang. Individual vendors handle prices, weighing and orders. Follow market staff directions around loading areas and aisles.",
    ],
    managementSource: "https://www.tangselpos.id/detail/33121/pasar-labuan-dinilai-kumuh-dan-semrawut",
    experience: [
      "Pasar ini memperlihatkan fungsi Labuan sebagai pusat perdagangan pesisir. Awali dari lapak yang terbuka ke jalan, lalu perhatikan bagaimana meja dagang, terpal, dan lorong yang lebih rapat mengatur pergerakan pembeli. Bandingkan buah musiman di bagian depan dengan bahan dapur di bagian dalam.",
      "The market shows Labuan’s role as a coastal trading town. Start at the street-facing stalls and notice how tables, tarpaulins and tighter interior aisles channel foot traffic. Compare the seasonal fruit out front with the kitchen staples farther inside.",
    ],
    practical: ["Sisihkan 30–45 menit untuk belanja ringan. Selesaikan belanja buah atau jajanan sebelum kembali ke titik jemput yang jauh dari lorong sempit.", "Allow 30–45 minutes for a quick shop. Buy fruit or snacks before returning to a pick-up spot clear of the narrow aisles."],
    transport: ["Jika datang dengan mobil, sepakati titik turun dan jemput di luar ruas pertokoan. Telusuri bagian terakhir dengan berjalan kaki karena lapak dan kendaraan berbagi ruang di depan pasar.", "If you are driving, agree on a drop-off and pick-up outside the shopfront stretch. Walk the final approach because stalls and vehicles share the space in front of the market."],
    photoTip: ["Ambil foto dari sisi luar lorong, dengan meja buah di latar depan dan terpal pasar di belakang. Minta izin sebelum memotret penjual atau pelanggan dari dekat.", "Shoot from the edge of an aisle with fruit in the foreground and tarpaulins behind. Ask before taking close-ups of vendors or customers."],
    faq: [
      { question: ["Bagaimana cara bertanya harga?", "How should I ask about prices?"], answer: ["Tanyakan satuannya dulu. Buah bisa dihitung per kilogram, per ikat, atau per kantong sesuai lapak.", "Ask about the unit first. Depending on the stall, fruit may be sold by the kilogram, bunch or bag."] },
      { question: ["Bisakah menggabungkan pasar dan Pantai Batako?", "Can I combine the market and Pantai Batako?"], answer: ["Datang ke pasar pagi hari, lalu naik kendaraan menuju Desa Teluk untuk makan siang. Gunakan pin terpisah untuk kedua tujuan.", "Go to the market in the morning, then take a vehicle to Teluk village for lunch. Use a separate pin for each stop."] },
    ],
  },
  "pantai-batako": {
    mapName: "Wisata Kuliner Pantai Batako",
    management: [
      "Warung lesehan Pantai Batako dijalankan oleh pelaku usaha setempat di Desa Teluk. Para pedagang juga ikut membersihkan kawasan melalui kegiatan Salasih. Pemesanan, pilihan tempat duduk, dan biaya memasak diatur oleh masing-masing warung.",
      "Local businesses in Teluk village run Pantai Batako’s floor-seating food stalls. Vendors also help clean the area through the Salasih programme. Each stall handles its own orders, seats and cooking charges.",
    ],
    managementSource: "https://www.radarbanten.co.id/2026/08/04/wisatawan-keluhkan-tumpukan-sampah-di-pantai-teluk-labuan/",
    experience: [
      "Batako berkembang sebagai tempat makan di lingkungan nelayan Desa Teluk. Saung dan meja sederhana menghadap ke aktivitas pesisir. Perhatikan urutan memilih ikan, menimbang, dan menentukan cara masak, lalu makan di tempat atau minta dibungkus.",
      "Batako developed as a place to eat in Teluk’s fishing community. Simple shelters and tables face the working waterfront. Watch how fish is selected and weighed, then choose how to have it cooked and whether to eat in or take it away.",
    ],
    practical: ["Pilih satu warung sebelum membeli ikan agar cara timbang, porsi nasi, dan biaya memasak mudah disepakati.", "Choose one stall before buying fish so you can agree on the weight, rice portions and cooking charge together."],
    transport: ["Dari Pasar Labuan, lanjutkan dengan kendaraan menuju Desa Teluk. Minta turun di deretan warung Pantai Batako, bukan di tempat pelelangan atau pelabuhan.", "From Pasar Labuan, take a vehicle to Teluk village. Ask for the Pantai Batako food stalls as your drop-off, away from the auction and harbour."],
    photoTip: ["Dari tempat duduk terbuka, gunakan meja sebagai latar depan dan tepian pesisir sebagai latar belakang. Hindari area tempat hasil tangkapan dipindahkan.", "From an outdoor seat, use the table in the foreground and the waterfront behind. Stay out of areas where the catch is being handled."],
    faq: [
      { question: ["Apakah harga ikan sudah termasuk dimasak?", "Does the price of fish include cooking?"], answer: ["Tanyakan harga ikan, biaya memasak, dan lauk tambahan secara terpisah sebelum menyetujui pesanan.", "Ask separately about the fish, cooking charge and sides before agreeing to the order."] },
      { question: ["Kegiatan apa yang paling cocok di sini?", "What is the best reason to stop here?"], answer: ["Rencanakan makan hasil laut dan melihat suasana kampung dari area warung. Gunakan Pantai Cipanon bila tujuan utama Anda piknik di pasir.", "Plan on a seafood meal and a look at village life from the food stalls. Choose Pantai Cipanon if a picnic on the sand is your main goal."] },
    ],
  },
  "pantai-cipanon": {
    management: [
      "Pantai Cipanon berada di Desa Tanjungjaya, Kecamatan Panimbang. Direktori resmi Sisparnas mencatat layanan tiket dan parkir di lokasi. Gunakan loket pantai untuk mengurus kunjungan, parkir, dan kemah.",
      "Pantai Cipanon is in Tanjungjaya village, Panimbang. The national tourism directory lists on-site ticketing and parking. Use the beach ticket desk for admission, parking and camping arrangements.",
    ],
    managementSource: "https://sisparnas.kemenpar.go.id/p/134616",
    experience: [
      "Profil Sisparnas mencatat pantai ini mulai beroperasi pada 2019. Deretan kelapa membingkai hamparan pasir dan memisahkan area duduk dari tepi air. Amati bagaimana jejak ombak mengubah lebar pasir yang bisa dilalui.",
      "Sisparnas records the beach opening in 2019. Coconut trees frame the sand and separate shaded seating from the water. Look at the surf marks to see how the usable strip of sand changes.",
    ],
    practical: ["Bawa uang tunai, air, dan alas duduk. Pilih tempat piknik di bawah kelapa yang jauh dari jangkauan ombak, kemudian berjalan di pasir yang masih kering.", "Bring cash, water and a picnic mat. Choose a spot below the palms beyond the reach of waves, then walk on the dry sand."],
    transport: ["Ikuti jalan dari Panimbang ke Tanjungjaya dan arahkan peta ke pintu Cipanon. Gunakan titik koordinat yang ditautkan direktori pariwisata untuk bagian akhir perjalanan.", "Follow the road from Panimbang to Tanjungjaya and navigate to Cipanon. Use the tourism directory’s coordinates for the final leg."],
    photoTip: ["Berdiri di bagian belakang pasir, sejajar deretan kelapa. Gunakan batang sebagai bingkai dan letakkan garis pantai menyilang di bagian bawah foto.", "Stand at the back of the sand alongside the palms. Use the trunks as a frame and let the shoreline run diagonally through the bottom of the picture."],
    photos: [{ file: "pantai-cipanon-picnic.webp", alt: ["Area piknik di bawah kelapa di Pantai Cipanon", "Picnic area beneath coconut palms at Pantai Cipanon"], source: "https://www.empiris.id/gaya-hidup/94392072/bak-surga-terhampar-keindahan-pantai-cipanon-tanjung-lesung-pesona-wisata-yang-paten" }],
    faq: [
      { question: ["Bisakah membayar dengan kartu?", "Can I pay by card?"], answer: ["Sisparnas mencatat pembayaran tunai di lokasi. Bawa pecahan kecil untuk tiket dan parkir.", "Sisparnas lists cash payment on site. Bring small notes for admission and parking."] },
      { question: ["Apakah tiket masuk mencakup kemah?", "Does admission include camping?"], answer: ["Direktori mencantumkan tarif masuk dan tarif kemah sebagai kategori terpisah. Urus keduanya di loket sebelum mendirikan tenda.", "The directory lists admission and camping separately. Arrange both at the ticket desk before pitching a tent."] },
    ],
  },
  "mangrove-patikang": {
    management: [
      "Pokdarwis Putri Gundul menggerakkan wisata di Lembur Mangrove Patikang, Kampung Patikang, Desa Citeureup. Kelompok ini mulai mengembangkan kunjungan kampung pada 2017. Hubungi pengurus untuk mengatur kegiatan edukasi dan susur sungai.",
      "The Putri Gundul tourism group leads the visitor programme at Lembur Mangrove Patikang in Patikang hamlet, Citeureup. It began developing village tourism in 2017. Contact the group to arrange educational activities and river trips.",
    ],
    managementSource: "https://jadesta.kemenpar.go.id/desa/lembur_mangrove_patikang",
    experience: [
      "Jalur papan membawa Anda di atas tanah berlumpur tanpa menginjak akar. Mulai dari papan masuk, lalu bandingkan bentuk akar di tepian kanal dan di bagian yang lebih rapat. Perubahan pasang membuat warna lumpur dan permukaan air terlihat berbeda sepanjang kunjungan.",
      "The raised boardwalk keeps you over the muddy ground and away from the roots. Start at the entrance sign, then compare the roots beside the channel with those in the denser grove. As the tide changes, the mud and water surface take on different appearances.",
    ],
    practical: ["Jadikan jalan kaki di papan sebagai kunjungan dasar. Pisahkan waktu untuk perahu atau penanaman jika sudah membuat janji dengan kelompok wisata.", "Plan the boardwalk as your basic visit. Set aside a separate slot for boating or planting if you have arranged it with the tourism group."],
    transport: ["Belok ke Desa Citeureup dari jalan utama Panimbang dan ikuti jalan kampung ke papan Mangrove Patikang. Jika diantar, gunakan gerbang jalur papan sebagai titik temu kembali.", "Turn into Citeureup from the main Panimbang road and follow village lanes to the Mangrove Patikang sign. If you have a driver, agree to meet again at the boardwalk entrance."],
    photoTip: ["Dari gerbang, arahkan kamera sepanjang papan agar jalur mengantar pandangan ke tajuk bakau. Berhenti di sisi yang lapang untuk memotret akar menghadap kanal.", "At the entrance, aim along the boardwalk to draw the eye into the canopy. Stop where the path widens for a view of roots facing the channel."],
    photos: [{ file: "mangrove-patikang-boardwalk.webp", alt: ["Pengunjung menyusuri jalur papan di hutan bakau Patikang", "Visitors on the boardwalk through Patikang’s mangroves"], source: "https://jadesta.kemenpar.go.id/desa/lembur_mangrove_patikang" }],
    faq: [
      { question: ["Perlu memesan perahu jika hanya ingin melihat bakau?", "Do I need to book a boat to see the mangroves?"], answer: ["Jalur papan memberi pandangan langsung ke bakau. Atur perahu secara terpisah jika ingin menyusuri kanal.", "The boardwalk gives you a close look at the mangroves. Arrange a separate boat trip if you want to travel through the channel."] },
      { question: ["Apa yang perlu ditanyakan sebelum ikut penanaman?", "What should I ask before joining a planting activity?"], answer: ["Tanyakan jadwal, durasi, perlengkapan yang disediakan, dan ukuran rombongan kepada Pokdarwis.", "Ask the village tourism group about timing, duration, supplied equipment and group size."] },
    ],
  },
  "legon-guru-seaside": {
    management: [
      "Pemerintah Desa Cigorondong dan kelompok sadar wisata setempat mengembangkan kunjungan ke Legon Guru. Mahasiswa Universitas Sultan Ageng Tirtayasa membantu memperkenalkan lokasi ini pada 2024. Tanyakan kepada warga tentang jalur masuk dari desa.",
      "The Cigorondong village government and local tourism group support visits to Legon Guru. Students from Sultan Ageng Tirtayasa University helped launch the site in 2024. Ask in the village for the entrance route.",
    ],
    managementSource: "https://semburat.com/2025/11/07/keindahan-alami-pantai-legon-guru-permata-tersembunyi-di-desa-cigorondong-pandeglang/",
    experience: [
      "Kegiatan mahasiswa dan warga pada 2024 memperkenalkan Legon Guru sebagai persinggahan di pesisir Cigorondong. Perhatikan pertemuan bebatuan, vegetasi tepi pantai, dan garis air. Dari pijakan datar Anda dapat melihat bagaimana gelombang menutup bagian batu yang lebih rendah.",
      "A 2024 project by students and residents introduced Legon Guru as a stop on the Cigorondong coast. Notice where the rocks, coastal vegetation and water meet. From level ground you can see how waves cover the lower rocks.",
    ],
    practical: ["Jadwalkan singgah pada siang hari dan mulai dari darat. Pilih titik pandang dengan jalan kembali yang mudah tanpa menyeberangi batu basah.", "Plan a daylight stop and start from land. Pick a viewpoint with an easy return that stays clear of wet rock."],
    transport: ["Dari jalan utama Sumur, masuk Desa Cigorondong. Gunakan Legon Guru Seaside sebagai tujuan dan sepakati titik jemput di jalan desa sebelum berjalan ke tepi laut.", "Leave the main Sumur road for Cigorondong. Set Legon Guru Seaside as your destination and agree on a pick-up point on the village road before walking to the shore."],
    photoTip: ["Ambil gambar menyamping sepanjang pantai dengan batu di sudut bawah. Berdiri di luar jangkauan ombak dan beri ruang lebih lebar di depan lensa untuk menampilkan bentuk pesisir.", "Shoot sideways along the shore with rocks in a lower corner. Stay beyond the waves and use a wider frame to show the shape of the coast."],
    faq: [
      { question: ["Apa yang bisa dilihat tanpa turun ke batu?", "What can I see without stepping onto the rocks?"], answer: ["Dari tepian yang rata, lihat bentuk garis pantai, vegetasi pesisir, dan ombak yang mencapai bagian batu yang lebih rendah.", "From level ground, you can see the coastline, coastal plants and waves reaching the lower rocks."] },
      { question: ["Apa tujuan yang harus dipilih di peta?", "What should I enter in the map?"], answer: ["Gunakan Legon Guru Seaside, Cigorondong, Sumur. Nama desa membedakan pemberhentian ini dari Tamanjaya dan pantai lain di Sumur.", "Enter Legon Guru Seaside, Cigorondong, Sumur. The village name distinguishes this stop from Tamanjaya and other Sumur beaches."] },
    ],
  },
  "pesisir-tamanjaya": {
    management: [
      "Pesisir ini berada di Desa Tamanjaya, Kecamatan Sumur. Pemerintah desa menjadi rujukan untuk akses jalan kampung. Untuk area tambat dan aktivitas perahu, ikuti arahan nelayan dan kesepakatan dengan pemilik perahu.",
      "This waterfront is in Tamanjaya village, Sumur. Refer village-road access questions to the village administration. Around moorings, follow fishers’ directions and agree on arrangements with the boat owner.",
    ],
    managementSource: "https://www.kompas.id/artikel/menjemput-pagi-di-pesisir-kampung-taman-jaya",
    experience: [
      "Tamanjaya memperlihatkan ritme kampung nelayan di daratan dekat Ujung Kulon. Haluan perahu, tali tambat, dan ruang terbuka di depan rumah memberi petunjuk bagaimana warga menggunakan tepian untuk bekerja. Amati dari jalur umum sambil membiarkan area kerja tetap leluasa.",
      "Tamanjaya shows the rhythms of a mainland fishing village near Ujung Kulon. Boat bows, mooring lines and open spaces in front of homes show how people use the waterfront for work. Watch from a public lane and leave working areas clear.",
    ],
    practical: ["Datang pagi untuk menikmati cahaya dari tepian, lalu beri waktu cadangan bila meneruskan perjalanan dengan perahu yang sudah dipesan.", "Go early for the waterfront light and leave spare time if you are continuing with a prearranged boat trip."],
    transport: ["Masuk ke Desa Tamanjaya dari jalan darat Sumur. Gunakan akses umum kampung untuk berjalan ke tepian. Jika akan naik perahu, minta titik jemput tersendiri dari operator sebelum berangkat.", "Enter Tamanjaya by road from Sumur. Use a public village lane to reach the waterfront. For a boat trip, ask your operator for a separate meeting pin before departure."],
    photoTip: ["Potret haluan perahu berlapis dari tepi jalur umum saat cahaya pagi mengenai sisi perahu. Jaga posisi tetap di luar area tali tambat.", "Frame overlapping boat bows from a public lane when morning light falls on their sides. Keep clear of mooring lines."],
    faq: [
      { question: ["Apakah titik pesisir juga titik naik perahu?", "Is the waterfront pin also the boat meeting point?"], answer: ["Tepi kampung menjadi tujuan berjalan kaki. Untuk keberangkatan perahu, gunakan pin dan jam temu yang dikirim operator.", "Use the village waterfront for a walk. For a boat departure, use the pin and meeting time sent by your operator."] },
      { question: ["Bagaimana melihat suasana nelayan tanpa mengganggu?", "How can I watch fishing activity without getting in the way?"], answer: ["Berdiri di jalur terbuka dan jangan melangkahi tali, jaring, atau jalur angkut; minta izin sebelum mendekati perahu.", "Stay on an open path and avoid stepping over lines, nets or loading routes. Ask before approaching a boat."] },
    ],
  },
};
