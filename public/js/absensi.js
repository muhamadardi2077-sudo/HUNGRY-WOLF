// ========================================
// ABSENSI JAVASCRIPT - WITH EXCEL EXPORT
// ========================================

// Sample Data Siswa (dari data siswa)
const dataSiswaAll = [
    {
        id: 1,
        nisn: "0051234567",
        nama: "Wildan Maulana",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=128",
    },
    {
        id: 2,
        nisn: "0051234568",
        nama: "Rofi Ankhanata",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Rofi+Ankhanata&background=ec4899&color=fff&size=128",
    },
    {
        id: 3,
        nisn: "0051234569",
        nama: "Muhamad Ardi Aria Putra",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Muhamad+Ardi&background=10b981&color=fff&size=128",
    },
];

// Data Absensi (array of attendance records)
let dataAbsensi = [];

// Generate sample data for today
function generateSampleData() {
    const today = new Date().toISOString().split("T")[0];
    const statuses = [
        "Hadir",
        "Hadir",
        "Hadir",
        "Hadir",
        "Izin",
        "Sakit",
        "Hadir",
        "Hadir",
    ];
    const times = [
        "07:15",
        "07:20",
        "07:10",
        "07:25",
        "",
        "",
        "07:18",
        "07:22",
    ];
    const keteranganList = [
        "",
        "",
        "",
        "",
        "Keperluan keluarga",
        "Demam tinggi",
        "",
        "",
    ];

    dataAbsensi = dataSiswaAll.map((siswa, index) => ({
        id: index + 1,
        siswaId: siswa.id,
        nisn: siswa.nisn,
        nama: siswa.nama,
        kelas: siswa.kelas,
        foto: siswa.foto,
        tanggal: today,
        jamMasuk: times[index],
        status: statuses[index],
        keterangan: keteranganList[index],
    }));
}

// Variables
let currentPage = 1;
let itemsPerPage = 10;
let filteredData = [];
let editingId = null;

// DOM Elements
const absensiTableBody = document.getElementById("absensiTableBody");
const searchInput = document.getElementById("searchInput");
const filterTanggal = document.getElementById("filterTanggal");
const filterKelas = document.getElementById("filterKelas");
const filterStatus = document.getElementById("filterStatus");
const btnApplyFilter = document.getElementById("btnApplyFilter");
const pagination = document.getElementById("pagination");
const modalAbsensi = document.getElementById("modalAbsensi");
const modalEditAbsensi = document.getElementById("modalEditAbsensi");
const modalHapus = document.getElementById("modalHapus");
const formAbsensi = document.getElementById("formAbsensi");
const formEditAbsensi = document.getElementById("formEditAbsensi");
const btnInputAbsensi = document.getElementById("btnInputAbsensi");
const btnRekapAbsensi = document.getElementById("btnRekapAbsensi");
const btnCloseModal = document.getElementById("btnCloseModal");
const btnBatal = document.getElementById("btnBatal");
const btnCloseEdit = document.getElementById("btnCloseEdit");
const btnBatalEdit = document.getElementById("btnBatalEdit");
const btnCloseHapus = document.getElementById("btnCloseHapus");
const btnBatalHapus = document.getElementById("btnBatalHapus");
const btnKonfirmasiHapus = document.getElementById("btnKonfirmasiHapus");
const kelasInput = document.getElementById("kelasInput");
const siswaList = document.getElementById("siswaList");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
    // Set default date to today
    const today = new Date().toISOString().split("T")[0];
    filterTanggal.value = today;
    document.getElementById("tanggal").value = today;

    // Generate sample data
    generateSampleData();
    filteredData = [...dataAbsensi];

    updateStatistics();
    renderTable();
    renderPagination();

    // Event Listeners
    btnInputAbsensi.addEventListener("click", openInputModal);
    btnRekapAbsensi.addEventListener("click", exportRekap);
    btnCloseModal.addEventListener("click", closeModal);
    btnBatal.addEventListener("click", closeModal);
    btnCloseEdit.addEventListener("click", closeEditModal);
    btnBatalEdit.addEventListener("click", closeEditModal);
    btnCloseHapus.addEventListener("click", closeDeleteModal);
    btnBatalHapus.addEventListener("click", closeDeleteModal);
    btnApplyFilter.addEventListener("click", applyFilters);
    formAbsensi.addEventListener("submit", handleSubmit);
    formEditAbsensi.addEventListener("submit", handleEditSubmit);
    searchInput.addEventListener("input", handleSearch);
    kelasInput.addEventListener("change", loadSiswaByKelas);

    // Close modal when clicking outside
    modalAbsensi.addEventListener("click", function (e) {
        if (e.target === modalAbsensi) closeModal();
    });

    modalEditAbsensi.addEventListener("click", function (e) {
        if (e.target === modalEditAbsensi) closeEditModal();
    });

    modalHapus.addEventListener("click", function (e) {
        if (e.target === modalHapus) closeDeleteModal();
    });
});

// ========================================
// Update Statistics
// ========================================
function updateStatistics() {
    const hadir = filteredData.filter((a) => a.status === "Hadir").length;
    const izin = filteredData.filter((a) => a.status === "Izin").length;
    const sakit = filteredData.filter((a) => a.status === "Sakit").length;
    const alpa = filteredData.filter((a) => a.status === "Alpa").length;

    animateCounter("totalHadir", hadir);
    animateCounter("totalIzin", izin);
    animateCounter("totalSakit", sakit);
    animateCounter("totalAlpa", alpa);
}

// ========================================
// Animate Counter
// ========================================
function animateCounter(elementId, target) {
    const element = document.getElementById(elementId);
    const duration = 1000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================================
// Render Table
// ========================================
function renderTable() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedData = filteredData.slice(start, end);

    if (paginatedData.length === 0) {
        absensiTableBody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 10px; display: block;"></i>
                    Belum ada data absensi
                </td>
            </tr>
        `;
        return;
    }

    absensiTableBody.innerHTML = paginatedData
        .map(
            (absen, index) => `
        <tr>
            <td>${start + index + 1}</td>
            <td><img src="${absen.foto}" alt="${absen.nama}" class="siswa-photo"></td>
            <td>${absen.nisn}</td>
            <td><strong>${absen.nama}</strong></td>
            <td><span class="kelas-badge">${absen.kelas}</span></td>
            <td>${formatTanggal(absen.tanggal)}</td>
            <td>${absen.jamMasuk || "-"}</td>
            <td>
                <span class="status-badge ${getStatusClass(absen.status)}">
                    <i class="${getStatusIcon(absen.status)}"></i>
                    ${absen.status}
                </span>
            </td>
            <td>${absen.keterangan || "-"}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-edit" onclick="editAbsensi(${absen.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="confirmDelete(${absen.id})" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `,
        )
        .join("");
}

// ========================================
// Format Tanggal
// ========================================
function formatTanggal(tanggal) {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(tanggal).toLocaleDateString("id-ID", options);
}

// ========================================
// Get Status Class & Icon
// ========================================
function getStatusClass(status) {
    const statusMap = {
        Hadir: "status-hadir",
        Izin: "status-izin",
        Sakit: "status-sakit",
        Alpa: "status-alpa",
    };
    return statusMap[status] || "status-hadir";
}

function getStatusIcon(status) {
    const iconMap = {
        Hadir: "fas fa-check-circle",
        Izin: "fas fa-envelope",
        Sakit: "fas fa-notes-medical",
        Alpa: "fas fa-times-circle",
    };
    return iconMap[status] || "fas fa-check-circle";
}

// ========================================
// Render Pagination
// ========================================
function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let paginationHTML = `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 ||
            i === totalPages ||
            (i >= currentPage - 1 && i <= currentPage + 1)
        ) {
            paginationHTML += `
                <button onclick="changePage(${i})" class="${i === currentPage ? "active" : ""}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += "<span>...</span>";
        }
    }

    paginationHTML += `
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;

    pagination.innerHTML = paginationHTML;
}

// ========================================
// Change Page
// ========================================
function changePage(page) {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderTable();
    renderPagination();
}

// ========================================
// Search Functionality
// ========================================
function handleSearch() {
    applyFilters();
}

// ========================================
// Apply Filters
// ========================================
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const tanggal = filterTanggal.value;
    const kelas = filterKelas.value;
    const status = filterStatus.value;

    filteredData = dataAbsensi.filter((absen) => {
        const matchSearch =
            absen.nama.toLowerCase().includes(searchTerm) ||
            absen.nisn.toLowerCase().includes(searchTerm);

        const matchTanggal = !tanggal || absen.tanggal === tanggal;
        const matchKelas = !kelas || absen.kelas === kelas;
        const matchStatus = !status || absen.status === status;

        return matchSearch && matchTanggal && matchKelas && matchStatus;
    });

    currentPage = 1;
    updateStatistics();
    renderTable();
    renderPagination();
}

// ========================================
// Open Input Modal
// ========================================
function openInputModal() {
    formAbsensi.reset();
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("tanggal").value = today;
    siswaList.innerHTML =
        '<p style="text-align: center; color: #64748b; padding: 20px;">Pilih kelas terlebih dahulu</p>';
    modalAbsensi.classList.add("active");
}

// ========================================
// Load Siswa by Kelas
// ========================================
function loadSiswaByKelas() {
    const kelas = kelasInput.value;

    if (!kelas) {
        siswaList.innerHTML =
            '<p style="text-align: center; color: #64748b; padding: 20px;">Pilih kelas terlebih dahulu</p>';
        return;
    }

    const siswaFiltered = dataSiswaAll.filter((s) => s.kelas === kelas);

    if (siswaFiltered.length === 0) {
        siswaList.innerHTML =
            '<p style="text-align: center; color: #64748b; padding: 20px;">Tidak ada siswa di kelas ini</p>';
        return;
    }

    siswaList.innerHTML = siswaFiltered
        .map(
            (siswa) => `
        <div class="siswa-item">
            <div class="siswa-info">
                <img src="${siswa.foto}" alt="${siswa.nama}" class="siswa-photo-small">
                <div>
                    <strong>${siswa.nama}</strong>
                    <span>${siswa.nisn}</span>
                </div>
            </div>
            <div class="siswa-attendance">
                <select class="status-select" data-siswa-id="${siswa.id}" data-nisn="${siswa.nisn}" data-nama="${siswa.nama}" data-kelas="${siswa.kelas}" data-foto="${siswa.foto}">
                    <option value="Hadir">Hadir</option>
                    <option value="Izin">Izin</option>
                    <option value="Sakit">Sakit</option>
                    <option value="Alpa">Alpa</option>
                </select>
                <input type="time" class="time-input" data-siswa-id="${siswa.id}" value="07:30">
                <input type="text" class="keterangan-input" data-siswa-id="${siswa.id}" placeholder="Keterangan (opsional)">
            </div>
        </div>
    `,
        )
        .join("");
}

// ========================================
// Handle Form Submit
// ========================================
function handleSubmit(e) {
    e.preventDefault();

    const tanggal = document.getElementById("tanggal").value;
    const statusSelects = document.querySelectorAll(".status-select");

    if (statusSelects.length === 0) {
        alert("Pilih kelas terlebih dahulu!");
        return;
    }

    statusSelects.forEach((select) => {
        const siswaId = select.dataset.siswaId;
        const status = select.value;
        const timeInput = document.querySelector(
            `.time-input[data-siswa-id="${siswaId}"]`,
        );
        const keteranganInput = document.querySelector(
            `.keterangan-input[data-siswa-id="${siswaId}"]`,
        );

        const newAbsensi = {
            id: Date.now() + parseInt(siswaId),
            siswaId: parseInt(siswaId),
            nisn: select.dataset.nisn,
            nama: select.dataset.nama,
            kelas: select.dataset.kelas,
            foto: select.dataset.foto,
            tanggal: tanggal,
            jamMasuk: status === "Hadir" ? timeInput.value : "",
            status: status,
            keterangan: keteranganInput.value,
        };

        // Remove old record for same student on same date
        dataAbsensi = dataAbsensi.filter(
            (a) =>
                !(
                    a.siswaId === newAbsensi.siswaId &&
                    a.tanggal === newAbsensi.tanggal
                ),
        );

        // Add new record
        dataAbsensi.unshift(newAbsensi);
    });

    filteredData = [...dataAbsensi];
    closeModal();
    applyFilters();
    showNotification("Absensi berhasil disimpan!", "success");
}

// ========================================
// Edit Absensi
// ========================================
function editAbsensi(id) {
    const absen = dataAbsensi.find((a) => a.id === id);
    if (!absen) return;

    editingId = id;

    document.getElementById("editNamaSiswa").value = absen.nama;
    document.getElementById("editStatus").value = absen.status;
    document.getElementById("editJamMasuk").value = absen.jamMasuk || "";
    document.getElementById("editKeterangan").value = absen.keterangan || "";

    modalEditAbsensi.classList.add("active");
}

// ========================================
// Handle Edit Submit
// ========================================
function handleEditSubmit(e) {
    e.preventDefault();

    const index = dataAbsensi.findIndex((a) => a.id === editingId);

    dataAbsensi[index] = {
        ...dataAbsensi[index],
        status: document.getElementById("editStatus").value,
        jamMasuk: document.getElementById("editJamMasuk").value,
        keterangan: document.getElementById("editKeterangan").value,
    };

    closeEditModal();
    applyFilters();
    showNotification("Data absensi berhasil diupdate!", "success");
}

// ========================================
// Confirm Delete
// ========================================
function confirmDelete(id) {
    editingId = id;
    modalHapus.classList.add("active");

    btnKonfirmasiHapus.onclick = function () {
        deleteAbsensi(id);
    };
}

// ========================================
// Delete Absensi
// ========================================
function deleteAbsensi(id) {
    dataAbsensi = dataAbsensi.filter((a) => a.id !== id);

    closeDeleteModal();
    applyFilters();
    showNotification("Data absensi berhasil dihapus!", "success");
}

// ========================================
// EXPORT REKAP TO CSV (Simple Method)
// ========================================
function exportRekap() {
    if (filteredData.length === 0) {
        alert("Tidak ada data untuk di-export!");
        return;
    }

    // Prepare CSV data
    const headers = [
        "No",
        "NISN",
        "Nama Siswa",
        "Kelas",
        "Tanggal",
        "Jam Masuk",
        "Status",
        "Keterangan",
    ];

    const csvRows = [
        // Header row
        headers.join(","),
        // Data rows
        ...filteredData.map((absen, index) => {
            return [
                index + 1,
                absen.nisn,
                `"${absen.nama}"`, // Quote names in case they contain commas
                absen.kelas,
                formatTanggal(absen.tanggal),
                absen.jamMasuk || "-",
                absen.status,
                `"${absen.keterangan || "-"}"`, // Quote keterangan in case it contains commas
            ].join(",");
        }),
        "", // Empty row
        // Summary statistics
        "REKAPITULASI ABSENSI",
        `Total Hadir,${filteredData.filter((a) => a.status === "Hadir").length}`,
        `Total Izin,${filteredData.filter((a) => a.status === "Izin").length}`,
        `Total Sakit,${filteredData.filter((a) => a.status === "Sakit").length}`,
        `Total Alpa,${filteredData.filter((a) => a.status === "Alpa").length}`,
        `Total Keseluruhan,${filteredData.length}`,
        "", // Empty row
        `Persentase Kehadiran,"${((filteredData.filter((a) => a.status === "Hadir").length / filteredData.length) * 100).toFixed(2)}%"`,
    ];

    const csvContent = csvRows.join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");

    const today = new Date().toISOString().split("T")[0];
    const filename = `Rekap_Absensi_${today}.csv`;

    if (navigator.msSaveBlob) {
        // IE 10+
        navigator.msSaveBlob(blob, filename);
    } else {
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    showNotification(`File "${filename}" berhasil didownload!`, "success");
}

// ========================================
// Close Modals
// ========================================
function closeModal() {
    modalAbsensi.classList.remove("active");
    formAbsensi.reset();
    siswaList.innerHTML = "";
}

function closeEditModal() {
    modalEditAbsensi.classList.remove("active");
    formEditAbsensi.reset();
    editingId = null;
}

function closeDeleteModal() {
    modalHapus.classList.remove("active");
    editingId = null;
}

// ========================================
// Show Notification
// ========================================
function showNotification(message, type = "success") {
    alert(message);
}
