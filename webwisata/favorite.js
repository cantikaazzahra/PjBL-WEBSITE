const wisataList = [
    { id: 1, nama: "Gunung Egon", lokasi: "Sikka, Flores", kategori: "gunung", img: "img/gunung-egon_169.jpeg", deskripsi: "Gunung indah di Flores." },
    { id: 2, nama: "Pantai Nihiwatu", lokasi: "Sumba Barat", kategori: "pantai", img: "img/nihiwatu-resort-sumba.jpg", deskripsi: "Pantai eksotis terkenal." },
    { id: 3, nama: "Pantai Walakiri", lokasi: "Sumba Timur", kategori: "pantai", img: "img/walakirisumba.jpg", deskripsi: "Pantai sunset unik." },
    { id: 4, nama: "Kampung Adat Praijing", lokasi: "Sumba Barat", kategori: "budaya", img: "img/k_a_praijing.jpg", deskripsi: "Desa adat tradisional." },
    { id: 5, nama: "Kampung Adat Waerebo", lokasi: "Manggarai", kategori: "budaya", img: "img/k_a_waerebo.jpg", deskripsi: "Desa adat di pegunungan." },
    { id: 6, nama: "Benteng Concordia", lokasi: "Kupang", kategori: "sejarah", img: "img/fort-concordia.jpg", deskripsi: "Benteng tua peninggalan kolonial." }
];

const favContainer = document.getElementById("favContainer");
const emptyMsg = document.getElementById("emptyMsg");
const clearAllBtn = document.getElementById("clearAllBtn");

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function setFavorites(arr) {
    localStorage.setItem("favorites", JSON.stringify(arr));
}

function renderFavorites() {
    const favIds = getFavorites();
    favContainer.innerHTML = "";

    if (!favIds.length) {
        emptyMsg.style.display = "block";
        clearAllBtn.style.display = "none";
        return;
    } else {
        emptyMsg.style.display = "none";
        clearAllBtn.style.display = "inline-block";
    }

    const items = wisataList.filter(w => favIds.includes(w.id));
    items.forEach(w => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${w.img}" alt="${w.nama}">
            <h3>${w.nama}</h3>
            <p>${w.lokasi}</p>

            <div class="card-actions">
                <button class="detail-btn" onclick="goToDetail(${w.id})">Detail</button>
                <button class="remove-btn" onclick="removeFavorite(${w.id})">Hapus</button>
            </div>
        `;

        favContainer.appendChild(card);
    });
}

function goToDetail(id) {
    window.location.href = `detail.html?id=${id}`;
}

function removeFavorite(id) {
    let fav = getFavorites();
    fav = fav.filter(x => x !== id);
    setFavorites(fav);
    renderFavorites();
}

clearAllBtn.addEventListener("click", () => {
    if (!confirm("Kosongkan semua favorit?")) return;
    setFavorites([]);
    renderFavorites();
});

renderFavorites();
