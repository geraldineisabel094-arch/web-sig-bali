const destinasiData = [
    // --- KATEGORI: PANTAI ---
    {
        id: 1,
        name: "Pantai Kuta",
        category: "Pantai",
        location: "Badung",
        lat: -8.7226,
        lon: 115.1691,
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        desc: "Pantai pasir putih legendaris dengan pemandangan sunset terbaik, pusat kuliner, belanja, dan ombak selancar premium yang mendunia.",
        distance: "5.2 km dari Bandara",
        popular: true,
        price: 15000,
        reviews: [
            { username: "mario_s", rating: 5, comment: "Tempat wajib dikunjungi jika pertama kali ke Bali, sunsetnya tidak tertandingi!" },
            { username: "sara_h", rating: 4, comment: "Ramai sekali saat sore, sangat menyenangkan untuk belajar surfing." }
        ]
    },
    {
        id: 14,
        name: "Pantai Pandawa",
        category: "Pantai",
        location: "Badung",
        lat: -8.8439,
        lon: 115.1861,
        img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80",
        desc: "Pantai pasir putih spektakuler di balik tebing kapur yang megah, dihiasi jajaran patung tokoh pewayangan Pandawa Lima di dinding tebing.",
        distance: "18 km dari Bandara",
        popular: false,
        price: 15000,
        reviews: []
    },
    {
        id: 15,
        name: "Pantai Padang Padang",
        category: "Pantai",
        location: "Badung",
        lat: -8.8111,
        lon: 115.1039,
        img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
        desc: "Surga tersembunyi bagi para peselancar dengan lorong batu karang yang eksotik dan air laut super jernih, lokasi syuting film Hollywood.",
        distance: "20 km dari Bandara",
        popular: true,
        price: 15000,
        reviews: []
    },
    {
        id: 11,
        name: "Pantai Lovina",
        category: "Pantai",
        location: "Buleleng",
        lat: -8.1572,
        lon: 115.0258,
        img: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=600&q=80",
        desc: "Pantai dengan pasir hitam vulkanis tenang di utara Bali yang sangat terkenal dengan atraksi kawanan lumba-lumba liar di pagi hari saat matahari terbit.",
        distance: "89 km dari Bandara",
        popular: false,
        price: 100000,
        reviews: [
            { username: "dolphin_lover", rating: 5, comment: "Naik perahu cadik tradisional dan melihat puluhan lumba-lumba menari saat sunrise!" }
        ]
    },
    {
        id: 26,
        name: "Pantai Jimbaran",
        category: "Pantai",
        location: "Badung",
        lat: -8.7752,
        lon: 115.1633,
        img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        desc: "Pantai berpasir halus yang terkenal dengan deretan kafe seafood bakar lezat di sepanjang pesisir pantai sembari menyaksikan matahari tenggelam.",
        distance: "8.5 km dari Bandara",
        popular: true,
        price: 0,
        reviews: []
    },
    {
        id: 27,
        name: "Pantai Nusa Dua",
        category: "Pantai",
        location: "Badung",
        lat: -8.8011,
        lon: 115.2312,
        img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80",
        desc: "Pantai berpasir putih bersih dengan air yang tenang dan dikelilingi oleh area resort bintang lima eksklusif kelas internasional.",
        distance: "12 km dari Bandara",
        popular: false,
        price: 0,
        reviews: []
    },

    // --- KATEGORI: BUDAYA ---
    {
        id: 2,
        name: "Pura Tanah Lot",
        category: "Budaya",
        location: "Tabanan",
        lat: -8.6212,
        lon: 115.0868,
        img: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=600&q=80",
        desc: "Kuil pura Hindu terapung yang megah di atas batu karang besar tepi laut. Menawarkan pemandangan matahari terbenam yang mistis nan memukau.",
        distance: "28.5 km dari Bandara",
        popular: true,
        price: 60000,
        reviews: [
            { username: "budi_antoro", rating: 5, comment: "Pemandangan magis pura di tengah laut saat matahari terbenam. Indah sekali!" },
            { username: "traveler_bali", rating: 4, comment: "Indah untuk berfoto, pastikan datang saat air surut untuk mendekati pura." }
        ]
    },
    {
        id: 5,
        name: "Pura Ulun Danu Beratan",
        category: "Budaya",
        location: "Tabanan",
        lat: -8.2752,
        lon: 115.1661,
        img: "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80",
        desc: "Pura suci peninggalan kerajaan kuno di bibir Danau Beratan Bedugul yang seolah-olah mengapung di atas kabut pegunungan dataran tinggi yang sejuk.",
        distance: "62 km dari Bandara",
        popular: true,
        price: 50000,
        reviews: [
            { username: "natasha_g", rating: 5, comment: "Sejuk, damai, dan pemandangan danau berkabutnya sangat fotogenik!" }
        ]
    },
    
        {
    id: 16,
    name: "Pura Uluwatu",
    category: "Budaya",
    location: "Badung, Bali",
    lat: -8.8291,
    lon: 115.0849,

    img: "assets/pura-uluwatu.webp",

    desc: "Pura Uluwatu merupakan salah satu pura paling terkenal di Bali yang berdiri megah di atas tebing setinggi 70 meter menghadap Samudera Hindia. Destinasi ini terkenal dengan pemandangan matahari terbenam serta pertunjukan Tari Kecak yang diadakan setiap sore.",

    distance: "21 km dari Bandara Ngurah Rai",

    popular: true,

    price: 150000,

    reviews: [
        {
            username:"Dewi",
            rating:5,
            comment:"Sunset terbaik di Bali."
        },
        {
            username:"Rudi",
            rating:5,
            comment:"Pertunjukan Tari Kecaknya luar biasa."
        }
    ]
},
    {
        id: 17,
        name: "Pura Besakih",
        category: "Budaya",
        location: "Karangasem",
        lat: -8.3741,
        lon: 115.4507,
        img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
        desc: "Pura Agung terbesar sekaligus pusat kegiatan spiritual Hindu di Bali yang terletak asri di lereng Gunung Agung yang sakral nan mistis.",
        distance: "65 km dari Bandara",
        popular: true,
        price: 60000,
        reviews: []
    },
    {
        id: 18,
        name: "Pura Tirta Empul",
        category: "Budaya",
        location: "Gianyar",
        lat: -8.4264,
        lon: 115.3150,
        img: "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=600&q=80",
        desc: "Kompleks candi pemandian suci kuno tempat umat Hindu Bali melakukan ritual penyucian diri (melukat) dengan mata air pegunungan yang jernih.",
        distance: "42 km dari Bandara",
        popular: false,
        price: 50000,
        reviews: []
    },
    {
        id: 28,
        name: "Pura Lempuyang",
        category: "Budaya",
        location: "Karangasem",
        lat: -8.3962,
        lon: 115.6289,
        img: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=600&q=80",
        desc: "Pura suci di dataran tinggi yang terkenal dengan 'Gates of Heaven' atau Gerbang Surga berlatar pemandangan Gunung Agung yang luhur.",
        distance: "78 km dari Bandara",
        popular: true,
        price: 55000,
        reviews: []
    },

    // --- KATEGORI: ALAM ---
    {
        id: 21,
        name: "Bukit Campuhan Ubud",
        category: "Alam",
        location: "Gianyar",
        lat: -8.5036,
        lon: 115.2547,
        img: "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=600&q=80",
        desc: "Lintasan jalan setapak bukit yang dikelilingi ilalang hijau subur dengan pemandangan lembah sungai Ubud, sangat populer untuk jogging pagi.",
        distance: "37.5 km dari Bandara",
        popular: true,
        price: 0,
        reviews: []
    },
    {
        id: 9,
        name: "Nusa Penida Kelingking",
        category: "Alam",
        location: "Klungkung",
        lat: -8.7423,
        lon: 115.4517,
        img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80",
        desc: "Keindahan alam pulau terluar dengan tebing karang berbentuk kepala dinosaurus T-Rex spektakuler yang menjorok ke perairan laut biru jernih.",
        distance: "45 km (termasuk Speedboat)",
        popular: true,
        price: 35000,
        reviews: [
            { username: "alex_adventures", rating: 5, comment: "Meskipun tangganya curam, pemandangan dari atas tebing T-Rex sangat epik!" }
        ]
    },
    {
        id: 12,
        name: "Gunung Batur Kintamani",
        category: "Alam",
        location: "Bangli",
        lat: -8.2424,
        lon: 115.3756,
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
        desc: "Kawasan gunung berapi aktif Kintamani dengan pemandangan kaldera kaliber dunia dan Danau Batur yang megah, tujuan favorit sunrise trekking.",
        distance: "68 km dari Bandara",
        popular: true,
        price: 150000,
        reviews: []
    },
    {
        id: 10,
        name: "Air Terjun Tegenungan",
        category: "Alam",
        location: "Gianyar",
        lat: -8.5753,
        lon: 115.2911,
        img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
        desc: "Air terjun alami tersembunyi yang deras dan eksotis dengan kolam renang hijau asri di bawah rimbunnya pepohonan hutan tropis basah.",
        distance: "31 km dari Bandara",
        popular: false,
        price: 20000,
        reviews: []
    },
    {
        id: 20,
        name: "Air Terjun Sekumpul",
        category: "Alam",
        location: "Buleleng",
        lat: -8.1742,
        lon: 115.1719,
        img: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",
        desc: "Kumpulan tujuh air terjun tersembunyi yang spektakuler di utara Bali dengan pemandangan tebing lembah hijau rimbun yang menakjubkan.",
        distance: "82 km dari Bandara",
        popular: false,
        price: 25000,
        reviews: []
    },
    {
        id: 29,
        name: "Danau Bedugul Tamblingan",
        category: "Alam",
        location: "Buleleng",
        lat: -8.2522,
        lon: 115.1111,
        img: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=600&q=80",
        desc: "Danau mistis yang sunyi dan asri di kawasan hutan lindung pegunungan Bedugul, ideal untuk aktivitas camping liar di alam bebas.",
        distance: "64 km dari Bandara",
        popular: false,
        price: 10000,
        reviews: []
    },

    // --- KATEGORI: KULINER ---
    {
        id: 22,
        name: "Warung Mak Beng",
        category: "Kuliner",
        location: "Denpasar",
        lat: -8.6744,
        lon: 115.2625,
        img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
        desc: "Kuliner legendaris Sanur sejak 1941 yang terkenal menyajikan satu set menu sup kepala ikan khas bumbu Bali pedas dan ikan goreng renyah.",
        distance: "16 km dari Bandara",
        popular: true,
        price: 55000,
        reviews: []
    },
    {
        id: 3,
        name: "Babi Guling Gianyar",
        category: "Kuliner",
        location: "Gianyar",
        lat: -8.5394,
        lon: 115.3233,
        img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
        desc: "Sajian kuliner ikonik khas Bali berupa babi guling renyah dengan racikan bumbu rempah tradisi genep melimpah yang menggugah selera.",
        distance: "34 km dari Bandara",
        popular: false,
        price: 45000,
        reviews: [
            { username: "kuliner_hunter", rating: 5, comment: "Kulinernya enak sekali, bumbunya melimpah dan kulitnya sangat renyah!" }
        ]
    },
    {
        id: 23,
        name: "Bebek Bengil Ubud",
        category: "Kuliner",
        location: "Gianyar",
        lat: -8.5122,
        lon: 115.2683,
        img: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&w=600&q=80",
        desc: "Restoran pelopor hidangan bebek krispi tradisional Bali, dinikmati di tengah gazebo sawah Ubud yang romantis nan syahdu.",
        distance: "38 km dari Bandara",
        popular: false,
        price: 125000,
        reviews: []
    },
    {
        id: 30,
        name: "Nasi Ayam Kedewatan",
        category: "Kuliner",
        location: "Gianyar",
        lat: -8.4911,
        lon: 115.2444,
        img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
        desc: "Warung nasi campur ayam khas Ubud legendaris dengan racikan sate lilit, ayam sisit, urab, dan sambal matah khas Bali super pedas.",
        distance: "39 km dari Bandara",
        popular: true,
        price: 35000,
        reviews: []
    },
    {
        id: 31,
        name: "Sate Lilit Be Pasih",
        category: "Kuliner",
        location: "Denpasar",
        lat: -8.6611,
        lon: 115.2411,
        img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
        desc: "Olahan sate khas Bali yang diracik dari cincangan daging ikan segar dicampur kelapa parut dan rempah wangi yang dibakar di atas bara arang.",
        distance: "14 km dari Bandara",
        popular: false,
        price: 30000,
        reviews: []
    },
    {
        id: 33,
        name: "Ayam Betutu Gilimanuk",
        category: "Kuliner",
        location: "Jembrana",
        lat: -8.1741,
        lon: 114.4371,
        img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
        desc: "Ayam utuh tradisional yang dibumbui bumbu betutu super pedas kaya rempah, dimasak perlahan hingga daging lembut sangat beraroma.",
        distance: "128 km dari Bandara",
        popular: true,
        price: 85000,
        reviews: []
    },

    // --- KATEGORI: HOTEL ---
    {
        id: 4,
        name: "Padma Resort Ubud",
        category: "Hotel",
        location: "Gianyar",
        lat: -8.3682,
        lon: 115.2811,
        img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
        desc: "Resor bintang lima ultra-mewah di tengah payung pepohonan Payangan, dilengkapi kolam renang air hangat berpanorama lembah Ubud nan asri.",
        distance: "49.5 km dari Bandara",
        popular: true,
        price: 2500000,
        reviews: [
            { username: "andini_r", rating: 5, comment: "Layanan bintang lima yang luar biasa, kolam renang air hangatnya juara!" }
        ]
    },
    {
        id: 25,
        name: "Hanging Gardens of Bali",
        category: "Hotel",
        location: "Gianyar",
        lat: -8.3972,
        lon: 115.2611,
        img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80",
        desc: "Resor butik premium yang terkenal dengan struktur kolam renang tanpa batas (infinity pool) bertingkat melayang di atas kanopi hutan Ubud.",
        distance: "47 km dari Bandara",
        popular: true,
        price: 4500000,
        reviews: []
    },
    {
        id: 8,
        name: "Ayana Resort Bali",
        category: "Hotel",
        location: "Badung",
        lat: -8.7758,
        lon: 115.1322,
        img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        desc: "Kawasan resort tebing Jimbaran berkelas dunia dengan kolam infinity bertingkat yang legendaris serta akses eksklusif ke Rock Bar.",
        distance: "14 km dari Bandara",
        popular: true,
        price: 3200000,
        reviews: []
    },
    {
        id: 24,
        name: "Mulia Resort Nusa Dua",
        category: "Hotel",
        location: "Badung",
        lat: -8.8286,
        lon: 115.2156,
        img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        desc: "Resor mewah skala megah di pesisir pasir putih Nusa Dua dengan jajaran kolam renang ikonik berpilar patung raksasa artistik.",
        distance: "16.5 km dari Bandara",
        popular: true,
        price: 3500000,
        reviews: []
    },
    {
        id: 6,
        name: "The Seminyak Beach Resort",
        category: "Hotel",
        location: "Badung",
        lat: -8.6925,
        lon: 115.1511,
        img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80",
        desc: "Resor modern nan elegan tepat di tepi pasir emas pantai Seminyak yang terkenal dengan layanan eksklusif bintang lima serta pemandangan spektakuler.",
        distance: "11 km dari Bandara",
        popular: false,
        price: 1800000,
        reviews: []
    },
    {
        id: 32,
        name: "W Bali Seminyak",
        category: "Hotel",
        location: "Badung",
        lat: -8.6801,
        lon: 115.1411,
        img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
        desc: "Resor butik premium bergaya hidup modern yang sangat populer di kawasan Seminyak, lengkap dengan bar pantai trendi dan desain interior masa kini.",
        distance: "12 km dari Bandara",
        popular: false,
        price: 3900000,
        reviews: []
    }
];

let map;
let markersGroup = {};
let activeTab = 'home';
let activeFilter = 'Semua';

let currentUser = null;
let userDatabase = [
    { username: 'wisatawan', fullname: 'Wisatawan Nusantara', password: '123' },
    { username: 'geraldine', fullname: 'Geraldine Isabel M.', password: '123' }
];
let bookingDatabase = [];

function navigateTo(tabId) {
    activeTab = tabId;

    const tabs = ['home', 'peta', 'destinasi', 'tiket', 'tentang'];
    tabs.forEach(id => {
        const el = document.getElementById(`tab-${id}`);
        if (el) el.classList.add('hidden');
    });

    const activeEl = document.getElementById(`tab-${tabId}`);
    if (activeEl) {
        activeEl.classList.remove('hidden');
        activeEl.classList.add('fade-in');
    }

    tabs.forEach(id => {
        const navBtn = document.getElementById(`nav-${id}`);
        if (navBtn) {
            if (id === tabId) {
                navBtn.className = "px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-200 hover:bg-gray-100 text-bali-primary bg-emerald-50";
            } else {
                navBtn.className = "px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-200 hover:bg-gray-100 text-gray-600";
            }
        }
    });

    if (tabId === 'peta') {
        setTimeout(() => {
            initMapOnce();
        }, 100);
    }
}

function navigateToFilter(tabId, filterCategory) {
    navigateTo(tabId);
    if (tabId === 'peta') {
        document.getElementById('peta-search-input').value = filterCategory;
        searchOnMap();
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.className = "fa-solid fa-xmark text-xl";
    } else {
        menu.classList.add('hidden');
        icon.className = "fa-solid fa-bars text-xl";
    }
}

function initMapOnce() {
    if (map) {
        map.invalidateSize();
        return;
    }

    map = L.map('map', {
        center: [-8.4095, 115.1889],
        zoom: 10,
        scrollWheelZoom: true,
        attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
    }).addTo(map);

    populateMapMarkers(destinasiData);
    renderPopularSidebarList(destinasiData);
}

function getMarkerColorClass(category) {
    switch(category) {
        case 'Pantai': return '#2563EB';
        case 'Budaya': return '#DC2626';
        case 'Alam': return '#16A34A';
        case 'Kuliner': return '#D97706';
        case 'Hotel': return '#9333EA';
        default: return '#4B5563';
    }
}

function getIconClass(category) {
    switch(category) {
        case 'Pantai': return 'fa-solid fa-umbrella-beach';
        case 'Budaya': return 'fa-solid fa-gopuram';
        case 'Alam': return 'fa-solid fa-tree';
        case 'Kuliner': return 'fa-solid fa-bowl-food';
        case 'Hotel': return 'fa-solid fa-hotel';
        default: return 'fa-solid fa-location-dot';
    }
}

function populateMapMarkers(data) {
    for (let key in markersGroup) {
        map.removeLayer(markersGroup[key]);
    }
    markersGroup = {};

    data.forEach(place => {
        const markerColor = getMarkerColorClass(place.category);
        
        const svgIcon = L.divIcon({
            html: `
                <div class="relative flex items-center justify-center transform -translate-y-4">
                    <div class="w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white" style="background-color: ${markerColor};">
                        <i class="${getIconClass(place.category)} text-white text-xs"></i>
                    </div>
                    <div class="absolute -bottom-1.5 w-3 h-3 rounded-full border-2 border-white shadow-md rotate-45" style="background-color: ${markerColor};"></div>
                </div>
            `,
            className: 'custom-div-icon',
            iconSize: [36, 42],
            iconAnchor: [18, 42]
        });

        const popupContent = `
            <div class="p-1 max-w-[240px]">
                <img src="${place.img}" alt="${place.name}" class="w-full h-24 object-cover rounded-lg mb-2" onerror="this.onerror=null; this.src='https://placehold.co/240x120/005b41/ffffff?text=${place.name}';">
                <span class="inline-block px-2 py-0.5 text-[9px] font-bold text-white uppercase rounded bg-bali-secondary">${place.category}</span>
                <h4 class="font-extrabold text-sm text-gray-900 mt-1">${place.name}</h4>
                <p class="text-[11px] text-gray-500 mt-0.5"><i class="fa-solid fa-map-marker-alt"></i> Kabupaten ${place.location}</p>
                <p class="text-[11px] text-gray-600 mt-1 line-clamp-2 leading-snug">${place.desc}</p>
                <button onclick="showDetailsFromId(${place.id})" class="mt-2 text-xs font-bold text-bali-primary hover:text-bali-secondary transition-colors block w-full text-left">
                    <i class="fa-solid fa-circle-info mr-1"></i> Lihat Detail Wisata
                </button>
            </div>
        `;

        const marker = L.marker([place.lat, place.lon], { icon: svgIcon })
            .bindPopup(popupContent)
            .addTo(map);

        markersGroup[place.id] = marker;
    });
}

function renderPopularSidebarList(data) {
    const listContainer = document.getElementById('peta-popular-list');
    const countTag = document.getElementById('popular-count-tag');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    countTag.innerText = `${data.length} Tempat`;

    if (data.length === 0) {
        listContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400">
                <i class="fa-regular fa-folder-open text-3xl mb-2"></i>
                <span class="text-xs font-medium">Destinasi tidak ditemukan</span>
            </div>
        `;
        return;
    }

    data.forEach(place => {
        const card = document.createElement('div');
        card.className = "flex items-center gap-3 p-2.5 rounded-xl border border-gray-100 hover:border-bali-secondary/30 hover:bg-emerald-50/50 cursor-pointer transition-all duration-200 group";
        card.onclick = () => {
            map.setView([place.lat, place.lon], 13, { animate: true, duration: 1.5 });
            setTimeout(() => {
                if (markersGroup[place.id]) {
                    markersGroup[place.id].openPopup();
                }
            }, 500);
        };

        const avgRating = calculateAverageRating(place.reviews);

        card.innerHTML = `
            <img src="${place.img}" alt="${place.name}" class="w-16 h-16 rounded-lg object-cover shadow-sm shrink-0 group-hover:scale-105 transition-transform" onerror="this.onerror=null; this.src='https://placehold.co/60x60/005b41/ffffff?text=${place.name}';">
            <div class="flex-grow min-w-0">
                <div class="flex items-center justify-between">
                    <span class="inline-block text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider text-white" style="background-color: ${getMarkerColorClass(place.category)}">${place.category}</span>
                    <div class="flex items-center gap-0.5 text-[10px] text-amber-500 font-bold">
                        <i class="fa-solid fa-star text-[8px]"></i> ${avgRating}
                    </div>
                </div>
                <h4 class="font-bold text-xs text-gray-900 mt-1 truncate group-hover:text-bali-primary transition-colors">${place.name}</h4>
                <span class="text-[10px] text-gray-500 font-semibold flex items-center gap-1 mt-0.5">
                    <i class="fa-solid fa-road text-amber-500"></i> ${place.distance}
                </span>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

function calculateAverageRating(reviews) {
    if (!reviews || reviews.length === 0) return "4.5";
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
}

function searchOnMap() {
    const query = document.getElementById('peta-search-input').value.toLowerCase();
    const filteredData = destinasiData.filter(place => {
        return place.name.toLowerCase().includes(query) || 
               place.category.toLowerCase().includes(query) || 
               place.location.toLowerCase().includes(query);
    });

    populateMapMarkers(filteredData);
    renderPopularSidebarList(filteredData);
}

function resetMapFilter() {
    document.getElementById('peta-search-input').value = '';
    populateMapMarkers(destinasiData);
    renderPopularSidebarList(destinasiData);
    map.setView([-8.4095, 115.1889], 10, { animate: true, duration: 1 });
}

function renderDestinasiCatalog(data) {
    const gridContainer = document.getElementById('destinasi-cards-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    if (data.length === 0) {
        gridContainer.innerHTML = `
            <div class="col-span-full py-16 text-center text-gray-400">
                <i class="fa-solid fa-ban text-5xl mb-3"></i>
                <p class="text-lg font-semibold">Maaf, destinasi tidak ditemukan</p>
                <p class="text-sm">Coba gunakan kata kunci pencarian yang lain.</p>
            </div>
        `;
        return;
    }

    data.forEach(place => {
        const card = document.createElement('div');
        card.className = "bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-2xl hover:shadow-bali-primary/10 transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col";
        const avgRating = calculateAverageRating(place.reviews);
        const priceFormatted = place.price === 0 ? "Gratis" : `Rp ${place.price.toLocaleString('id-ID')}`;

        card.innerHTML = `
            <div class="relative h-48 w-full overflow-hidden">
                <img src="${place.img}" alt="${place.name}" class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-[6s]" onerror="this.onerror=null; this.src='https://placehold.co/400x250/005b41/ffffff?text=${place.name}';">
                <span class="absolute top-4 left-4 inline-block text-[10px] font-bold px-2.5 py-1 text-white uppercase rounded-md tracking-wider bg-bali-secondary shadow-md">${place.category}</span>
                <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-amber-600 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
                    <i class="fa-solid fa-star"></i> ${avgRating}
                </div>
                <span class="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md"><i class="fa-solid fa-location-dot text-amber-400 mr-1"></i>${place.location}</span>
            </div>
            <div class="p-5 flex-grow flex flex-col">
                <h3 class="font-extrabold text-lg text-gray-900 group-hover:text-bali-primary transition-colors line-clamp-1 mb-1">${place.name}</h3>
                
                <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-3">
                    <span class="flex items-center gap-1">
                        <i class="fa-solid fa-plane text-bali-secondary"></i> Jarak: ${place.distance}
                    </span>
                    <span class="text-bali-accent font-extrabold">${priceFormatted}</span>
                </div>

                <p class="text-xs text-gray-500 leading-relaxed text-justify line-clamp-3 mb-5 flex-grow">${place.desc}</p>
                <button onclick="showDetailsFromId(${place.id})" class="w-full py-2.5 bg-bali-primary hover:bg-bali-secondary text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-circle-info"></i> Lihat Detail & Ulasan
                </button>
            </div>
        `;
        gridContainer.appendChild(card);
    });
}

function searchInCatalog() {
    const query = document.getElementById('destinasi-search-input').value.toLowerCase();
    const filteredData = destinasiData.filter(place => {
        const matchesSearch = place.name.toLowerCase().includes(query) || place.desc.toLowerCase().includes(query);
        const matchesCategory = activeFilter === 'Semua' || place.category === activeFilter;
        return matchesSearch && matchesCategory;
    });
    renderDestinasiCatalog(filteredData);
}

function filterDestinasiByCat(category) {
    activeFilter = category;
    
    const container = document.getElementById('destinasi-pill-container');
    if (!container) return;
    const buttons = container.getElementsByTagName('button');
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].innerText === category) {
            buttons[i].className = "px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 bg-bali-primary text-white shadow-md";
        } else {
            buttons[i].className = "px-5 py-2.5 rounded-xl font-semibold text-sm bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 transition-all";
        }
    }

    const query = document.getElementById('destinasi-search-input').value.toLowerCase();
    const filteredData = destinasiData.filter(place => {
        const matchesCategory = category === 'Semua' || place.category === category;
        const matchesSearch = place.name.toLowerCase().includes(query) || place.desc.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
    renderDestinasiCatalog(filteredData);
}

function renderReviews(place) {
    const list = document.getElementById('modal-reviews-list');
    if (!list) return;
    list.innerHTML = '';

    if (!place.reviews || place.reviews.length === 0) {
        list.innerHTML = `
            <div class="py-6 text-center text-gray-400 text-xs font-semibold">
                <i class="fa-solid fa-comment-slash text-2xl mb-1 text-gray-300 block"></i>
                Belum ada ulasan untuk tempat ini. Jadilah yang pertama memberikan ulasan!
            </div>
        `;
        return;
    }

    place.reviews.forEach(r => {
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= r.rating) {
                starsHtml += '<i class="fa-solid fa-star"></i>';
            } else {
                starsHtml += '<i class="fa-regular fa-star"></i>';
            }
        }

        const item = document.createElement('div');
        item.className = "p-3 bg-gray-50 rounded-xl border border-gray-100 flex flex-col gap-1.5 text-xs";
        item.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="font-bold text-gray-800">@${r.username}</span>
                <div class="flex items-center text-[10px] text-amber-500 gap-0.5">
                    ${starsHtml}
                </div>
            </div>
            <p class="text-gray-600 text-justify leading-relaxed">${r.comment}</p>
        `;
        list.appendChild(item);
    });
}

function setFormReviewRating(rating) {
    document.getElementById('review-form-rating-val').value = rating;
    const container = document.getElementById('review-star-container');
    if (!container) return;
    const stars = container.getElementsByTagName('i');
    
    for (let i = 0; i < stars.length; i++) {
        if (i < rating) {
            stars[i].className = "fa-solid fa-star text-amber-500";
        } else {
            stars[i].className = "fa-regular fa-star text-gray-300 hover:text-amber-500";
        }
    }
}

function submitReview() {
    if (!currentUser) {
        showToast("Silakan login terlebih dahulu untuk mengisi ulasan.");
        return;
    }

    const ratingVal = parseInt(document.getElementById('review-form-rating-val').value);
    const commentVal = document.getElementById('review-form-comment').value.trim();
    const destId = parseInt(document.getElementById('booking-dest-id').value);

    if (ratingVal === 0) {
        showToast("Silakan pilih rating bintang terlebih dahulu.");
        return;
    }
    if (commentVal === '') {
        showToast("Silakan ketik komentar ulasan Anda.");
        return;
    }

    const place = destinasiData.find(item => item.id === destId);
    if (place) {
        place.reviews.unshift({
            username: currentUser.username,
            rating: ratingVal,
            comment: commentVal
        });

        document.getElementById('review-form-comment').value = '';
        setFormReviewRating(0);

        renderReviews(place);
        
        const avgRating = calculateAverageRating(place.reviews);
        document.getElementById('modal-avg-rating-label').innerText = avgRating;
        document.getElementById('modal-review-count-label').innerText = place.reviews.length;
        
        renderDestinasiCatalog(destinasiData);
        renderPopularSidebarList(destinasiData);

        showToast("Ulasan Anda berhasil diterbitkan! Terima kasih.");
    }
}

function openAuthModal(mode = 'login') {
    const modal = document.getElementById('auth-modal');
    const container = document.getElementById('auth-container');
    const title = document.getElementById('auth-modal-title');
    const submitBtn = document.getElementById('auth-submit-btn');
    const toggleDesc = document.getElementById('auth-toggle-desc');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const registerFields = document.getElementById('register-only-fields');
    const errorMsg = document.getElementById('auth-error-msg');
    
    document.getElementById('auth-form').reset();
    errorMsg.classList.add('hidden');

    document.getElementById('auth-mode').value = mode;

    if (mode === 'login') {
        title.innerText = "Masuk Akun";
        submitBtn.innerText = "Masuk Sekarang";
        toggleDesc.innerText = "Belum punya akun?";
        toggleBtn.innerText = "Daftar Akun Baru";
        registerFields.classList.add('hidden');
        document.getElementById('auth-fullname').removeAttribute('required');
    } else {
        title.innerText = "Pendaftaran Akun";
        submitBtn.innerText = "Daftar Akun Baru";
        toggleDesc.innerText = "Sudah punya akun?";
        toggleBtn.innerText = "Masuk ke Akun";
        registerFields.classList.remove('hidden');
        document.getElementById('auth-fullname').setAttribute('required', 'true');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        container.classList.remove('scale-95', 'opacity-0');
        container.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    const container = document.getElementById('auth-container');
    container.classList.remove('scale-100', 'opacity-100');
    container.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
}

function toggleAuthMode() {
    const currentMode = document.getElementById('auth-mode').value;
    openAuthModal(currentMode === 'login' ? 'register' : 'login');
}

function updateAuthUI() {
    const loggedOutArea = document.getElementById('user-logged-out');
    const loggedInArea = document.getElementById('user-logged-in');
    const mobileLoggedOutArea = document.getElementById('mobile-user-logged-out');
    const mobileLoggedInArea = document.getElementById('mobile-user-logged-in');
    
    const navTiket = document.getElementById('nav-tiket');
    const mobileNavTiket = document.getElementById('mobile-nav-tiket');

    const reviewFormLoggedOut = document.getElementById('review-form-logged-out');
    const reviewFormLoggedIn = document.getElementById('review-form-logged-in');

    if (currentUser) {
        loggedOutArea.classList.add('hidden');
        loggedInArea.classList.remove('hidden');
        document.getElementById('user-avatar-char').innerText = currentUser.fullname.charAt(0).toUpperCase();
        document.getElementById('user-fullname-display').innerText = currentUser.fullname;

        mobileLoggedOutArea.classList.add('hidden');
        mobileLoggedInArea.classList.remove('hidden');
        document.getElementById('mobile-user-avatar-char').innerText = currentUser.fullname.charAt(0).toUpperCase();
        document.getElementById('mobile-user-fullname-display').innerText = currentUser.fullname;

        navTiket.classList.remove('hidden');
        mobileNavTiket.classList.remove('hidden');

        if (reviewFormLoggedOut) reviewFormLoggedOut.classList.add('hidden');
        if (reviewFormLoggedIn) reviewFormLoggedIn.classList.remove('hidden');
    } else {
        loggedOutArea.classList.remove('hidden');
        loggedInArea.classList.add('hidden');

        mobileLoggedOutArea.classList.remove('hidden');
        mobileLoggedInArea.classList.add('hidden');

        navTiket.classList.add('hidden');
        mobileNavTiket.classList.add('hidden');

        if (reviewFormLoggedOut) reviewFormLoggedOut.classList.remove('hidden');
        if (reviewFormLoggedIn) reviewFormLoggedIn.classList.add('hidden');
    }

    renderMyBookings();
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const mode = document.getElementById('auth-mode').value;
    const username = document.getElementById('auth-username').value.trim().toLowerCase();
    const psw = document.getElementById('auth-password').value;
    const errorMsg = document.getElementById('auth-error-msg');

    errorMsg.classList.add('hidden');

    if (mode === 'login') {
        const user = userDatabase.find(u => u.username === username && u.password === psw);
        if (user) {
            currentUser = user;
            closeAuthModal();
            updateAuthUI();
            showToast(`Selamat datang kembali, ${user.fullname}!`);
        } else {
            errorMsg.innerText = "Username atau password salah.";
            errorMsg.classList.remove('hidden');
        }
    } else {
        const fullname = document.getElementById('auth-fullname').value.trim();
        const userExists = userDatabase.some(u => u.username === username);

        if (userExists) {
            errorMsg.innerText = "Username sudah terdaftar.";
            errorMsg.classList.remove('hidden');
        } else {
            const newUser = { username, fullname, password: psw };
            userDatabase.push(newUser);
            currentUser = newUser;
            closeAuthModal();
            updateAuthUI();
            showToast(`Pendaftaran sukses! Selamat datang, ${fullname}.`);
        }
    }
}

function logoutUser() {
    currentUser = null;
    updateAuthUI();
    navigateTo('home');
    showToast("Anda berhasil keluar dari akun.");
}

function openBookingModal(place) {
    if (!currentUser) {
        closeModal();
        openAuthModal('login');
        showToast("Silakan masuk akun terlebih dahulu untuk memesan tiket.");
        return;
    }

    document.getElementById('booking-dest-id').value = place.id;
    document.getElementById('booking-dest-title').innerText = place.name;
    document.getElementById('booking-dest-location').innerHTML = `<i class="fa-solid fa-map-marker-alt"></i> Kabupaten ${place.location}, Bali`;
    
    const priceFormatted = place.price === 0 ? "Gratis" : `Rp ${place.price.toLocaleString('id-ID')}`;
    document.getElementById('booking-price-pax-label').innerText = priceFormatted;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-date').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-qty').value = "1";

    calculateBookingPrice();

    // Reset Steps
    document.getElementById('booking-step-1').classList.remove('hidden');
    document.getElementById('booking-step-2').classList.add('hidden');
    document.getElementById('booking-step-3').classList.add('hidden');
    document.getElementById('booking-step-4').classList.add('hidden');

    const modal = document.getElementById('booking-modal');
    const container = document.getElementById('booking-container');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    setTimeout(() => {
        container.classList.remove('scale-95', 'opacity-0');
        container.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function calculateBookingPrice() {
    const destId = parseInt(document.getElementById('booking-dest-id').value);
    const qty = parseInt(document.getElementById('booking-qty').value) || 1;
    const place = destinasiData.find(item => item.id === destId);

    if (place) {
        const total = place.price * qty;
        document.getElementById('booking-total-price-label').innerText = total === 0 ? "Gratis" : `Rp ${total.toLocaleString('id-ID')}`;
    }
}

function goToPaymentStep() {
    const dateInput = document.getElementById('booking-date').value;
    if (!dateInput) {
        showToast("Silakan pilih tanggal kunjungan Anda.");
        return;
    }
    document.getElementById('booking-step-1').classList.add('hidden');
    document.getElementById('booking-step-2').classList.remove('hidden');
    document.getElementById("payment-detail").classList.add("hidden");
    document.querySelectorAll('input[name="payment-method"]').forEach(r => {
    r.checked = false;
});
}

function backToBookingStep() {
    document.getElementById('booking-step-2').classList.add('hidden');
    document.getElementById('booking-step-1').classList.remove('hidden');
}

function processSecurePayment() {
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    const destId = parseInt(document.getElementById('booking-dest-id').value);
    const date = document.getElementById('booking-date').value;
    const qty = parseInt(document.getElementById('booking-qty').value);
    const place = destinasiData.find(item => item.id === destId);

    if (!place || !currentUser) return;

    // Slide to step 3: loader spinner simulation
    document.getElementById('booking-step-2').classList.add('hidden');
    document.getElementById('booking-step-3').classList.remove('hidden');

    setTimeout(() => {
        // After 1.5 seconds simulate success, add ticket database record
        const bookingCode = "INV-BALI-" + Math.floor(100000 + Math.random() * 900000);
        const total = place.price * qty;

        bookingDatabase.unshift({
            code: bookingCode,
            username: currentUser.username,
            destName: place.name,
            destImg: place.img,
            location: place.location,
            price: place.price,
            date: date,
            qty: qty,
            total: total,
            paymentMethod: paymentMethod,
            paymentStatus: total === 0 ? "GRATIS" : "LUNAS / PAID",
            invoiceNumber: "TXN-" + Math.floor(20000000 + Math.random() * 80000000)
        });

        document.getElementById('booking-step-3').classList.add('hidden');
        document.getElementById('booking-step-4').classList.remove('hidden');
        renderMyBookings();
    }, 1500);
}

function viewConfirmedTickets() {
    closeBookingModal();
    closeModal();
    navigateTo('tiket');
    showToast("E-Tiket Berhasil Diterbitkan & Lunas!");
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    const container = document.getElementById('booking-container');
    container.classList.remove('scale-100', 'opacity-100');
    container.classList.add('scale-95', 'opacity-0');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
}

function renderMyBookings() {
    const emptyPanel = document.getElementById('tiket-list-empty');
    const listGrid = document.getElementById('tiket-list-grid');
    const badgeCount = document.getElementById('badge-tiket-count');

    if (!currentUser) {
        if (emptyPanel) emptyPanel.classList.remove('hidden');
        if (listGrid) listGrid.classList.add('hidden');
        if (badgeCount) badgeCount.classList.add('hidden');
        return;
    }

    const myBookings = bookingDatabase.filter(b => b.username === currentUser.username);
    
    if (myBookings.length === 0) {
        if (emptyPanel) emptyPanel.classList.remove('hidden');
        if (listGrid) listGrid.classList.add('hidden');
        if (badgeCount) badgeCount.classList.add('hidden');
        return;
    }

    if (badgeCount) {
        badgeCount.innerText = myBookings.length;
        badgeCount.classList.remove('hidden');
    }

    if (emptyPanel) emptyPanel.classList.add('hidden');
    if (listGrid) {
        listGrid.classList.remove('hidden');
        listGrid.innerHTML = '';
    }

    myBookings.forEach(b => {
        const item = document.createElement('div');
        item.className = "bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md p-6 flex flex-col sm:flex-row gap-5 items-center relative";
        const totalFormatted = b.total === 0 ? "Gratis" : `Rp ${b.total.toLocaleString('id-ID')}`;

        item.innerHTML = `
            <div class="flex flex-col items-center bg-gray-50 p-3 rounded-2xl border border-dashed border-gray-200 shrink-0 text-center">
                <div class="w-24 h-24 bg-white p-1 rounded-xl shadow-inner border border-gray-100 flex items-center justify-center">
                    <svg class="w-full h-full text-bali-primary" viewBox="0 0 100 100">
                        <rect x="5" y="5" width="25" height="25" fill="currentColor"/>
                        <rect x="10" y="10" width="15" height="15" fill="white"/>
                        <rect x="70" y="5" width="25" height="25" fill="currentColor"/>
                        <rect x="75" y="10" width="15" height="15" fill="white"/>
                        <rect x="5" y="70" width="25" height="25" fill="currentColor"/>
                        <rect x="10" y="75" width="15" height="15" fill="white"/>
                        <rect x="40" y="40" width="20" height="20" fill="currentColor"/>
                        <rect x="40" y="10" width="5" height="15" fill="currentColor"/>
                        <rect x="50" y="20" width="10" height="5" fill="currentColor"/>
                        <rect x="15" y="45" width="10" height="10" fill="currentColor"/>
                        <rect x="70" y="45" width="15" height="5" fill="currentColor"/>
                        <rect x="75" y="75" width="15" height="15" fill="currentColor"/>
                    </svg>
                </div>
                <span class="font-mono text-[10px] font-extrabold text-gray-700 mt-2 block tracking-wider">${b.code}</span>
            </div>

            <div class="flex-grow min-w-0 w-full">
                <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold rounded-full uppercase tracking-wider">${b.paymentStatus}</span>
                    <span class="text-[10px] text-gray-400 font-bold">${b.date}</span>
                </div>
                <h4 class="font-extrabold text-base text-gray-900 mt-2 truncate">${b.destName}</h4>
                <p class="text-xs text-gray-500 mt-0.5"><i class="fa-solid fa-map-marker-alt"></i> Kabupaten ${b.location}</p>
                <p class="text-[9px] text-gray-400 mt-1">Invoice: ${b.invoiceNumber} | Metoda: ${b.paymentMethod}</p>
                
                <div class="flex items-center justify-between border-t pt-3 mt-3 text-xs">
                    <span class="text-gray-500 font-medium">Jumlah: <strong class="text-gray-800">${b.qty} Orang</strong></span>
                    <span class="text-bali-accent font-extrabold text-sm">${totalFormatted}</span>
                </div>
            </div>
        `;
        if (listGrid) listGrid.appendChild(item);
    });
}

function showDetailsFromId(id) {
    const place = destinasiData.find(item => item.id === id);
    if (!place) return;

    document.getElementById('modal-img').src = place.img;
    document.getElementById('modal-title').innerText = place.name;
    document.getElementById('modal-category').innerText = place.category;
    document.getElementById('modal-desc').innerText = place.desc;
    document.getElementById('modal-location').innerText = `Kabupaten ${place.location}, Bali`;
    document.getElementById('modal-distance').innerText = place.distance;
    document.getElementById('modal-coords').innerText = `${place.lat.toFixed(6)}, ${place.lon.toFixed(6)}`;

    document.getElementById('modal-category').style.backgroundColor = getMarkerColorClass(place.category);
    document.getElementById('booking-dest-id').value = place.id;

    const avgRating = calculateAverageRating(place.reviews);
    document.getElementById('modal-avg-rating-label').innerText = avgRating;
    document.getElementById('modal-review-count-label').innerText = place.reviews.length;
    renderReviews(place);
    setFormReviewRating(0);

    document.getElementById('modal-map-btn').onclick = () => {
        closeModal();
        navigateTo('peta');
        setTimeout(() => {
            map.setView([place.lat, place.lon], 14, { animate: true, duration: 1.5 });
            if (markersGroup[place.id]) {
                markersGroup[place.id].openPopup();
            }
        }, 400);
    };

    document.getElementById('modal-booking-btn').onclick = () => {
        openBookingModal(place);
    };

    const modal = document.getElementById('detail-modal');
    const container = document.getElementById('modal-container');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    setTimeout(() => {
        container.classList.remove('scale-95', 'opacity-0');
        container.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('detail-modal');
    const container = document.getElementById('modal-container');
    container.classList.remove('scale-100', 'opacity-100');
    container.classList.add('scale-95', 'opacity-0');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
}

function showToast(message) {
    const oldToast = document.getElementById('app-toast');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = "fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-bali-dark text-white px-5 py-3 rounded-xl shadow-2xl text-xs font-bold z-[10000] border border-emerald-800 flex items-center gap-2 transition-all duration-300 opacity-0 translate-y-2";
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 text-sm"></i> ${message}`;
    
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('opacity-0', 'translate-y-2');
        toast.classList.add('opacity-100', 'translate-y-0');
    }, 50);

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}
function showPaymentDetail() {

    const metode = document.querySelector('input[name="payment-method"]:checked');

    if (!metode) {
        document.getElementById("payment-detail").classList.add("hidden");
        return;
    }

    document.getElementById("payment-detail").classList.remove("hidden");

    document.getElementById("payment-qris").classList.add("hidden");
    document.getElementById("payment-mandiri").classList.add("hidden");
    document.getElementById("payment-bca").classList.add("hidden");

    if (metode.value === "QRIS (Gopay/OVO)") {

        document.getElementById("payment-qris").classList.remove("hidden");

    }

    else if (metode.value === "Mandiri VA") {

        document.getElementById("payment-mandiri").classList.remove("hidden");

    }

    else if (metode.value === "BCA VA") {

        document.getElementById("payment-bca").classList.remove("hidden");

    }

}
window.onload = function() {

    renderDestinasiCatalog(destinasiData);
    updateAuthUI();
    navigateTo('home');


};