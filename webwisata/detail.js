const wisataList = [
    {
        id: 1,
        nama: "Gunung Egon",
        lokasi: "Gunung Egon terletak di Kabupaten Sikka, Pulau Flores, Provinsi Nusa Tenggara Timur (NTT), Indonesia.",
        img: "img/gunung-egon_169.jpeg",
        deskripsi: "Gunung Egon adalah gunung berapi aktif yang memiliki kawah luas dengan pemandangan indah dan khas sulfur. Gunung ini dikenal sebagai tujuan pendakian dengan jalur yang tidak terlalu panjang, sehingga cocok bagi pendaki pemula maupun yang ingin menikmati panorama alam khas Flores. Ketika mencapai puncak, pendaki dapat melihat pemandangan hamparan laut dan perbukitan sekitar Pulau Flores.",
        kategori: "gunung"
    },
    {
        id: 2,
        nama: "Pantai Nihiwatu",
        lokasi: "Pantai Nihiwatu terletak di Sumba Barat, Nusa Tenggara Timur, Indonesia.",
        img: "img/nihiwatu-resort-sumba.jpg",
        deskripsi: "Pantai Nihiwatu adalah salah satu pantai terindah di Pulau Sumba, Nusa Tenggara Timur. Pantai ini terkenal karena pasirnya yang lembut, air laut yang jernih, dan ombak besar yang menjadi favorit para peselancar dunia. Suasana di Pantai Nihiwatu masih sangat alami dan tenang, cocok untuk bersantai atau menikmati matahari terbenam yang indah. Di sekitar pantai juga terdapat resort eksklusif yang pernah dinobatkan sebagai salah satu resort terbaik di dunia.",
        kategori: "pantai"
    },
    {
        id: 3,
        nama: "Pantai Walakiri",
        lokasi: "Pantai Walakiri terletak di Sumba Timur, Nusa Tenggara Timur, Indonesia.",
        img: "img/walakirisumba.jpg",
        deskripsi: "Pantai Walakiri adalah pantai yang terkenal dengan pohon mangrove 'tarian'-nya yang unik dan fotogenik, terutama saat matahari terbenam. Airnya tenang dan dangkal sehingga nyaman untuk bermain di tepi pantai. Pasir putih lembut dan suasana yang tenang membuat Pantai Walakiri menjadi tempat favorit untuk menikmati sunset yang indah dengan siluet pohon mangrove yang khas.",
        kategori: "pantai"
    },
    {
        id: 4,
        nama: "Kampung Adat Praijing",
        lokasi: "Kampung Adat Praijing terletak di Desa Tebara, Kecamatan Waikabubak, Sumba Barat, Nusa Tenggara Timur",
        img: "img/k_a_praijing.jpg",
        deskripsi: "Kampung Adat Praijing adalah kampung tradisional di Sumba yang terkenal dengan rumah adat beratap tinggi berbentuk kerucut. Rumah-rumahnya berjejer rapi di atas bukit, menciptakan pemandangan yang khas dan indah. Masyarakat setempat masih menjaga tradisi leluhur dan budaya tenun ikat.",
        kategori: "budaya"
    },
    {
        id: 5,
        nama: "Kampung Adat Waerebo",
        lokasi: "Kampung Adat Waerebo terletak di Manggarai, Flores, Nusa Tenggara Timur, Indonesia.",
        img: "img/k_a_waerebo.jpg",
        deskripsi: "Kampung Adat Wae Rebo dikenal sebagai 'desa di atas awan' karena berada di pegunungan. Kampung ini memiliki tujuh rumah adat berbentuk kerucut yang disebut Mbaru Niang. Suasananya sangat tenang dan asri, cocok untuk merasakan kehidupan masyarakat adat Manggarai yang sederhana",
        kategori: "budaya"
    },
    {
        id: 6,
        nama: "Benteng Concordia",
        lokasi: "Benteng Concordia terletak di Kota Kupang, Nusa Tenggara Timur, Indonesia.",
        img: "img/fort-concordia.jpg",
        deskripsi: "Benteng Concordia adalah salah satu situs bersejarah di Kota Kupang, Nusa Tenggara Timur. Benteng ini dibangun pada masa kolonial sebagai pusat pertahanan dan masih menyimpan jejak arsitektur klasik yang kokoh. Dari area benteng, pengunjung bisa menikmati pemandangan laut dan suasana kota Kupang dari ketinggian. Walau tidak sebanyak dulu, beberapa bagian bangunan masih terjaga dan menjadi spot favorit untuk berfoto maupun belajar sejarah. Benteng Concordia cocok untuk kamu yang ingin menikmati wisata edukasi sambil merasakan atmosfer masa lampau yang tenang dan menarik.",
        kategori: "sejarah"
    },
    {
        id: 7,
        nama: "Taman Nasional Komodo",
        lokasi: "Taman Nasional Komodo terletak di Kepulauan Komodo, Nusa Tenggara Timur, Indonesia.",
        img: "img/komodo.jpg",
        deskripsi: "Taman Nasional Komodo adalah habitat asli komodo, hewan purba terbesar di dunia. Selain komodo, taman ini juga menawarkan pemandangan alam yang menakjubkan, termasuk pantai berpasir putih, perairan jernih, dan bukit-bukit hijau. Pengunjung dapat melakukan trekking untuk melihat komodo di habitat aslinya, snorkeling di perairan sekitar, serta menikmati keindahan alam yang masih alami.",
        kategori: "pantai"
    },
    {
        id: 8,
        nama: "Labuan Bajo",
        lokasi: "Labuan Bajo terletak di Pulau Flores, Nusa Tenggara Timur, Indonesia.",
        img: "img/labuanbajobanner.webp",
        deskripsi: "Labuan Bajo adalah pintu gerbang utama menuju Taman Nasional Komodo dan destinasi wisata populer di Flores. Kota kecil ini menawarkan pemandangan laut yang indah, pelabuhan yang ramai, serta berbagai pilihan akomodasi dan restoran. Dari Labuan Bajo, pengunjung dapat dengan mudah mengakses pulau-pulau sekitar, melakukan snorkeling, diving, serta menikmati keindahan matahari terbenam di pantai-pantai sekitar.",
        kategori: "pantai"
    }
];

const urlParams = new URLSearchParams(window.location.search);
const wisataID = parseInt(urlParams.get("id"));
const data = wisataList.find(w => w.id === wisataID);

const container = document.getElementById('detail-container');

if (data) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const isFavorited = favorites.some(fav => fav.id === wisataID);
    
    const detailHTML = `
        <img src="${data.img}" alt="${data.nama}" class="detail-img">
        <div class="detail-content">
            <h1 class="detail-title">${data.nama}</h1>
            <div class="detail-location">
                <i class="fas fa-map-marker-alt"></i> ${data.lokasi}
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-info-circle"></i> Mengenal ${data.nama}</h3>
                <p>${data.deskripsi}</p>
            </div>
           
        </div>
    `;
    
    container.innerHTML = detailHTML;
    
    const favoriteBtn = document.getElementById('favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const destination = wisataList.find(w => w.id === id);
            
            if (!destination) return;
            
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            const index = favorites.findIndex(fav => fav.id === id);
            
            if (index === -1) {
                favorites.push(destination);
                this.classList.add('active');
                this.innerHTML = '<i class="fas fa-heart"></i> Hapus dari Favorit';
                showNotification(`${data.nama} ditambahkan ke favorit`);
            } else {
                favorites.splice(index, 1);
                this.classList.remove('active');
                this.innerHTML = '<i class="fas fa-heart"></i> Tambahkan ke Favorit';
                showNotification(`${data.nama} dihapus dari favorit`);
            }
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    }
} else {
    container.innerHTML = `
        <div class="not-found">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Data wisata tidak ditemukan</h3>
            <p>Silakan kembali ke halaman beranda untuk memilih destinasi wisata</p>
            <a href="index.html" class="back-button" style="margin-top: 20px; display: inline-block;">
                <i class="fas fa-home"></i> Kembali ke Beranda
            </a>
        </div>
    `;
}

function showNotification(message) {
    let existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #C69AF9;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);