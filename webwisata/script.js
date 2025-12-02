const wisataList = [
    { id: 1, nama: "Gunung Egon", lokasi: "Sikka, Flores", kategori: "gunung", img: "img/gunung-egon_169.jpeg", deskripsi: "Gunung indah di Flores." },
    { id: 2, nama: "Pantai Nihiwatu", lokasi: "Sumba Barat", kategori: "pantai", img: "img/nihiwatu-resort-sumba.jpg", deskripsi: "Pantai eksotis terkenal." },
    { id: 3, nama: "Pantai Walakiri", lokasi: "Sumba Timur", kategori: "pantai", img: "img/walakirisumba.jpg", deskripsi: "Pantai sunset unik." },
    { id: 4, nama: "Kampung Adat Praijing", lokasi: "Sumba Barat", kategori: "budaya", img: "img/k_a_praijing.jpg", deskripsi: "Desa adat tradisional." },
    { id: 5, nama: "Kampung Adat Waerebo", lokasi: "Manggarai", kategori: "budaya", img: "img/k_a_waerebo.jpg", deskripsi: "Desa adat di pegunungan." },
    { id: 6, nama: "Benteng Concordia", lokasi: "Kupang", kategori: "sejarah", img: "img/fort-concordia.jpg", deskripsi: "Benteng tua peninggalan kolonial." },
    {id: 7, nama: "Taman Nasional Komodo", lokasi: "Pulau Komodo", kategori: "pantai", img: "img/komodo.jpg", deskripsi: "Habitat asli komodo, hewan purba terbesar di dunia." },
    {id: 8, nama: "Labuan Bajo", lokasi: "Pulau Komodo", kategori: "pantai", img: "img/labuanbajobanner.webp", deskripsi: "Labuan Bajo adalah pintu gerbang utama menuju Taman Nasional Komodo dan destinasi wisata populer di Flores."}
];

const container = document.getElementById("cardContainer");

function loadCards(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `<p class="not-found">Wisata tidak ditemukan</p>`;
        return;
    }

    list.forEach(w => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${w.img}">
            <h3>${w.nama}</h3>
            <p>${w.lokasi}</p>

            <button class="detail-btn" onclick="lihatDetail(${w.id})">Detail</button>
            <button class="fav-card-btn" onclick="addFavorite(${w.id})">❤ Favorit</button>
        `;
        container.appendChild(card);
    });
}

loadCards(wisataList);

function lihatDetail(id) {
    window.location.href = `detail.html?id=${id}`;
}

function addFavorite(id) {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!fav.includes(id)) {
        fav.push(id);
        localStorage.setItem("favorites", JSON.stringify(fav));
        alert("Ditambahkan ke Favorit!");
    }
}

document.getElementById("searchInput").addEventListener("input", function () {
    const text = this.value.toLowerCase();
    const filtered = wisataList.filter(w => w.nama.toLowerCase().includes(text));
    loadCards(filtered);
});

document.getElementById("kategoriSelect").addEventListener("change", function () {
    const kat = this.value;
    if (kat === "all") {
        loadCards(wisataList);
    } else {
        loadCards(wisataList.filter(w => w.kategori === kat));
    }
});

function goFavorit() {
    window.location.href = "favorite.html";
}

function goContact() {
    window.location.href = "contact.html";
}
function displayDestinations(destinationsArray) {
    destinationsContainer.innerHTML = '';
    
    if (destinationsArray.length === 0) {
        destinationsContainer.innerHTML = `
            <div class="not-found">
                <i class="fas fa-search"></i>
                <h3>Wisata tidak ditemukan</h3>
                <p>Coba kata kunci lain atau pilih kategori yang berbeda</p>
            </div>
        `;
        return;
    }
    
    destinationsArray.forEach((destination, index) => {
        const isFavorited = favorites.some(fav => fav.id === destination.id);
        
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.dataset.category = destination.category;
        
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}">
            <h3>${destination.name}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${destination.location}</p>
            <p>${destination.description.substring(0, 80)}...</p>
            <button class="detail-btn" data-id="${destination.id}">Detail</button>
            <button class="fav-card-btn ${isFavorited ? 'active' : ''}" data-id="${destination.id}">
                ${isFavorited ? 'Favorit ✓' : 'Favorit'}
            </button>
        `;
        
        destinationsContainer.appendChild(card);
        
        card.querySelector('.detail-btn').addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            window.location.href = `detail.html?id=${id}`;
        });
        
        card.querySelector('.fav-card-btn').addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            toggleFavorite(id);
            
            const isFavorited = favorites.some(fav => fav.id === id);
            if (isFavorited) {
                this.classList.add('active');
                this.textContent = 'Favorit ✓';
            } else {
                this.classList.remove('active');
                this.textContent = 'Favorit';
            }
        });
    });
}

function toggleFavorite(id) {
    const destination = destinations.find(dest => dest.id === id);
    
    const index = favorites.findIndex(fav => fav.id === id);
    
    if (index === -1) {
        favorites.push(destination);
        showNotification(`"${destination.name}" ditambahkan ke favorit`);
    } else {
        favorites.splice(index, 1);
        showNotification(`"${destination.name}" dihapus dari favorit`);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function showNotification(message) {
    const notification = document.createElement('div');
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
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            document.body.removeChild(notification);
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