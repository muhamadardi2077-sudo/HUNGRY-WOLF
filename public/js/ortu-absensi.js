// ========================================
// ABSENSI SISWA
// ========================================

// Dummy Data
const absensiData = [
    {
        id: 1,
        tanggal: "2026-02-14",
        hari: "Jumat",
        status: "Hadir",
        waktu: "07:15 WIB",
        keterangan: "-",
    },
    {
        id: 2,
        tanggal: "2026-02-13",
        hari: "Kamis",
        status: "Hadir",
        waktu: "07:10 WIB",
        keterangan: "-",
    },
    {
        id: 3,
        tanggal: "2026-02-12",
        hari: "Rabu",
        status: "Sakit",
        waktu: "-",
        keterangan: "Demam",
    },
    {
        id: 4,
        tanggal: "2026-02-11",
        hari: "Selasa",
        status: "Hadir",
        waktu: "07:20 WIB",
        keterangan: "-",
    },
    {
        id: 5,
        tanggal: "2026-02-10",
        hari: "Senin",
        status: "Hadir",
        waktu: "07:05 WIB",
        keterangan: "-",
    },
    {
        id: 6,
        tanggal: "2026-02-07",
        hari: "Jumat",
        status: "Hadir",
        waktu: "07:18 WIB",
        keterangan: "-",
    },
    {
        id: 7,
        tanggal: "2026-02-06",
        hari: "Kamis",
        status: "Hadir",
        waktu: "07:12 WIB",
        keterangan: "-",
    },
    {
        id: 8,
        tanggal: "2026-02-05",
        hari: "Rabu",
        status: "Izin",
        waktu: "-",
        keterangan: "Keperluan keluarga",
    },
    {
        id: 9,
        tanggal: "2026-02-04",
        hari: "Selasa",
        status: "Hadir",
        waktu: "07:25 WIB",
        keterangan: "-",
    },
    {
        id: 10,
        tanggal: "2026-02-03",
        hari: "Senin",
        status: "Hadir",
        waktu: "07:08 WIB",
        keterangan: "-",
    },
    {
        id: 11,
        tanggal: "2026-01-31",
        hari: "Jumat",
        status: "Hadir",
        waktu: "07:15 WIB",
        keterangan: "-",
    },
    {
        id: 12,
        tanggal: "2026-01-30",
        hari: "Kamis",
        status: "Hadir",
        waktu: "07:22 WIB",
        keterangan: "-",
    },
    {
        id: 13,
        tanggal: "2026-01-29",
        hari: "Rabu",
        status: "Hadir",
        waktu: "07:10 WIB",
        keterangan: "-",
    },
    {
        id: 14,
        tanggal: "2026-01-28",
        hari: "Selasa",
        status: "Hadir",
        waktu: "07:17 WIB",
        keterangan: "-",
    },
    {
        id: 15,
        tanggal: "2026-01-27",
        hari: "Senin",
        status: "Hadir",
        waktu: "07:05 WIB",
        keterangan: "-",
    },
    {
        id: 16,
        tanggal: "2026-01-24",
        hari: "Jumat",
        status: "Hadir",
        waktu: "07:20 WIB",
        keterangan: "-",
    },
    {
        id: 17,
        tanggal: "2026-01-23",
        hari: "Kamis",
        status: "Hadir",
        waktu: "07:14 WIB",
        keterangan: "-",
    },
    {
        id: 18,
        tanggal: "2026-01-22",
        hari: "Rabu",
        status: "Hadir",
        waktu: "07:18 WIB",
        keterangan: "-",
    },
    {
        id: 19,
        tanggal: "2026-01-21",
        hari: "Selasa",
        status: "Hadir",
        waktu: "07:11 WIB",
        keterangan: "-",
    },
    {
        id: 20,
        tanggal: "2026-01-20",
        hari: "Senin",
        status: "Hadir",
        waktu: "07:08 WIB",
        keterangan: "-",
    },
];

let filteredData = [...absensiData];
let currentPage = 1;
let itemsPerPage = 10;

// Init
document.addEventListener("DOMContentLoaded", function () {
    loadRekap();
    createChart();
    renderTable();
    renderPagination();

    // Event Listeners
    document
        .getElementById("searchInput")
        .addEventListener("input", handleSearch);
    document
        .getElementById("filterStatus")
        .addEventListener("change", handleFilter);
    document
        .getElementById("btnFilter")
        .addEventListener("click", handleFilterPeriode);
});

// Load Rekap
function loadRekap() {
    const hadir = absensiData.filter((a) => a.status === "Hadir").length;
    const sakit = absensiData.filter((a) => a.status === "Sakit").length;
    const izin = absensiData.filter((a) => a.status === "Izin").length;
    const alpha = absensiData.filter((a) => a.status === "Alpha").length;
    const total = absensiData.length;

    animateNumber("rekapHadir", hadir);
    animateNumber("rekapSakit", sakit);
    animateNumber("rekapIzin", izin);
    animateNumber("rekapAlpha", alpha);
    animateNumber("rekapTotal", total);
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

// Create Chart
function createChart() {
    const ctx = document.getElementById("absensiChart").getContext("2d");

    // Count status per week
    const labels = ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"];
    const hadirData = [5, 5, 4, 4];
    const sakitData = [0, 0, 1, 0];
    const izinData = [0, 0, 0, 1];
    const alphaData = [0, 0, 0, 0];

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Hadir",
                    data: hadirData,
                    backgroundColor: "#10b981",
                    borderRadius: 8,
                },
                {
                    label: "Sakit",
                    data: sakitData,
                    backgroundColor: "#f59e0b",
                    borderRadius: 8,
                },
                {
                    label: "Izin",
                    data: izinData,
                    backgroundColor: "#3b82f6",
                    borderRadius: 8,
                },
                {
                    label: "Alpha",
                    data: alphaData,
                    backgroundColor: "#ef4444",
                    borderRadius: 8,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true,
                    grid: { display: false },
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    max: 5,
                    ticks: { stepSize: 1 },
                },
            },
            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                    },
                },
            },
        },
    });
}

// Render Table
function renderTable() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const data = filteredData.slice(start, end);

    const tbody = document.getElementById("tableBody");

    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; display: block; margin-bottom: 10px;"></i>
                    Data tidak ditemukan
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = data
        .map(
            (a, i) => `
        <tr>
            <td>${start + i + 1}</td>
            <td>${formatTanggal(a.tanggal)}</td>
            <td>${a.hari}</td>
            <td><span class="badge ${getBadgeClass(a.status)}">
                <i class="${getIcon(a.status)}"></i> ${a.status}
            </span></td>
            <td>${a.waktu}</td>
            <td>${a.keterangan}</td>
        </tr>
    `,
        )
        .join("");
}

// Format Tanggal
function formatTanggal(tanggal) {
    const date = new Date(tanggal);
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("id-ID", options);
}

// Get Badge Class
function getBadgeClass(status) {
    const classes = {
        Hadir: "badge-hadir",
        Sakit: "badge-sakit",
        Izin: "badge-izin",
        Alpha: "badge-alpha",
    };
    return classes[status] || "badge-hadir";
}

// Get Icon
function getIcon(status) {
    const icons = {
        Hadir: "fas fa-check",
        Sakit: "fas fa-notes-medical",
        Izin: "fas fa-file-alt",
        Alpha: "fas fa-times",
    };
    return icons[status] || "fas fa-check";
}

// Render Pagination
function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pg = document.getElementById("pagination");

    if (totalPages <= 1) {
        pg.innerHTML = "";
        return;
    }

    let html = `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        html += `<button onclick="changePage(${i})" class="${i === currentPage ? "active" : ""}">${i}</button>`;
    }

    html += `
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;

    pg.innerHTML = html;
}

// Change Page
function changePage(page) {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderTable();
    renderPagination();
}

// Search
function handleSearch() {
    const term = document.getElementById("searchInput").value.toLowerCase();
    const status = document.getElementById("filterStatus").value;

    filteredData = absensiData.filter((a) => {
        const matchTerm =
            a.tanggal.includes(term) || a.hari.toLowerCase().includes(term);
        const matchStatus = !status || a.status === status;
        return matchTerm && matchStatus;
    });

    currentPage = 1;
    renderTable();
    renderPagination();
}

// Filter
function handleFilter() {
    handleSearch();
}

// Filter Periode
function handleFilterPeriode() {
    const periode = document.getElementById("filterPeriode").value;
    const bulan = document.getElementById("filterBulan").value;

    console.log("Filter periode:", periode, bulan);
    // Nanti bisa load data dari server berdasarkan periode
    alert("Filter berhasil! (Fitur ini akan aktif setelah connect ke backend)");
}
