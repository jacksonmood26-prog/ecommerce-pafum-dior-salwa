// Data Katalog Parfum Dior dengan gambar
const katalogParfum = [
    { 
        id: 1, 
        nama: "Sauvage Eau de Parfum", 
        deskripsi: "Aroma maskulin segar yang berpadu dengan kehangatan bergamot dan ambroxan.",
        harga: 2450000, 
        gambar:"images/0.jpg'// Sesuaikan nama file jika tertukar
        ikon: "🧴" 
    },
    { 
        id: 2, 
        nama: "Miss Dior Eau de Parfum", 
        deskripsi: "Kombinasi aroma bunga mawar Grasse yang manis, beludru, dan segar sensual.",
        harga: 2650000, 
        gambar:"images/1.jpg"
        ikon: "🌸" 
    },
    { 
        id: 3, 
        nama: "J'adore Eau de Parfum", 
        deskripsi: "Buket bunga legendaris dengan sentuhan Ylang-ylang, Mawar Damaskus, dan Melati.",
        harga: 2800000, 
        gambar:"images/2.jpg"
        ikon: "✨" 
    },
    { 
        id: 4, 
        nama: "Gris Dior - Privée", 
        deskripsi: "Mahakarya wewangian unisex berkarakter chypre yang ikonik, elegan, dan intens.",
        harga: 5430000, 
        gambar:"images/3.jpg"
        ikon: "🧪" 
    }
];

let keranjangBelanja = [];
let modeKlasikAktif = false;

// Fungsi menampilkan katalog parfum ke halaman web
function tampilkanKatalog() {
    const areaProduk = document.getElementById('productArea');
    areaProduk.innerHTML = katalogParfum.map(parfum => `
        <div class="card">
            <div class="card-img">${parfum.ikon}</div>
            <h4 class="card-title">${parfum.nama}</h4>
            <p class="card-desc">${parfum.deskripsi}</p>
            <p class="card-price">Rp ${parfum.harga.toLocaleString('id-ID')}</p>
            <button class="btn-add" onclick="tambahKeKeranjang(${parfum.id})">Tambahkan</button>
        </div>
    `).join('');
}

// Fungsi memasukkan parfum ke tas belanja
function tambahKeKeranjang(id) {
    const produkDipilih = katalogParfum.find(p => p.id === id);
    keranjangBelanja.push(produkDipilih);
    perbaruiDaftarKeranjang();
}

// Fungsi mengeluarkan parfum dari tas belanja
function hapusDariKeranjang(index) {
    keranjangBelanja.splice(index, 1);
    perbaruiDaftarKeranjang();
}

// Perbarui list belanja dan hitungan total harga
function perbaruiDaftarKeranjang() {
    const elemenList = document.getElementById('cartList');
    const elemenTotal = document.getElementById('totalPrice');

    if (keranjangBelanja.length === 0) {
        elemenList.innerHTML = `<li style="color: var(--text-muted); text-align: center; padding: 20px 0;">Belum ada parfum terpilih</li>`;
        elemenTotal.innerText = "Rp 0";
        return;
    }

    elemenList.innerHTML = keranjangBelanja.map((item, index) => `
        <li class="cart-item">
            <span>${item.nama}</span>
            <span>
                Rp ${item.harga.toLocaleString('id-ID')}
                <button class="btn-del" onclick="hapusDariKeranjang(${index})">&times;</button>
            </span>
        </li>
    `).join('');

    const totalHarga = keranjangBelanja.reduce((jumlah, item) => jumlah + item.harga, 0);
    elemenTotal.innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;
}

// Fungsi mengubah gaya tampilan (Modern Boutique <-> Maison Dior Klasik)
function ubahTema() {
    const wrapper = document.getElementById('mainWrapper');
    const namaToko = document.getElementById('shopName');
    const descToko = document.getElementById('shopDesc');

    modeKlasikAktif = !modeKlasikAktif;

    if (modeKlasikAktif) {
        wrapper.classList.add('classic-mode');
        namaToko.innerText = "MAISON CHRISTIAN DIOR PARIS";
        descToko.innerText = "Parfumeur-Créateur eksklusif Perancis sejak tahun 1947.";
    } else {
        wrapper.classList.remove('classic-mode');
        namaToko.innerText = "Dior Atelier Modern";
        descToko.innerText = "Koleksi wewangian kontemporer nan eksklusif.";
    }
}

// Simulasi tombol checkout
function checkout() {
    if (keranjangBelanja.length === 0) {
        alert("Tas belanja Anda masih kosong!");
        return;
    }
    alert("Pesanan eksklusif Anda telah dicatat. Perwakilan Dior akan segera menghubungi Anda.");
    keranjangBelanja = [];
    perbaruiDaftarKeranjang();
}

// Eksekusi render katalog saat halaman selesai dimuat
tampilkanKatalog();