// ========================================
// DATA ORANG TUA JAVASCRIPT - Complete Functionality
// ========================================

// Sample Data (sesuai dengan screenshot yang Anda berikan)
let dataOrangTua = [
    {
        id: 1,
        namaOrangTua: "Dadan",
        status: "Ayah Kandung",
        namaSiswa: "Wildan Maulana",
        pekerjaan: "Bos Sapi",
        telepon: "081234567890",
        email: "Dadan@email.com",
        alamat: "Kp. Cibodas",
    },
    {
        id: 2,
        namaOrangTua: "Reni",
        status: "Ibu Kandung",
        namaSiswa: "Rofi Ankhanata",
        pekerjaan: "Ibu Rumah Tangga",
        telepon: "081234567891",
        email: "reni@email.com",
        alamat: "Kp. Andir",
    },
    {
        id: 3,
        namaOrangTua: "Yayan",
        status: "Ayah Kandung",
        namaSiswa: "Muhamad Ardi Aria Putra",
        pekerjaan: "CEO Batu Giok",
        telepon: "081234567892",
        email: "yayan@email.com",
        alamat: "Kp. Sinapeul",
    },
];

// Variables
let currentPage = 1;
let itemsPerPage = 5;
let filteredData = [...dataOrangTua];
let editingId = null;

// DOM Elements
const orangTuaTableBody = document.getElementById("orangTuaTableBody");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const pagination = document.getElementById("pagination");
const modalOrangTua = document.getElementById("modalOrangTua");
const modalHapus = document.getElementById("modalHapus");
const formOrangTua = document.getElementById("formOrangTua");
const btnTambahOrangTua = document.getElementById("btnTambahOrangTua");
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
    btnTambahOrangTua.addEventListener("click", openAddModal);
    btnCloseModal.addEventListener("click", closeModal);
    btnBatal.addEventListener("click", closeModal);
    btnCloseHapus.addEventListener("click", closeDeleteModal);
    btnBatalHapus.addEventListener("click", closeDeleteModal);
    formOrangTua.addEventListener("submit", handleSubmit);
    searchInput.addEventListener("input", handleSearch);
    filterStatus.addEventListener("change", handleFilter);

    // Close modal when clicking outside
    modalOrangTua.addEventListener("click", function (e) {
        if (e.target === modalOrangTua) closeModal();
    });

    modalHapus.addEventListener("click", function (e) {
        if (e.target === modalHapus) closeDeleteModal();
    });
});

// ========================================
// Update Statistics
// ========================================
function updateStatistics() {
    const total = dataOrangTua.length;
    const ayah = dataOrangTua.filter((o) => o.status.includes("Ayah")).length;
    const ibu = dataOrangTua.filter((o) => o.status.includes("Ibu")).length;

    animateCounter("totalOrangTua", total);
    animateCounter("totalAyah", ayah);
    animateCounter("totalIbu", ibu);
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
        orangTuaTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 10px; display: block;"></i>
                    Data tidak ditemukan
                </td>
            </tr>
        `;
        return;
    }

    orangTuaTableBody.innerHTML = paginatedData
        .map(
            (orangTua, index) => `
        <tr>
            <td>${start + index + 1}</td>
            <td><strong>${orangTua.namaOrangTua}</strong></td>
            <td>
                <span class="status-badge ${getStatusClass(orangTua.status)}">
                    ${orangTua.status}
                </span>
            </td>
            <td>${orangTua.namaSiswa}</td>
            <td>${orangTua.pekerjaan}</td>
            <td>${orangTua.telepon}</td>
            <td>${orangTua.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-view" onclick="viewOrangTua(${orangTua.id})" title="Lihat Detail">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" onclick="editOrangTua(${orangTua.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="confirmDelete(${orangTua.id})" title="Hapus">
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
// Get Status Class
// ========================================
function getStatusClass(status) {
    if (status.includes("Ayah")) return "status-ayah";
    if (status.includes("Ibu")) return "status-ibu";
    return "status-wali";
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
    const searchTerm = searchInput.value.toLowerCase();
    const statusFilter = filterStatus.value;

    filteredData = dataOrangTua.filter((orangTua) => {
        const matchSearch =
            orangTua.namaOrangTua.toLowerCase().includes(searchTerm) ||
            orangTua.namaSiswa.toLowerCase().includes(searchTerm) ||
            orangTua.pekerjaan.toLowerCase().includes(searchTerm) ||
            orangTua.telepon.toLowerCase().includes(searchTerm);
        const matchFilter = !statusFilter || orangTua.status === statusFilter;

        return matchSearch && matchFilter;
    });

    currentPage = 1;
    renderTable();
    renderPagination();
}

// ========================================
// Filter Functionality
// ========================================
function handleFilter() {
    handleSearch();
}

// ========================================
// Open Add Modal
// ========================================
function openAddModal() {
    editingId = null;
    modalTitle.textContent = "Tambah Data Orang Tua/Wali";
    formOrangTua.reset();
    modalOrangTua.classList.add("active");
}

// ========================================
// View Orang Tua Detail
// ========================================
function viewOrangTua(id) {
    const orangTua = dataOrangTua.find((o) => o.id === id);
    if (!orangTua) return;

    alert(
        `Detail Orang Tua/Wali:\n\nNama: ${orangTua.namaOrangTua}\nStatus: ${orangTua.status}\nNama Siswa: ${orangTua.namaSiswa}\nPekerjaan: ${orangTua.pekerjaan}\nTelepon: ${orangTua.telepon}\nEmail: ${orangTua.email}\nAlamat: ${orangTua.alamat}`,
    );
}

// ========================================
// Edit Orang Tua
// ========================================
function editOrangTua(id) {
    const orangTua = dataOrangTua.find((o) => o.id === id);
    if (!orangTua) return;

    editingId = id;
    modalTitle.textContent = "Edit Data Orang Tua/Wali";

    document.getElementById("namaOrangTua").value = orangTua.namaOrangTua;
    document.getElementById("status").value = orangTua.status;
    document.getElementById("namaSiswa").value = orangTua.namaSiswa;
    document.getElementById("pekerjaan").value = orangTua.pekerjaan;
    document.getElementById("telepon").value = orangTua.telepon;
    document.getElementById("email").value = orangTua.email || "";
    document.getElementById("alamat").value = orangTua.alamat || "";

    modalOrangTua.classList.add("active");
}

// ========================================
// Confirm Delete
// ========================================
function confirmDelete(id) {
    editingId = id;
    modalHapus.classList.add("active");

    btnKonfirmasiHapus.onclick = function () {
        deleteOrangTua(id);
    };
}

// ========================================
// Delete Orang Tua
// ========================================
function deleteOrangTua(id) {
    dataOrangTua = dataOrangTua.filter((o) => o.id !== id);
    filteredData = filteredData.filter((o) => o.id !== id);

    closeDeleteModal();
    updateStatistics();
    renderTable();
    renderPagination();

    showNotification("Data orang tua/wali berhasil dihapus!", "success");
}

// ========================================
// Handle Form Submit
// ========================================
function handleSubmit(e) {
    e.preventDefault();

    const formData = {
        namaOrangTua: document.getElementById("namaOrangTua").value,
        status: document.getElementById("status").value,
        namaSiswa: document.getElementById("namaSiswa").value,
        pekerjaan: document.getElementById("pekerjaan").value,
        telepon: document.getElementById("telepon").value,
        email: document.getElementById("email").value,
        alamat: document.getElementById("alamat").value,
    };

    if (editingId) {
        // Update existing
        const index = dataOrangTua.findIndex((o) => o.id === editingId);
        dataOrangTua[index] = { ...dataOrangTua[index], ...formData };
        showNotification("Data orang tua/wali berhasil diupdate!", "success");
    } else {
        // Add new
        const newOrangTua = {
            id: Date.now(),
            ...formData,
        };
        dataOrangTua.unshift(newOrangTua);
        showNotification(
            "Data orang tua/wali berhasil ditambahkan!",
            "success",
        );
    }

    filteredData = [...dataOrangTua];
    closeModal();
    updateStatistics();
    renderTable();
    renderPagination();
}

// ========================================
// Close Modal
// ========================================
function closeModal() {
    modalOrangTua.classList.remove("active");
    formOrangTua.reset();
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
    // Simple alert for now, bisa diganti dengan toast notification
    alert(message);
}
