// ========================================
// PELANGGARAN SISWA
// ========================================

// Dummy Data - Siswa yang BAIK (tidak ada pelanggaran)
// Ubah jadi array kosong untuk siswa yang baik
let pelanggaranData = [];

// Atau kalau mau test dengan data pelanggaran, uncomment ini:
/*
let pelanggaranData = [
    {
        id: 1,
        tanggal: '2026-02-10',
        waktu: '07:35 WIB',
        kategori: 'Ringan',
        jenis: 'Terlambat Masuk Sekolah',
        poin: 10,
        sanksi: 'Peringatan lisan',
        keterangan: 'Terlambat 15 menit tanpa keterangan',
        dicatatOleh: 'Bu Siti Nurjanah, S.Pd'
    },
    {
        id: 2,
        tanggal: '2026-01-25',
        waktu: '10:00 WIB',
        kategori: 'Ringan',
        jenis: 'Tidak Mengerjakan PR',
        poin: 15,
        sanksi: 'Peringatan tertulis',
        keterangan: 'Tidak mengerjakan PR Matematika',
        dicatatOleh: 'Pak Ahmad Budiman, S.Pd'
    }
];
*/

let filteredData = [...pelanggaranData];

// Init
document.addEventListener("DOMContentLoaded", function () {
    loadPoinSummary();
    loadStatusCard();
    renderPelanggaran();

    // Event Listeners
    document
        .getElementById("filterKategori")
        .addEventListener("change", handleFilter);
    document
        .getElementById("filterBulan")
        .addEventListener("change", handleFilter);
    document
        .getElementById("searchInput")
        .addEventListener("input", handleFilter);
});

// Load Poin Summary
function loadPoinSummary() {
    const totalPoin = pelanggaranData.reduce((sum, p) => sum + p.poin, 0);
    const ringan = pelanggaranData.filter(
        (p) => p.kategori === "Ringan",
    ).length;
    const sedang = pelanggaranData.filter(
        (p) => p.kategori === "Sedang",
    ).length;
    const berat = pelanggaranData.filter((p) => p.kategori === "Berat").length;

    // Animate numbers
    animateNumber("totalPoin", totalPoin);
    animateNumber("jumlahRingan", ringan);
    animateNumber("jumlahSedang", sedang);
    animateNumber("jumlahBerat", berat);

    // Status poin
    const statusEl = document.getElementById("poinStatus");
    let statusText = "";
    let statusClass = "";

    if (totalPoin === 0) {
        statusText = "Status: Baik - Tidak ada pelanggaran";
        statusClass = "status-baik-text";
    } else if (totalPoin <= 50) {
        statusText = "Status: Peringatan Ringan";
        statusClass = "status-peringatan-text";
    } else if (totalPoin <= 100) {
        statusText = "Status: Peringatan Serius";
        statusClass = "status-bahaya-text";
    } else {
        statusText = "Status: Sangat Berbahaya";
        statusClass = "status-bahaya-text";
    }

    statusEl.textContent = statusText;
    statusEl.className = "poin-status " + statusClass;
}

// Load Status Card
function loadStatusCard() {
    const totalPoin = pelanggaranData.reduce((sum, p) => sum + p.poin, 0);
    const container = document.getElementById("statusCard");

    if (totalPoin === 0) {
        container.className = "status-card status-baik";
        container.innerHTML = `
            <div class="status-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="status-content">
                <h3>🎉 Selamat! Anda adalah siswa yang baik!</h3>
                <p>Tidak ada catatan pelanggaran. Terus pertahankan perilaku baik Anda di sekolah. Jadilah teladan bagi teman-teman yang lain!</p>
            </div>
        `;
    } else if (totalPoin <= 50) {
        container.className = "status-card status-peringatan";
        container.innerHTML = `
            <div class="status-icon">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="status-content">
                <h3>⚠️ Peringatan Ringan</h3>
                <p>Anda memiliki ${totalPoin} poin pelanggaran. Perbaiki perilaku Anda agar tidak bertambah. Konsultasi dengan guru BK jika diperlukan.</p>
            </div>
        `;
    } else {
        container.className = "status-card status-bahaya";
        container.innerHTML = `
            <div class="status-icon">
                <i class="fas fa-times-circle"></i>
            </div>
            <div class="status-content">
                <h3>🚨 Status Berbahaya</h3>
                <p>Anda memiliki ${totalPoin} poin pelanggaran. Segera perbaiki perilaku Anda! Orang tua akan dipanggil dan Anda berisiko mendapat sanksi berat.</p>
            </div>
        `;
    }
}

// Animate Number
function animateNumber(id, target) {
    const el = document.getElementById(id);
    const duration = 1000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, 16);
}

// Render Pelanggaran
function renderPelanggaran() {
    const container = document.getElementById("pelanggaranContainer");

    if (filteredData.length === 0) {
        container.innerHTML = `
            <div class="no-data">
                <i class="fas fa-check-circle"></i>
                <h3>Tidak Ada Pelanggaran</h3>
                <p>Anda tidak memiliki catatan pelanggaran. Terus pertahankan perilaku baik Anda!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredData
        .map(
            (p) => `
        <div class="pelanggaran-item ${p.kategori.toLowerCase()}">
            <div class="pelanggaran-header">
                <div class="pelanggaran-title">
                    <h4>${p.jenis}</h4>
                    <div class="pelanggaran-meta">
                        <span><i class="fas fa-calendar"></i> ${formatTanggal(p.tanggal)}</span>
                        <span><i class="fas fa-clock"></i> ${p.waktu}</span>
                        <span><i class="fas fa-user-tie"></i> ${p.dicatatOleh}</span>
                    </div>
                </div>
                <div class="pelanggaran-badges">
                    <span class="kategori-badge badge-${p.kategori.toLowerCase()}">
                        ${p.kategori}
                    </span>
                    <span class="poin-badge">
                        ${p.poin} Poin
                    </span>
                </div>
            </div>
            <div class="pelanggaran-body">
                <p><strong>Keterangan:</strong> ${p.keterangan}</p>
                <div class="sanksi-box">
                    <strong><i class="fas fa-gavel"></i> SANKSI:</strong>
                    <p>${p.sanksi}</p>
                </div>
            </div>
        </div>
    `,
        )
        .join("");
}

// Format Tanggal
function formatTanggal(tanggal) {
    const date = new Date(tanggal);
    const options = { day: "2-digit", month: "long", year: "numeric" };
    return date.toLocaleDateString("id-ID", options);
}

// Handle Filter
function handleFilter() {
    const kategori = document.getElementById("filterKategori").value;
    const bulan = document.getElementById("filterBulan").value;
    const search = document.getElementById("searchInput").value.toLowerCase();

    filteredData = pelanggaranData.filter((p) => {
        const matchKategori = !kategori || p.kategori === kategori;
        const matchBulan = !bulan || p.tanggal.includes(`-${bulan}-`);
        const matchSearch =
            !search ||
            p.jenis.toLowerCase().includes(search) ||
            p.keterangan.toLowerCase().includes(search);

        return matchKategori && matchBulan && matchSearch;
    });

    renderPelanggaran();
}

