type Translation = readonly [id: string, en: string];

const types = {
  mosque: ["Masjid", "Mosque"],
  heritage: ["Bangunan sejarah", "Historic building"],
  spring: ["Pemandian mata air", "Spring bathing site"],
  waterpark: ["Taman air", "Water park"],
  village: ["Kampung wisata", "Village visit"],
  mountain: ["Jalur gunung", "Mountain hike"],
  waterfall: ["Air terjun", "Waterfall"],
  lake: ["Danau", "Lake"],
  pilgrimage: ["Situs ziarah", "Pilgrimage site"],
  river: ["Wisata sungai", "River outing"],
  beach: ["Pantai", "Beach"],
  island: ["Pulau", "Island"],
  wildlife: ["Pengamatan satwa", "Wildlife viewing"],
  market: ["Pasar tradisional", "Traditional market"],
  seafood: ["Wisata kuliner pesisir", "Coastal food stop"],
  mangrove: ["Jalur bakau", "Mangrove walk"],
  waterfront: ["Tepian kampung nelayan", "Fishing village waterfront"],
} as const satisfies Record<string, Translation>;

const planning: Record<string, readonly [keyof typeof types, Translation]> = {
  "masjid-agung-ar-rahman": ["mosque", ["20–30 menit untuk halaman dan fasad", "20–30 minutes for the courtyard and frontage"]],
  "gedung-juang": ["heritage", ["15–25 menit untuk bagian luar dan jalan di sekitarnya", "15–25 minutes for the exterior and surrounding streets"]],
  cilembur: ["spring", ["45–75 menit di mata air dan tepi kolam", "45–75 minutes at the spring and poolside"]],
  "cas-water-park": ["waterpark", ["2–4 jam untuk kolam, seluncuran dan jeda makan", "2–4 hours for pools, slides and a food break"]],
  "kampung-domba-juhut": ["village", ["45–75 menit untuk jalan kampung dan melihat lereng", "45–75 minutes for village lanes and hillside views"]],
  "gunung-karang": ["mountain", ["Alokasikan satu hari untuk pendakian dan turun kembali", "Set aside a day for the climb and descent"]],
  cisolong: ["spring", ["60–90 menit untuk berendam dan berganti pakaian", "60–90 minutes for a soak and time to change"]],
  cikoromoy: ["spring", ["60–90 menit untuk berenang dan beristirahat di tepian", "60–90 minutes for swimming and a poolside break"]],
  "batu-quran": ["pilgrimage", ["30–60 menit untuk pelataran dan kunjungan mata air", "30–60 minutes for the courtyard and spring"]],
  "gunung-pulosari": ["mountain", ["Alokasikan satu hari untuk jalur kawah atau puncak", "Set aside a day for the crater or summit route"]],
  "curug-putri-pulosari": ["waterfall", ["Sisihkan setengah hari untuk perjalanan kaki pulang-pergi dari pos", "Set aside half a day for the return walk from the trail post"]],
  "situ-cikedal": ["lake", ["20–40 menit untuk singgah di tepian", "20–40 minutes for a lakeside stop"]],
  "makam-syekh-mansyur": ["pilgrimage", ["30–60 menit untuk kunjungan kompleks", "30–60 minutes at the complex"]],
  "masjid-as-salafie-caringin": ["mosque", ["20–40 menit untuk halaman, atap dan serambi", "20–40 minutes for the courtyard, roof and veranda"]],
  "leuwi-bumi": ["river", ["Sisihkan setengah hari bila mengikuti kegiatan sungai", "Allow half a day if joining a river activity"]],
  "pantai-daplangu": ["beach", ["1–2 jam untuk jalan pantai dan beristirahat", "1–2 hours for a beach walk and a break"]],
  "pantai-carita": ["beach", ["1–2 jam untuk jalan pantai dari satu akses", "1–2 hours for a shore walk from one entrance"]],
  "curug-putri-carita": ["waterfall", ["Sisihkan setengah hari untuk pos, jalur dan kembali", "Allow half a day for the entry post, trail and return"]],
  "curug-gendang": ["waterfall", ["Sisihkan setengah hari untuk jalan hutan pulang-pergi", "Allow half a day for the forest walk and return"]],
  "curug-cimanggung": ["waterfall", ["Sisihkan setengah hari termasuk akses dari Cinoyong", "Allow half a day including the approach from Cinoyong"]],
  "tanjung-lesung": ["beach", ["2–3 jam untuk satu pantai dan jeda makan", "2–3 hours for one beach and a meal break"]],
  "pantai-batu-hideung": ["beach", ["45–75 menit untuk melihat garis batu dari darat", "45–75 minutes for shore-based views of the rock formations"]],
  "pulau-liwungan": ["island", ["Sisihkan setengah hari dan masukkan waktu penyeberangan", "Allow half a day including the crossing"]],
  "pantai-ciputih": ["beach", ["1–2 jam untuk singgah sebelum melanjutkan ke Sumur", "1–2 hours for the stop before continuing to Sumur"]],
  "pulau-oar": ["island", ["Sisihkan setengah hari termasuk menunggu perahu kembali", "Allow half a day including the return boat pick-up"]],
  "pulau-umang": ["island", ["Sisihkan setengah hari sesuai jadwal perahu", "Allow half a day around the boat schedule"]],
  "pulau-peucang": ["island", ["Sisihkan satu hari untuk penyeberangan dan jalan di pulau", "Allow a day for the crossing and island walk"]],
  "pulau-handeuleum": ["island", ["Rencanakan sebagai bagian dari jadwal kapal taman nasional", "Plan it as part of a national park boat itinerary"]],
  "sungai-cigenter": ["river", ["Alokasikan setengah hari untuk perpindahan perahu dan susur sungai", "Allow half a day for boat transfers and the river outing"]],
  "pulau-panaitan": ["island", ["Alokasikan satu hari sesuai rencana penyeberangan", "Allow a day around your crossing plans"]],
  cidaon: ["wildlife", ["Sisihkan 1–2 jam untuk pengamatan dan kapal dari Peucang", "Allow 1–2 hours for viewing and the transfer from Peucang"]],
  "pasar-labuan": ["market", ["30–45 menit untuk belanja ringan", "30–45 minutes for a quick shop"]],
  "pantai-batako": ["seafood", ["60–90 menit untuk memilih, memesan dan makan", "60–90 minutes to choose, order and eat"]],
  "pantai-cipanon": ["beach", ["1–2 jam untuk jalan pantai dan piknik", "1–2 hours for a beach walk and picnic"]],
  "mangrove-patikang": ["mangrove", ["45–75 menit untuk jalur papan; sisihkan waktu tambahan untuk perahu", "45–75 minutes for the boardwalk; allow extra time for a boat trip"]],
  "legon-guru-seaside": ["waterfront", ["30–60 menit untuk menikmati pesisir dari darat", "30–60 minutes to view the coast from land"]],
  "pesisir-tamanjaya": ["waterfront", ["30–45 menit untuk berjalan di kampung dan melihat perahu", "30–45 minutes for village lanes and views of fishing boats"]],
};

const publishedFees: Record<string, Translation | undefined> = {
  "cas-water-park": ["Tarif reguler Rp20.000 pada hari kerja dan Rp30.000 pada Sabtu, Minggu, dan hari libur.", "Regular admission is Rp20,000 on weekdays and Rp30,000 on Saturdays, Sundays and public holidays."],
  "curug-putri-carita": ["Jadesta mencantumkan harga mulai Rp75.000.", "Indonesia’s tourism village directory lists prices from Rp75,000."],
};

const ratings: Record<string, { score: number; count: number; source: string } | undefined> = {
  "cas-water-park": { score: 4.2, count: 5682, source: "https://restaurantguru.com/CAS-Water-Park-Cikole-Pandeglang" },
};

export function visitPlanning(slug: string) {
  const [type, duration] = planning[slug];
  return { type: types[type], duration, publishedFee: publishedFees[slug], rating: ratings[slug] };
}
