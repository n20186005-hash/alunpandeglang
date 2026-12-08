type Pair = [string, string];
type Guide = [management: Pair, experience: Pair, question: Pair, answer: Pair];

export const firstBatch: Record<string, Guide | undefined> = {
  "masjid-agung-ar-rahman": [
    ["Untuk akses teras dan ruang salat, ikuti arahan pengurus masjid.", "The mosque caretakers handle access to the veranda and prayer hall."],
    ["Dari sisi alun-alun, lihat bagaimana halaman dan teras memisahkan jalan kota dari ruang salat. Berhenti di halaman sebelum naik ke teras agar pintu masuk tetap lapang.", "From the square, see how the courtyard and veranda mark the transition from city street to prayer hall. Pause in the courtyard before climbing to the veranda to keep the entrance clear."],
    ["Dari mana melihat fasad?", "Where can I view the facade?"], ["Mulai dari sisi alun-alun agar seluruh muka bangunan terlihat.", "Start on the square side for a view of the whole frontage."],
  ],
  "gedung-juang": [
    ["Untuk akses bagian dalam, gunakan arahan petugas gedung. Kunjungan singkat dapat dimulai dari ruang publik di depan.", "Ask building staff about interior access. A short visit can start in the public space outside."],
    ["Gunakan nama Gedung Juang 1945 sebagai pengantar sejarah perjuangan setempat. Dari luar, amati hubungan fasad dengan deretan bangunan pusat kota sebelum kembali ke alun-alun.", "Use the Gedung Juang 1945 name as an introduction to local independence history. From outside, look at how the facade sits among the town-centre buildings before returning to the square."],
    ["Apa yang bisa dilihat jika pintu tertutup?", "What can I see when the doors are closed?"], ["Lihat muka bangunan dari trotoar dan lanjutkan ke alun-alun melalui jalan umum.", "View the frontage from the pavement and continue to the square on public streets."],
  ],
  "cilembur": [
    ["Gunakan akses kampung Kadubungbang dan tanyakan jalur menuju mata air kepada warga di sekitar Masjid Nurul Huda.", "Use the Kadubungbang village approach and ask around Nurul Huda Mosque for the path to the spring."],
    ["Pohon kroya menjadi penanda mata air. Dari tepian yang kokoh, lihat tempat air berkumpul di bawah naungan dan bandingkan warna air pada bagian teduh dan terbuka.", "The kroya tree marks the spring. From firm ground, look at where water collects in its shade and compare the colour in shaded and open areas."],
    ["Apa patokan untuk turun dari kendaraan?", "What landmark should I use for drop-off?"], ["Gunakan Masjid Nurul Huda di Kadubungbang, lalu ikuti akses setempat ke mata air.", "Use Nurul Huda Mosque in Kadubungbang, then follow the local approach to the spring."],
  ],
  "cas-water-park": [
    ["CAS Water Park Cikole mengatur tiket, fasilitas, dan aturan tiap wahana. Baca papan di sisi kolam sebelum berpindah wahana.", "CAS Water Park Cikole handles tickets, facilities and individual ride rules. Read the poolside signs before changing rides."],
    ["Tata letak kolam dan seluncuran memudahkan keluarga membagi waktu antara berenang dan mencoba wahana. Awali dari kolam yang sesuai kemampuan peserta termuda.", "The layout of pools and slides lets families split their time between swimming and rides. Start in a pool suited to the youngest swimmer."],
    ["Apakah kolam buka sampai taman tutup?", "Are the pools open until the park closes?"], ["Pengelola mencantumkan kolam tutup pukul 16.30 WIB, setengah jam sebelum taman.", "The operator lists the pools as closing at 16:30 WIB, half an hour before the park."],
  ],
  "kampung-domba-juhut": [
    ["Kandang berada di lingkungan warga Juhut. Pemilik menentukan akses ke kandang masing-masing.", "The pens are in the Juhut community, and each owner controls access to their own pen."],
    ["Baca lereng melalui pola jalan, atap rumah, dan lokasi kandang. Gunakan jalan kampung untuk melihat lanskap sebelum meminta izin mendekati area peternakan.", "Read the hillside through the pattern of lanes, roofs and pens. Look at the landscape from a village lane before asking to approach any livestock area."],
    ["Bolehkah memberi makan domba?", "Can I feed the sheep?"], ["Tanyakan kepada pemilik kandang dan ikuti petunjuknya tentang pakan.", "Ask the pen owner and follow their instructions about feed."],
  ],
  "gunung-karang": [
    ["Untuk rute Kaduengang, tanyakan akses pendakian dan pengaturan jalur di titik berangkat.", "For the Kaduengang route, ask about trail access and arrangements at the departure point."],
    ["Kaitan Gunung Karang dengan Sumur Tujuh memberi konteks perjalanan ziarah. Perhatikan perubahan dari jalan kampung ke lereng berhutan dan tetapkan batas waktu sebelum bagian yang menanjak.", "Mount Karang’s association with Sumur Tujuh gives the route a pilgrimage context. Notice the change from village lanes to wooded slopes and set a turn-back time before the climbing section."],
    ["Pin mana yang digunakan untuk berangkat?", "Which pin should I use to start?"], ["Sepakati titik awal di Kaduengang dengan pengemudi dan gunakan pin gunung untuk orientasi.", "Agree on the Kaduengang start with your driver and use the mountain pin for orientation."],
  ],
  "cisolong": [
    ["Tanyakan pilihan kolam, suhu, dan tarif di pintu Pemandian Air Panas Cisolong.", "Ask at the Cisolong hot-spring entrance about pool choices, temperatures and charges."],
    ["Amati susunan kolam dan tempat duduk di sekelilingnya. Uji suhu di tepian dan pilih area yang nyaman untuk keluar masuk tanpa melewati kolam yang lebih dalam.", "Look at how the pools and seating are arranged. Test the water from the edge and pick an area you can enter and leave without crossing deeper water."],
    ["Apa yang perlu dibawa untuk berendam?", "What should I bring for a soak?"], ["Bawa pakaian ganti, handuk, dan sandal beralas kesat.", "Bring a change of clothes, a towel and sandals with grip."],
  ],
  "cikoromoy": [
    ["Gunakan pintu Pemandian Alam Cikoromoy dan tanyakan aturan kolam kepada petugas di lokasi.", "Use the Cikoromoy entrance and ask site staff about pool rules."],
    ["Mata air kaki Gunung Karang memberi konteks pada kolam. Lihat tepian dan penanda kedalaman sebelum memilih tempat berendam untuk rombongan.", "The springs at the foot of Mount Karang give the pools their setting. Look at the edges and depth signs before choosing where your group will bathe."],
    ["Bagaimana membedakan dari Batu Quran?", "How do I tell it apart from Batu Quran?"], ["Pilih pin Cikoromoy di Kadubungbang dan sebutkan nama pemandian kepada pengemudi.", "Select the Cikoromoy pin in Kadubungbang and name the bathing site to your driver."],
  ],
  "batu-quran": [
    ["Ikuti petunjuk penjaga di area ziarah dan pemandian Batu Quran.", "Follow attendants’ directions in Batu Quran’s pilgrimage and bathing areas."],
    ["Mata air dan tradisi ziarah berbagi ruang di sini. Perhatikan peralihan dari pelataran ke kolam, lalu beri jarak kepada orang yang sedang berdoa.", "The spring and pilgrimage traditions share this space. Notice the transition from courtyard to pool and give people praying room."],
    ["Di mana boleh mengambil foto?", "Where can I take photos?"], ["Mulai dari area luar dan minta izin sebelum memotret kolam atau kegiatan ziarah.", "Start outside and ask before photographing the pools or pilgrimage activities."],
  ],
  "gunung-pulosari": [
    ["Untuk jalur Cilentung, urus registrasi dan ikuti arahan petugas di pos pendakian.", "For the Cilentung route, register and follow directions at the trail post."],
    ["Kawah memberi cara membaca bentuk gunung selama pendakian. Gunakan titik yang diizinkan untuk melihat perubahan dari vegetasi lereng ke medan terbuka.", "The crater helps explain the mountain’s shape as you climb. Use permitted stops to see the transition from wooded slopes to open terrain."],
    ["Apakah harus sampai puncak?", "Do I have to continue to the summit?"], ["Kawah dapat menjadi tujuan sebelum puncak. Sepakati batas waktu dan jalur turun di pos.", "The crater can be your goal before the summit. Agree on a turn-back time and descent route at the post."],
  ],
  "curug-putri-pulosari": [
    ["Tanyakan cabang jalur dan akses air terjun di pos Cilentung.", "Ask at the Cilentung post about the trail branch and waterfall access."],
    ["Berhenti di darat untuk melihat jatuhan air dan tebing yang membentuk kolam. Rencanakan putar balik dari air terjun sebagai rute tersendiri.", "Stay on land to see the falling water and the rock that shapes the pool. Plan a return from the falls as its own walk."],
    ["Bagaimana menghindari salah tujuan?", "How can I avoid the wrong waterfall?"], ["Sebut Curug Putri Pulosari dan pos Cilentung saat memesan kendaraan.", "Specify Curug Putri Pulosari and the Cilentung post when booking transport."],
  ],
  "situ-cikedal": [
    ["Gunakan akses tepian yang dibuka untuk pengunjung dan ikuti petunjuk di lokasi.", "Use shore access open to visitors and follow directions posted at the lake."],
    ["Situ Cikedal memberi jeda di jalur darat menuju pesisir. Perhatikan perubahan garis tepian dari bagian terbuka ke bagian berpohon sebelum memilih tempat berhenti.", "Situ Cikedal offers a break on the inland road towards the coast. Notice where the shoreline changes from open ground to trees before choosing a stop."],
    ["Perlu turun jauh dari jalan utama?", "Do I need to go far from the main road?"], ["Pilih akses tepian dan titik turun yang memungkinkan rombongan berjalan jauh dari lalu lintas.", "Choose shore access and a drop-off that let your group walk clear of traffic."],
  ],
  "makam-syekh-mansyur": [
    ["Penjaga kompleks memberi petunjuk jalur masuk, tata tertib ziarah, dan area yang boleh difoto.", "The complex attendants give directions on entry, pilgrimage etiquette and photography."],
    ["Kompleks Cikadueun mengenang Syekh Maulana Mansyuruddin. Lihat urutan ruang dari halaman luar menuju area ziarah sambil memberi jalan kepada rombongan yang datang.", "The Cikadueun complex commemorates Syekh Maulana Mansyuruddin. Notice the sequence of spaces from the outside courtyard to the pilgrimage area while letting groups pass."],
    ["Bagaimana bersikap jika ada rombongan ziarah?", "What should I do when a pilgrimage group arrives?"], ["Beri jalur masuk, turunkan suara, dan tanyakan kepada penjaga sebelum mendekati ruang utama.", "Keep the approach clear, lower your voice and ask the attendant before approaching the main area."],
  ],
  "masjid-as-salafie-caringin": [
    ["Pengurus masjid mengatur akses ke serambi dan ruang salat. Ikuti arahan mereka saat ibadah berlangsung.", "The mosque caretakers handle access to the veranda and prayer hall. Follow their directions during worship."],
    ["Atap berlapis dan serambi memberi konteks arsitektur masjid tua Caringin. Amati atap dari halaman, lalu lihat bagaimana serambi menaungi peralihan menuju ruang salat.", "The layered roof and veranda give context to Caringin’s historic mosque. View the roof from the courtyard, then see how the veranda shelters the approach to the prayer hall."],
    ["Kapan terbaik melihat bagian luar?", "When should I view the exterior?"], ["Pilih waktu terang di luar salat berjemaah dan mulai dari halaman.", "Choose a daylight slot outside congregational prayers and start in the courtyard."],
  ],
  "leuwi-bumi": [
    ["Tanyakan aturan susur sungai dan jalur yang dibuka kepada penyedia kegiatan di Kampung Turalak.", "Ask activity providers in Turalak hamlet about river-trip rules and current access."],
    ["Dari tepian, perhatikan bagaimana batu memecah aliran dan membentuk bagian yang lebih tenang. Pilih titik pandang sebelum memutuskan apakah akan mengikuti kegiatan sungai.", "From the bank, notice how rocks break the current and form quieter stretches. Pick a viewpoint before deciding whether to join a river activity."],
    ["Apakah perlu mengikuti susur sungai?", "Do I need to join a river trip?"], ["Gunakan tepian yang dibuka untuk melihat aliran; tanyakan paket hanya jika ingin mengikuti kegiatan air.", "Use a bank open to visitors to see the river; ask about a package if you want to join a water activity."],
  ],
  "pantai-daplangu": [
    ["Desa Wisata Kertajaya menyediakan informasi kunjungan Pantai Daplangu. Tanyakan biaya kemah dan sewa alat sesuai kegiatan.", "Kertajaya Tourism Village provides visitor information for Pantai Daplangu. Ask about camping and equipment fees for your activity."],
    ["Lengkung pantai menjadi panduan saat berjalan. Dari pasir kering, lihat perubahan jarak antara pohon dan garis ombak sebelum memilih tempat duduk.", "Use the curve of the beach to orient your walk. From dry sand, notice the changing distance from trees to surf before choosing a spot to sit."],
    ["Apakah biaya kemah termasuk tiket awal?", "Does the starting price include camping?"], ["Tanyakan biaya kemah dan perlengkapan secara terpisah kepada pengelola kegiatan.", "Ask the activity provider separately about camping and equipment charges."],
  ],
  "pantai-carita": [
    ["Gunakan pintu pantai yang dipilih. Tanyakan parkir, biaya, dan batas aktivitas kepada petugas akses tersebut.", "Use your chosen beach entrance and ask its staff about parking, fees and activity boundaries."],
    ["Carita menghadap Selat Sunda. Dari pasir kering, amati arah garis pantai dan letak akses kembali sebelum berjalan menjauh dari pintu masuk.", "Carita faces the Sunda Strait. From dry sand, look at the direction of the shoreline and identify your return access before walking away from the entrance."],
    ["Bagaimana menentukan titik jemput?", "How should I set a pick-up point?"], ["Bagikan pin pintu masuk yang dipakai dan catat tanda di sekitar gerbang.", "Share the pin for the entrance you used and note a landmark beside the gate."],
  ],
  "curug-putri-carita": [
    ["Akses menuju Curug Putri berada di kawasan Tahura, Sukarame. Tanyakan jalur, pemandu, dan perlengkapan di titik masuk.", "The access to Curug Putri is in the Sukarame forest park. Ask at the entrance about the route, guiding and equipment."],
    ["Dinding batu menyempitkan aliran dan membentuk lorong yang khas. Lihat bentuk ngarai dari bagian jalur yang diizinkan, terutama jika debit meningkat.", "Rock walls constrict the stream into a distinctive corridor. View the gorge from permitted parts of the path, especially when the flow increases."],
    ["Kapan sebaiknya berbalik?", "When should I turn back?"], ["Ikuti keputusan petugas dan segera mundur apabila air naik atau berubah keruh.", "Follow staff directions and turn back promptly if the water rises or becomes muddy."],
  ],
  "curug-gendang": [
    ["Gunakan akses jalur hutan Sukarame dan ikuti arahan petugas pada persimpangan jalur.", "Use the Sukarame forest approach and follow staff directions at trail junctions."],
    ["Di ujung lintasan hutan, lihat pertemuan tebing, air jatuh, dan kolam dari tepian. Bingkai cabang pohon di depan agar skala air terjun terlihat.", "At the end of the forest walk, view the rock face, falling water and pool from the bank. Frame a branch in the foreground to show the scale of the falls."],
    ["Apa alas kaki yang sesuai?", "What footwear is suitable?"], ["Gunakan sepatu dengan cengkeraman dan hindari batu basah di sekitar kolam.", "Wear shoes with grip and stay clear of wet rocks beside the pool."],
  ],
  "curug-cimanggung": [
    ["Akses darat berawal dari Desa Cinoyong. Gunakan petunjuk setempat untuk jalur terakhir menuju air terjun.", "Land access starts in Cinoyong village. Follow local directions for the final path to the falls."],
    ["Letaknya di pedalaman membuat kunjungan berbeda dengan pesisir Carita. Perhatikan perubahan dari jalan desa ke jalur lembah, lalu lihat air terjun dari tanah yang stabil.", "Its inland setting makes it a different outing from the Carita beaches. Notice the change from village roads to the valley path, then view the falls from stable ground."],
    ["Apa patokan jalan masuk?", "What is the main approach landmark?"], ["Arahkan kendaraan ke Cinoyong dan gunakan pin Curug Cimanggung untuk bagian akhir.", "Drive towards Cinoyong and use the Curug Cimanggung pin for the final approach."],
  ],
  "tanjung-lesung": [
    ["PT Banten West Java Tourism Development mengelola kawasan wisata Tanjung Lesung. Gunakan loket yang sesuai dengan pantai atau kegiatan yang dipilih.", "PT Banten West Java Tourism Development manages the Tanjung Lesung tourism area. Use the entrance for your chosen beach or activity."],
    ["Bentuk semenanjung membuat arah pandang berubah menurut akses pantai. Catat pintu masuk, lalu amati pemandangan laut dari ruang pengunjung sebelum memilih kegiatan.", "The shape of the peninsula changes the view depending on your beach entrance. Note that entrance, then look out to sea from the visitor area before choosing an activity."],
    ["Apakah cukup menggunakan pin kawasan?", "Is the general resort pin enough?"], ["Gunakan pin kawasan untuk orientasi dan sepakati pintu akhir sesuai kegiatan dengan pengemudi.", "Use the area pin for orientation and agree on the final entrance with your driver."],
  ],
  "pantai-batu-hideung": [
    ["Gunakan akses yang ditunjukkan di Tanjungjaya dan ikuti petunjuk di tepi pantai.", "Use the signposted approach in Tanjungjaya and follow shore notices."],
    ["Garis batu menjadi ciri pantai ini. Amati bagian yang tertutup ombak dari tepian yang lebih tinggi sebelum menentukan sudut foto.", "The rocky shoreline distinguishes this beach. Look at the sections covered by waves from higher ground before choosing an angle."],
    ["Bagaimana mengambil foto bebatuan?", "How can I photograph the rocks?"], ["Berdiri sejajar pantai di atas batas ombak, lalu gunakan sudut rendah dari pijakan stabil.", "Stand parallel to the coast above the wave line and use a low angle from firm footing."],
  ],
  "pulau-liwungan": [
    ["Penyedia perahu mengatur waktu menyeberang dan titik jemput. Sepakati tempat mendarat sebelum berangkat.", "Your boat provider arranges crossing times and pick-up. Agree on the landing point before departure."],
    ["Dari laut, perhatikan batas vegetasi yang membingkai teluk kecil. Catat orientasi pendaratan sebelum berjalan menjauh dari titik jemput.", "From the water, look at the vegetation framing the small bay. Note your landing orientation before walking away from the pick-up point."],
    ["Apakah pin pulau menunjukkan dermaga berangkat?", "Does the island pin show the departure jetty?"], ["Gunakan pin pulau untuk tujuan akhir; minta pin dermaga darat kepada awak perahu.", "Use the island pin for the destination and ask the crew for the mainland jetty pin."],
  ],
  "pantai-ciputih": [
    ["Gunakan pintu masuk yang terbuka untuk pengunjung dan periksa aturan akses di lokasi.", "Use an entrance open to visitors and check local access instructions."],
    ["Lihat peralihan pasir terbuka ke bagian yang dinaungi pohon. Tetapkan titik kembali agar persinggahan mudah disesuaikan dengan jadwal di Sumur.", "Look at the transition from open sand to the shade of trees. Set a return point so the stop fits easily around your Sumur plans."],
    ["Bagaimana mengatur singgah sebelum berperahu?", "How do I fit this stop in before a boat trip?"], ["Tetapkan waktu keluar dari pantai berdasarkan jadwal temu di dermaga, termasuk waktu perjalanan darat.", "Set a beach departure time from your jetty meeting time, allowing for the road journey."],
  ],
  "pulau-oar": [
    ["Sepakati dermaga, biaya, dan titik kembali dengan awak perahu dari kawasan Kertajaya.", "Agree on the jetty, fare and return point with the crew from the Kertajaya area."],
    ["Saat mendekat dari Sumur, lihat bagaimana pasir terbuka bersebelahan dengan vegetasi pulau. Gunakan lokasi mendarat sebagai titik awal dan akhir jalan kaki.", "As you approach from Sumur, notice where open sand meets the island’s vegetation. Use the landing as the start and end of your walk."],
    ["Kapan memastikan jemput pulang?", "When should I agree on the return pick-up?"], ["Sepakati waktu dan tempat sebelum naik perahu; ulangi kesepakatan saat mendarat.", "Agree on time and place before boarding, then confirm both after landing."],
  ],
  "pulau-umang": [
    ["Penyedia penyeberangan mengatur jadwal dan titik temu di daratan Sumur. Tanyakan akses layanan pulau saat memesan.", "Your boat provider handles the crossing schedule and mainland meeting point. Ask about island services when booking."],
    ["Perjalanan pendekatan memberi pandangan utuh terhadap pulau dan dermaganya. Saat tiba, kenali batas area kunjungan dan titik pulang sebelum berkeliling.", "The boat approach gives a broad view of the island and its jetty. On arrival, find the visitor area and your return point before walking around."],
    ["Apa yang harus disepakati saat memesan?", "What should I agree on when booking?"], ["Konfirmasikan dermaga, jam pulang, dan layanan yang termasuk dalam biaya penyeberangan.", "Confirm the jetty, return time and the services included in the crossing fare."],
  ],
  "pulau-peucang": [
    ["Balai Taman Nasional Ujung Kulon mengatur akses konservasi Pulau Peucang.", "The Ujung Kulon National Park office regulates conservation access to Peucang Island."],
    ["Perhatikan batas antara pasir dan hutan dataran rendah. Mulai dari dermaga dan gunakan jalur pulau yang dibuka untuk melihat perubahan habitat.", "Notice where sand meets lowland forest. Start at the jetty and use open island paths to see how the habitat changes."],
    ["Bagaimana menggabungkan Peucang dan Cidaon?", "How can I combine Peucang and Cidaon?"], ["Sepakati penyeberangan pendek ke daratan dengan pemandu dan tetapkan jam kembali ke dermaga.", "Agree on the short mainland crossing with your guide and set a return time for the jetty."],
  ],
  "pulau-handeuleum": [
    ["Balai Taman Nasional Ujung Kulon mengatur akses Pulau Handeuleum. Gunakan pengumuman Balai untuk memeriksa status sebelum memesan kapal.", "The Ujung Kulon National Park office regulates Handeuleum access. Check the park notice before booking a boat."],
    ["Dari titik pendaratan yang diizinkan, perhatikan batas perairan dan vegetasi. Jika akses berubah, pemandu dapat membantu menata kembali urutan perjalanan.", "From an authorised landing, look at where vegetation meets the water. If access changes, ask your guide to rearrange the itinerary."],
    ["Informasi mana yang perlu diperiksa sebelum berangkat?", "What should I check before departure?"], ["Periksa pengumuman Balai dan konfirmasi titik mendarat dengan pemandu sebelum membayar perahu.", "Check the park notice and confirm the landing point with your guide before paying for the boat."],
  ],
  "sungai-cigenter": [
    ["Balai Taman Nasional Ujung Kulon mengatur akses konservasi. Pemandu mengarahkan saat berpindah dari perahu laut ke perahu sungai.", "The Ujung Kulon National Park office regulates conservation access. Your guide directs transfers from sea boat to river craft."],
    ["Lorong pepohonan membuat tepi sungai terlihat rapat dari posisi duduk. Amati akar dan pantulan air sepanjang aliran sambil mengikuti isyarat pemandu.", "From a seated position the trees form a tight corridor. Look at roots and reflections along the river while following your guide’s signals."],
    ["Bagaimana membawa kamera?", "How should I carry a camera?"], ["Simpan di tas kedap air saat pindah perahu dan foto dari posisi duduk.", "Keep it in a dry bag when transferring boats and shoot from a seated position."],
  ],
  "pulau-panaitan": [
    ["Balai Taman Nasional Ujung Kulon mengatur izin dan akses. Bahas pendaratan dengan penyedia kapal sebelum berangkat.", "The Ujung Kulon National Park office regulates permits and access. Discuss landing arrangements with your crew before leaving."],
    ["Letak Panaitan di lepas ujung barat Jawa membuat lintasan laut bagian utama kunjungan. Dilihat dari kapal, perhatikan peralihan siluet pulau ke garis pesisir yang lebih dekat.", "Panaitan’s position off western Java makes the crossing central to the trip. From the boat, watch the island’s silhouette give way to the closer shoreline."],
    ["Bagaimana menetapkan rencana pulang?", "How should I plan the return?"], ["Bicarakan pendaratan, waktu putar balik, dan cadangan waktu dengan awak sebelum meninggalkan dermaga darat.", "Discuss landing, turn-back time and spare time with the crew before leaving the mainland jetty."],
  ],
  "cidaon": [
    ["Balai Taman Nasional Ujung Kulon mengatur akses Cidaon. Ikuti pemandu ke area yang disediakan untuk pengamatan satwa.", "The Ujung Kulon National Park office regulates Cidaon access. Follow your guide to the approved wildlife viewing area."],
    ["Padang di daratan seberang Peucang memberi pandangan terbuka ke perbatasan rumput dan hutan. Amati dari titik yang diizinkan dan beri satwa ruang bergerak.", "The mainland grassland opposite Peucang gives an open view of the boundary between grass and forest. Watch from the authorised spot and leave wildlife room to move."],
    ["Perlengkapan apa yang paling berguna?", "What equipment is most useful?"], ["Bawa teropong atau lensa panjang untuk mengamati dari kejauhan.", "Bring binoculars or a long lens to observe from a distance."],
  ],
};
