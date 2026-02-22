// ========================================
// PELANGGARAN JAVASCRIPT - Complete Functionality
// ========================================

// Sample Data Siswa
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

// Data Pelanggaran
let dataPelanggaran = [
    {
        id: 1,
        tanggal: "2026-02-14",
        siswaId: 1,
        nisn: "0051234567",
        nama: "Wildan Maulana",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=128",
        jenisPelanggaran: "CABUL",
        kategori: "Berat",
        poin: 40,
        sanksi: "Teguran Lisan",
        kronologi: "Jangan Caper Cewe",
        status: "Selesai",
    },
    {
        id: 2,
        tanggal: "2026-02-13",
        siswaId: 2,
        nisn: "0051234568",
        nama: "Rofi Ankhanata",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Rofi+Ankhanata&background=ec4899&color=fff&size=128",
        jenisPelanggaran: "CABUL",
        kategori: "Berat",
        poin: 40,
        sanksi: "Teguran Lisan",
        kronologi: "Jangan Caper Ke Cewe",
        status: "Selesai",
    },
    {
        id: 3,
        tanggal: "2026-02-12",
        siswaId: 3,
        nisn: "0051234569",
        nama: "Muhamad Ardi Aria Putra",
        kelas: "XII RPL 2",
        foto: "https://ui-avatars.com/api/?name=Muhamad+Ardi&background=10b981&color=fff&size=128",
        jenisPelanggaran: "CABUL",
        kategori: "Berat",
        poin: 35,
        sanksi: "Teguran Lisan",
        kronologi: "Jangan Caper Ke Cewe.",
        status: "Selesai",
    },
];

// Variables
let currentPage = 1;
let itemsPerPage = 10;
let filteredData = [...dataPelanggaran];
let editingId = null;

// DOM Elements
const pelanggaranTableBody = document.getElementById("pelanggaranTableBody");
const searchInput = document.getElementById("searchInput");
const filterTanggal = document.getElementById("filterTanggal");
const filterKelas = document.getElementById("filterKelas");
const filterKategori = document.getElementById("filterKategori");
const btnApplyFilter = document.getElementById("btnApplyFilter");
const pagination = document.getElementById("pagination");
const modalPelanggaran = document.getElementById("modalPelanggaran");
const modalDetail = document.getElementById("modalDetail");
const modalHapus = document.getElementById("modalHapus");
const formPelanggaran = document.getElementById("formPelanggaran");
const btnTambahPelanggaran = document.getElementById("btnTambahPelanggaran");
const btnExportPelanggaran = document.getElementById("btnExportPelanggaran");
const btnCloseModal = document.getElementById("btnCloseModal");
const btnBatal = document.getElementById("btnBatal");
const btnCloseDetail = document.getElementById("btnCloseDetail");
const btnTutupDetail = document.getElementById("btnTutupDetail");
const btnCloseHapus = document.getElementById("btnCloseHapus");
const btnBatalHapus = document.getElementById("btnBatalHapus");
const btnKonfirmasiHapus = document.getElementById("btnKonfirmasiHapus");
const modalTitle = document.getElementById("modalTitle");
const siswaSelect = document.getElementById("siswaSelect");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
    // Set default date to today
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("tanggal").value = today;

    // Populate siswa dropdown
    populateSiswaDropdown();

    updateStatistics();
    renderTable();
    renderPagination();

    // Event Listeners
    btnTambahPelanggaran.addEventListener("click", openAddModal);
    btnExportPelanggaran.addEventListener("click", exportLaporan);
    btnCloseModal.addEventListener("click", closeModal);
    btnBatal.addEventListener("click", closeModal);
    btnCloseDetail.addEventListener("click", closeDetailModal);
    btnTutupDetail.addEventListener("click", closeDetailModal);
    btnCloseHapus.addEventListener("click", closeDeleteModal);
    btnBatalHapus.addEventListener("click", closeDeleteModal);
    btnApplyFilter.addEventListener("click", applyFilters);
    formPelanggaran.addEventListener("submit", handleSubmit);
    searchInput.addEventListener("input", handleSearch);

    // Auto-fill poin based on kategori
    document.getElementById("kategori").addEventListener("change", function () {
        const kategori = this.value;
        const poinInput = document.getElementById("poin");

        if (kategori === "Ringan") {
            poinInput.value = 5;
            poinInput.setAttribute("max", "10");
        } else if (kategori === "Sedang") {
            poinInput.value = 15;
            poinInput.setAttribute("max", "25");
        } else if (kategori === "Berat") {
            poinInput.value = 30;
            poinInput.setAttribute("max", "50");
        }
    });

    // Close modal when clicking outside
    modalPelanggaran.addEventListener("click", function (e) {
        if (e.target === modalPelanggaran) closeModal();
    });

    modalDetail.addEventListener("click", function (e) {
        if (e.target === modalDetail) closeDetailModal();
    });

    modalHapus.addEventListener("click", function (e) {
        if (e.target === modalHapus) closeDeleteModal();
    });
});

// ========================================
// Populate Siswa Dropdown
// ========================================
function populateSiswaDropdown() {
    siswaSelect.innerHTML = '<option value="">Pilih Siswa</option>';
    dataSiswaAll.forEach((siswa) => {
        const option = document.createElement("option");
        option.value = siswa.id;
        option.textContent = `${siswa.nama} - ${siswa.kelas}`;
        option.dataset.nisn = siswa.nisn;
        option.dataset.kelas = siswa.kelas;
        option.dataset.foto = siswa.foto;
        siswaSelect.appendChild(option);
    });
}

// ========================================
// Update Statistics
// ========================================
function updateStatistics() {
    const total = filteredData.length;
    const ringan = filteredData.filter((p) => p.kategori === "Ringan").length;
    const sedang = filteredData.filter((p) => p.kategori === "Sedang").length;
    const berat = filteredData.filter((p) => p.kategori === "Berat").length;

    animateCounter("totalPelanggaran", total);
    animateCounter("totalRingan", ringan);
    animateCounter("totalSedang", sedang);
    animateCounter("totalBerat", berat);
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
        pelanggaranTableBody.innerHTML = `
            <tr>
                <td colspan="12" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 10px; display: block;"></i>
                    Belum ada data pelanggaran
                </td>
            </tr>
        `;
        return;
    }

    pelanggaranTableBody.innerHTML = paginatedData
        .map(
            (pelanggaran, index) => `
        <tr>
            <td>${start + index + 1}</td>
            <td>${formatTanggal(pelanggaran.tanggal)}</td>
            <td><img src="${pelanggaran.foto}" alt="${pelanggaran.nama}" class="siswa-photo"></td>
            <td>${pelanggaran.nisn}</td>
            <td><strong>${pelanggaran.nama}</strong></td>
            <td><span class="kelas-badge">${pelanggaran.kelas}</span></td>
            <td>${pelanggaran.jenisPelanggaran}</td>
            <td>
                <span class="kategori-badge ${getKategoriClass(pelanggaran.kategori)}">
                    ${pelanggaran.kategori}
                </span>
            </td>
            <td><span class="poin-badge">${pelanggaran.poin}</span></td>
            <td>${pelanggaran.sanksi}</td>
            <td>
                <span class="status-badge ${getStatusClass(pelanggaran.status)}">
                    ${pelanggaran.status}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-view" onclick="viewDetail(${pelanggaran.id})" title="Lihat Detail">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" onclick="editPelanggaran(${pelanggaran.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="confirmDelete(${pelanggaran.id})" title="Hapus">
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
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(tanggal).toLocaleDateString("id-ID", options);
}

// ========================================
// Get Class Helpers
// ========================================
function getKategoriClass(kategori) {
    const kategoriMap = {
        Ringan: "kategori-ringan",
        Sedang: "kategori-sedang",
        Berat: "kategori-berat",
    };
    return kategoriMap[kategori] || "kategori-ringan";
}

function getStatusClass(status) {
    return status === "Selesai" ? "status-selesai" : "status-proses";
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
    const kategori = filterKategori.value;

    filteredData = dataPelanggaran.filter((pelanggaran) => {
        const matchSearch =
            pelanggaran.nama.toLowerCase().includes(searchTerm) ||
            pelanggaran.jenisPelanggaran.toLowerCase().includes(searchTerm);

        const matchTanggal = !tanggal || pelanggaran.tanggal === tanggal;
        const matchKelas = !kelas || pelanggaran.kelas === kelas;
        const matchKategori = !kategori || pelanggaran.kategori === kategori;

        return matchSearch && matchTanggal && matchKelas && matchKategori;
    });

    currentPage = 1;
    updateStatistics();
    renderTable();
    renderPagination();
}

// ========================================
// Open Add Modal
// ========================================
function openAddModal() {
    editingId = null;
    modalTitle.textContent = "Tambah Data Pelanggaran";
    formPelanggaran.reset();
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("tanggal").value = today;
    modalPelanggaran.classList.add("active");
}

// ========================================
// View Detail
// ========================================
function viewDetail(id) {
    const pelanggaran = dataPelanggaran.find((p) => p.id === id);
    if (!pelanggaran) return;

    const detailContainer = document.getElementById("detailContainer");

    detailContainer.innerHTML = `
        <div class="detail-row">
            <div class="detail-photo">
                <img src="${pelanggaran.foto}" alt="${pelanggaran.nama}">
            </div>
            <div class="detail-info">
                <h3>${pelanggaran.nama}</h3>
                <p>${pelanggaran.nisn} - ${pelanggaran.kelas}</p>
            </div>
        </div>
        
        <div class="detail-grid">
            <div class="detail-item">
                <label>Tanggal Kejadian</label>
                <p>${formatTanggal(pelanggaran.tanggal)}</p>
            </div>
            <div class="detail-item">
                <label>Jenis Pelanggaran</label>
                <p>${pelanggaran.jenisPelanggaran}</p>
            </div>
            <div class="detail-item">
                <label>Kategori</label>
                <p><span class="kategori-badge ${getKategoriClass(pelanggaran.kategori)}">${pelanggaran.kategori}</span></p>
            </div>
            <div class="detail-item">
                <label>Poin Pelanggaran</label>
                <p><span class="poin-badge">${pelanggaran.poin} poin</span></p>
            </div>
            <div class="detail-item">
                <label>Sanksi</label>
                <p>${pelanggaran.sanksi}</p>
            </div>
            <div class="detail-item">
                <label>Status</label>
                <p><span class="status-badge ${getStatusClass(pelanggaran.status)}">${pelanggaran.status}</span></p>
            </div>
        </div>
        
        <div class="detail-item-full">
            <label>Kronologi Kejadian</label>
            <p class="kronologi-text">${pelanggaran.kronologi}</p>
        </div>
    `;

    modalDetail.classList.add("active");
}

// ========================================
// Edit Pelanggaran
// ========================================
function editPelanggaran(id) {
    const pelanggaran = dataPelanggaran.find((p) => p.id === id);
    if (!pelanggaran) return;

    editingId = id;
    modalTitle.textContent = "Edit Data Pelanggaran";

    document.getElementById("tanggal").value = pelanggaran.tanggal;
    document.getElementById("siswaSelect").value = pelanggaran.siswaId;
    document.getElementById("jenisPelanggaran").value =
        pelanggaran.jenisPelanggaran;
    document.getElementById("kategori").value = pelanggaran.kategori;
    document.getElementById("poin").value = pelanggaran.poin;
    document.getElementById("sanksi").value = pelanggaran.sanksi;
    document.getElementById("kronologi").value = pelanggaran.kronologi;
    document.getElementById("status").value = pelanggaran.status;

    modalPelanggaran.classList.add("active");
}

// ========================================
// Handle Form Submit
// ========================================
function handleSubmit(e) {
    e.preventDefault();

    const siswaOption = siswaSelect.options[siswaSelect.selectedIndex];
    const siswa = dataSiswaAll.find(
        (s) => s.id === parseInt(siswaSelect.value),
    );

    const formData = {
        tanggal: document.getElementById("tanggal").value,
        siswaId: parseInt(siswaSelect.value),
        nisn: siswaOption.dataset.nisn,
        nama: siswa.nama,
        kelas: siswaOption.dataset.kelas,
        foto: siswaOption.dataset.foto,
        jenisPelanggaran: document.getElementById("jenisPelanggaran").value,
        kategori: document.getElementById("kategori").value,
        poin: parseInt(document.getElementById("poin").value),
        sanksi: document.getElementById("sanksi").value,
        kronologi: document.getElementById("kronologi").value,
        status: document.getElementById("status").value,
    };

    if (editingId) {
        // Update existing
        const index = dataPelanggaran.findIndex((p) => p.id === editingId);
        dataPelanggaran[index] = { ...dataPelanggaran[index], ...formData };
        showNotification("Data pelanggaran berhasil diupdate!", "success");
    } else {
        // Add new
        const newPelanggaran = {
            id: Date.now(),
            ...formData,
        };
        dataPelanggaran.unshift(newPelanggaran);
        showNotification("Data pelanggaran berhasil ditambahkan!", "success");
    }

    filteredData = [...dataPelanggaran];
    closeModal();
    applyFilters();
}

// ========================================
// Confirm Delete
// ========================================
function confirmDelete(id) {
    editingId = id;
    modalHapus.classList.add("active");

    btnKonfirmasiHapus.onclick = function () {
        deletePelanggaran(id);
    };
}

// ========================================
// Delete Pelanggaran
// ========================================
function deletePelanggaran(id) {
    dataPelanggaran = dataPelanggaran.filter((p) => p.id !== id);

    closeDeleteModal();
    applyFilters();
    showNotification("Data pelanggaran berhasil dihapus!", "success");
}

// ========================================
// Export Laporan to CSV
// ========================================
function exportLaporan() {
    if (filteredData.length === 0) {
        alert("Tidak ada data untuk di-export!");
        return;
    }

    const headers = [
        "No",
        "Tanggal",
        "NISN",
        "Nama Siswa",
        "Kelas",
        "Jenis Pelanggaran",
        "Kategori",
        "Poin",
        "Sanksi",
        "Status",
        "Kronologi",
    ];

    const csvRows = [
        headers.join(","),
        ...filteredData.map((pelanggaran, index) => {
            return [
                index + 1,
                formatTanggal(pelanggaran.tanggal),
                pelanggaran.nisn,
                `"${pelanggaran.nama}"`,
                pelanggaran.kelas,
                `"${pelanggaran.jenisPelanggaran}"`,
                pelanggaran.kategori,
                pelanggaran.poin,
                `"${pelanggaran.sanksi}"`,
                pelanggaran.status,
                `"${pelanggaran.kronologi}"`,
            ].join(",");
        }),
        "",
        "REKAPITULASI PELANGGARAN",
        `Total Pelanggaran,${filteredData.length}`,
        `Pelanggaran Ringan,${filteredData.filter((p) => p.kategori === "Ringan").length}`,
        `Pelanggaran Sedang,${filteredData.filter((p) => p.kategori === "Sedang").length}`,
        `Pelanggaran Berat,${filteredData.filter((p) => p.kategori === "Berat").length}`,
        "",
        `Total Poin,${filteredData.reduce((sum, p) => sum + p.poin, 0)}`,
    ];

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");

    const today = new Date().toISOString().split("T")[0];
    const filename = `Laporan_Pelanggaran_${today}.csv`;

    if (navigator.msSaveBlob) {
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
    modalPelanggaran.classList.remove("active");
    formPelanggaran.reset();
    editingId = null;
}

function closeDetailModal() {
    modalDetail.classList.remove("active");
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
