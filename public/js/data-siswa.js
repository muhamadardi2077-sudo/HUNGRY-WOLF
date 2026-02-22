// ========================================
// DATA SISWA JAVASCRIPT - Complete Functionality
// ========================================

// Sample Data Siswa
let dataSiswa = [
    {
        id: 1,
        nisn: "0051234567",
        nama: "Wildan Maulana",
        kelas: "XII RPl 2",
        jenisKelamin: "L",
        tempatLahir: "Bandung",
        tanggalLahir: "2007-05-19",
        telepon: "081234567890",
        email: "wildan@gmail.com",
        namaOrangTua: "Dadan",
        alamat: "Kp. Cibodas",
        status: "Aktif",
        foto: "https://ui-avatars.com/api/?name=WIldan+Maulana&background=3b82f6&color=fff&size=128",
    },

    {
        id: 1,
        nisn: "0051234567",
        nama: "Rofi Ankhanata",
        kelas: "XII RPl 2",
        jenisKelamin: "L",
        tempatLahir: "Bandung",
        tanggalLahir: "2007-08-01",
        telepon: "081234567890",
        email: "rofi@gmail.com",
        namaOrangTua: "Itep Nirwanta",
        alamat: "Kp. Andir",
        status: "Aktif",
        foto: "https://ui-avatars.com/api/?name=Rofi+Ankhanata&background=3b82f6&color=fff&size=128",
    },

    {
        id: 1,
        nisn: "0051234567",
        nama: "Muhamad Ardi Aria Putra",
        kelas: "XII RPl 2",
        jenisKelamin: "L",
        tempatLahir: "Bandung",
        tanggalLahir: "2008-03-20",
        telepon: "081234567890",
        email: "Ardi@gmail.com",
        namaOrangTua: "Elan Sunarya",
        alamat: "Kp. Sinapeul",
        status: "Aktif",
        foto: "https://ui-avatars.com/api/?name=Muhammad+Ardi&background=3b82f6&color=fff&size=128",
    },
];

// Variables
let currentPage = 1;
let itemsPerPage = 5;
let filteredData = [...dataSiswa];
let editingId = null;

// DOM Elements
const siswaTableBody = document.getElementById("siswaTableBody");
const searchInput = document.getElementById("searchInput");
const filterKelas = document.getElementById("filterKelas");
const filterJK = document.getElementById("filterJK");
const pagination = document.getElementById("pagination");
const modalSiswa = document.getElementById("modalSiswa");
const modalHapus = document.getElementById("modalHapus");
const formSiswa = document.getElementById("formSiswa");
const btnTambahSiswa = document.getElementById("btnTambahSiswa");
const btnCloseModal = document.getElementById("btnCloseModal");
const btnBatal = document.getElementById("btnBatal");
const btnCloseHapus = document.getElementById("btnCloseHapus");
const btnBatalHapus = document.getElementById("btnBatalHapus");
const btnKonfirmasiHapus = document.getElementById("btnKonfirmasiHapus");
const modalTitle = document.getElementById("modalTitle");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
    updateStatistics();
    renderTable();
    renderPagination();

    // Event Listeners
    btnTambahSiswa.addEventListener("click", openAddModal);
    btnCloseModal.addEventListener("click", closeModal);
    btnBatal.addEventListener("click", closeModal);
    btnCloseHapus.addEventListener("click", closeDeleteModal);
    btnBatalHapus.addEventListener("click", closeDeleteModal);
    formSiswa.addEventListener("submit", handleSubmit);
    searchInput.addEventListener("input", handleSearch);
    filterKelas.addEventListener("change", handleFilter);
    filterJK.addEventListener("change", handleFilter);

    // Close modal when clicking outside
    modalSiswa.addEventListener("click", function (e) {
        if (e.target === modalSiswa) closeModal();
    });

    modalHapus.addEventListener("click", function (e) {
        if (e.target === modalHapus) closeDeleteModal();
    });
});

// ========================================
// Update Statistics
// ========================================
function updateStatistics() {
    const total = dataSiswa.length;
    const laki = dataSiswa.filter((s) => s.jenisKelamin === "L").length;
    const perempuan = dataSiswa.filter((s) => s.jenisKelamin === "P").length;

    animateCounter("totalSiswa", total);
    animateCounter("totalLaki", laki);
    animateCounter("totalPerempuan", perempuan);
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
        siswaTableBody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 10px; display: block;"></i>
                    Data tidak ditemukan
                </td>
            </tr>
        `;
        return;
    }

    siswaTableBody.innerHTML = paginatedData
        .map(
            (siswa, index) => `
        <tr>
            <td>${start + index + 1}</td>
            <td><img src="${siswa.foto}" alt="${siswa.nama}" class="siswa-photo"></td>
            <td>${siswa.nisn}</td>
            <td><strong>${siswa.nama}</strong></td>
            <td><span class="kelas-badge">${siswa.kelas}</span></td>
            <td>
                <span class="jk-badge ${siswa.jenisKelamin === "L" ? "jk-laki" : "jk-perempuan"}">
                    <i class="fas fa-${siswa.jenisKelamin === "L" ? "mars" : "venus"}"></i>
                    ${siswa.jenisKelamin === "L" ? "Laki-Laki" : "Perempuan"}
                </span>
            </td>
            <td>${formatTanggal(siswa.tanggalLahir)}</td>
            <td>${siswa.telepon || "-"}</td>
            <td>
                <span class="status-badge ${getStatusClass(siswa.status)}">
                    ${siswa.status}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-view" onclick="viewSiswa(${siswa.id})" title="Lihat Detail">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" onclick="editSiswa(${siswa.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="confirmDelete(${siswa.id})" title="Hapus">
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
// Get Status Class
// ========================================
function getStatusClass(status) {
    const statusMap = {
        Aktif: "status-aktif",
        "Tidak Aktif": "status-tidak-aktif",
        Lulus: "status-lulus",
        Pindah: "status-pindah",
    };
    return statusMap[status] || "status-aktif";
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
// Search & Filter Functionality
// ========================================
function handleSearch() {
    applyFilters();
}

function handleFilter() {
    applyFilters();
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const kelasFilter = filterKelas.value;
    const jkFilter = filterJK.value;

    filteredData = dataSiswa.filter((siswa) => {
        const matchSearch =
            siswa.nama.toLowerCase().includes(searchTerm) ||
            siswa.nisn.toLowerCase().includes(searchTerm) ||
            siswa.kelas.toLowerCase().includes(searchTerm);

        const matchKelas = !kelasFilter || siswa.kelas === kelasFilter;
        const matchJK = !jkFilter || siswa.jenisKelamin === jkFilter;

        return matchSearch && matchKelas && matchJK;
    });

    currentPage = 1;
    renderTable();
    renderPagination();
}

// ========================================
// Open Add Modal
// ========================================
function openAddModal() {
    editingId = null;
    modalTitle.textContent = "Tambah Data Siswa";
    formSiswa.reset();
    modalSiswa.classList.add("active");
}

// ========================================
// View Siswa Detail
// ========================================
function viewSiswa(id) {
    const siswa = dataSiswa.find((s) => s.id === id);
    if (!siswa) return;

    const jk = siswa.jenisKelamin === "L" ? "Laki-Laki" : "Perempuan";
    alert(
        `Detail Siswa:\n\n` +
            `NISN: ${siswa.nisn}\n` +
            `Nama: ${siswa.nama}\n` +
            `Kelas: ${siswa.kelas}\n` +
            `Jenis Kelamin: ${jk}\n` +
            `TTL: ${siswa.tempatLahir}, ${formatTanggal(siswa.tanggalLahir)}\n` +
            `Telepon: ${siswa.telepon || "-"}\n` +
            `Email: ${siswa.email || "-"}\n` +
            `Orang Tua: ${siswa.namaOrangTua}\n` +
            `Alamat: ${siswa.alamat}\n` +
            `Status: ${siswa.status}`,
    );
}

// ========================================
// Edit Siswa
// ========================================
function editSiswa(id) {
    const siswa = dataSiswa.find((s) => s.id === id);
    if (!siswa) return;

    editingId = id;
    modalTitle.textContent = "Edit Data Siswa";

    document.getElementById("nisn").value = siswa.nisn;
    document.getElementById("nama").value = siswa.nama;
    document.getElementById("kelas").value = siswa.kelas;
    document.getElementById("jenisKelamin").value = siswa.jenisKelamin;
    document.getElementById("tempatLahir").value = siswa.tempatLahir;
    document.getElementById("tanggalLahir").value = siswa.tanggalLahir;
    document.getElementById("telepon").value = siswa.telepon || "";
    document.getElementById("email").value = siswa.email || "";
    document.getElementById("namaOrangTua").value = siswa.namaOrangTua;
    document.getElementById("alamat").value = siswa.alamat;
    document.getElementById("status").value = siswa.status;

    modalSiswa.classList.add("active");
}

// ========================================
// Confirm Delete
// ========================================
function confirmDelete(id) {
    editingId = id;
    modalHapus.classList.add("active");

    btnKonfirmasiHapus.onclick = function () {
        deleteSiswa(id);
    };
}

// ========================================
// Delete Siswa
// ========================================
function deleteSiswa(id) {
    dataSiswa = dataSiswa.filter((s) => s.id !== id);
    filteredData = filteredData.filter((s) => s.id !== id);

    closeDeleteModal();
    updateStatistics();
    renderTable();
    renderPagination();

    showNotification("Data siswa berhasil dihapus!", "success");
}

// ========================================
// Handle Form Submit
// ========================================
function handleSubmit(e) {
    e.preventDefault();

    const formData = {
        nisn: document.getElementById("nisn").value,
        nama: document.getElementById("nama").value,
        kelas: document.getElementById("kelas").value,
        jenisKelamin: document.getElementById("jenisKelamin").value,
        tempatLahir: document.getElementById("tempatLahir").value,
        tanggalLahir: document.getElementById("tanggalLahir").value,
        telepon: document.getElementById("telepon").value,
        email: document.getElementById("email").value,
        namaOrangTua: document.getElementById("namaOrangTua").value,
        alamat: document.getElementById("alamat").value,
        status: document.getElementById("status").value,
        foto: `https://ui-avatars.com/api/?name=${encodeURIComponent(document.getElementById("nama").value)}&background=random&color=fff&size=128`,
    };

    if (editingId) {
        // Update existing
        const index = dataSiswa.findIndex((s) => s.id === editingId);
        dataSiswa[index] = { ...dataSiswa[index], ...formData };
        showNotification("Data siswa berhasil diupdate!", "success");
    } else {
        // Add new
        const newSiswa = {
            id: Date.now(),
            ...formData,
        };
        dataSiswa.unshift(newSiswa);
        showNotification("Data siswa berhasil ditambahkan!", "success");
    }

    filteredData = [...dataSiswa];
    closeModal();
    updateStatistics();
    renderTable();
    renderPagination();
}

// ========================================
// Close Modal
// ========================================
function closeModal() {
    modalSiswa.classList.remove("active");
    formSiswa.reset();
    editingId = null;
}

// ========================================
// Close Delete Modal
// ========================================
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
