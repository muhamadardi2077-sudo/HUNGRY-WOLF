// ========================================
// DASHBOARD SISWA
// ========================================

// Dummy Data Siswa
const siswaData = {
    nama: "Wildan Maulana",
    nisn: "0012345678",
    kelas: "XII RPL 2",
    waliKelas: "Bu Siti Nurjanah, S.Pd",
    foto: "https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=200",
    absensi: {
        hadir: 18,
        sakit: 1,
        izin: 1,
        alpha: 0,
    },
    pelanggaran: [], 
};

// Init
document.addEventListener("DOMContentLoaded", function () {
    loadSiswaData();
    createAbsensiChart();
    loadPelanggaran();
    animateNumbers();
});

// Load Data Siswa
function loadSiswaData() {
    document.getElementById("namaSiswa").textContent = siswaData.nama;
    document.getElementById("nisnSiswa").textContent = siswaData.nisn;
    document.getElementById("kelasSiswa").textContent = siswaData.kelas;
    document.getElementById("namaLengkap").textContent = siswaData.nama;
    document.getElementById("nisn").textContent = siswaData.nisn;
    document.getElementById("kelas").textContent = siswaData.kelas;
    document.getElementById("waliKelas").textContent = siswaData.waliKelas;
    document.getElementById("fotoSiswa").src = siswaData.foto;
}

// Animate Numbers
function animateNumbers() {
    animateCounter("totalHadir", siswaData.absensi.hadir, " hari");
    animateCounter("totalSakit", siswaData.absensi.sakit, " hari");
    animateCounter("totalIzin", siswaData.absensi.izin, " hari");
    animateCounter("totalAlpha", siswaData.absensi.alpha, " hari");
}

function animateCounter(id, target, suffix = "") {
    const el = document.getElementById(id);
    const duration = 1000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// Create Chart
function createAbsensiChart() {
    const ctx = document.getElementById("absensiChart").getContext("2d");

    // Data dummy untuk grafik (20 hari terakhir)
    const labels = [];
    const hadirData = [];
    const sakitData = [];
    const izinData = [];
    const alphaData = [];

    // Generate 20 hari data
    for (let i = 20; i >= 1; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.getDate() + " Feb");

        // Random data (mostly hadir)
        const rand = Math.random();
        if (rand > 0.15) {
            hadirData.push(1);
            sakitData.push(0);
            izinData.push(0);
            alphaData.push(0);
        } else if (rand > 0.1) {
            hadirData.push(0);
            sakitData.push(1);
            izinData.push(0);
            alphaData.push(0);
        } else {
            hadirData.push(0);
            sakitData.push(0);
            izinData.push(1);
            alphaData.push(0);
        }
    }

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Hadir",
                    data: hadirData,
                    backgroundColor: "#10b981",
                    borderColor: "#059669",
                    borderWidth: 1,
                },
                {
                    label: "Sakit",
                    data: sakitData,
                    backgroundColor: "#f59e0b",
                    borderColor: "#d97706",
                    borderWidth: 1,
                },
                {
                    label: "Izin",
                    data: izinData,
                    backgroundColor: "#3b82f6",
                    borderColor: "#1e40af",
                    borderWidth: 1,
                },
                {
                    label: "Alpha",
                    data: alphaData,
                    backgroundColor: "#ef4444",
                    borderColor: "#dc2626",
                    borderWidth: 1,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false,
                    },
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    max: 1,
                    ticks: {
                        stepSize: 1,
                        callback: function (value) {
                            return value === 1 ? "Hadir" : "";
                        },
                    },
                },
            },
            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                    },
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            if (context.parsed.y === 1) {
                                return context.dataset.label;
                            }
                            return "";
                        },
                    },
                },
            },
        },
    });
}

// Load Pelanggaran
function loadPelanggaran() {
    const container = document.getElementById("pelanggaranContent");

    if (siswaData.pelanggaran.length === 0) {
        // Tidak ada pelanggaran
        container.innerHTML = `
            <div class="no-violation">
                <i class="fas fa-check-circle"></i>
                <h4>Tidak Ada Pelanggaran</h4>
                <p>Terus pertahankan perilaku baikmu!</p>
            </div>
        `;
    } else {
        // Ada pelanggaran
        container.innerHTML = siswaData.pelanggaran
            .map(
                (p) => `
            <div class="violation-item">
                <div class="violation-header">
                    <span class="violation-date">${p.tanggal}</span>
                    <span class="violation-poin ${p.kategori.toLowerCase()}">${p.poin} Poin</span>
                </div>
                <h4>${p.jenis}</h4>
                <p>${p.keterangan}</p>
            </div>
        `,
            )
            .join("");
    }
}

// Filter Bulan (untuk chart - bisa dikembangkan nanti)
document.getElementById("filterBulan")?.addEventListener("change", function () {
    // Nanti bisa load data bulan yang dipilih
    console.log("Filter bulan:", this.value);
});

