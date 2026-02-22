// ========================================
// DATA GURU JAVASCRIPT - Complete Functionality
// ========================================

// Sample Data (Nanti bisa diganti dengan data dari database)
let dataGuru = [
    {
        id: 1,
        nip: "197501012000031001",
        nama: "Dr. Ahmad Fauzi, S.Pd., M.Pd",
        mapel: "Matematika",
        telepon: "081234567890",
        email: "ahmad.fauzi@school.com",
        status: "Aktif",
        alamat: "Jl. Pendidikan No. 123, Bandung",
        foto: "https://ui-avatars.com/api/?name=Ahmad+Fauzi&background=3b82f6&color=fff&size=128",
    },
    {
        id: 2,
        nip: "198203152005012002",
        nama: "Siti Nurhaliza, S.Pd",
        mapel: "Bahasa Indonesia",
        telepon: "081234567891",
        email: "siti.nur@school.com",
        status: "Aktif",
        alamat: "Jl. Merdeka No. 45, Bandung",
        foto: "https://ui-avatars.com/api/?name=Siti+Nurhaliza&background=10b981&color=fff&size=128",
    },
    {
        id: 3,
        nip: "197909202003121003",
        nama: "Bambang Sutrisno, S.Pd., M.Si",
        mapel: "IPA",
        telepon: "081234567892",
        email: "bambang.s@school.com",
        status: "Aktif",
        alamat: "Jl. Cihampelas No. 78, Bandung",
        foto: "https://ui-avatars.com/api/?name=Bambang+Sutrisno&background=f59e0b&color=fff&size=128",
    },
    {
        id: 4,
        nip: "198507102010012004",
        nama: "Dewi Lestari, S.S",
        mapel: "Bahasa Inggris",
        telepon: "081234567893",
        email: "dewi.lestari@school.com",
        status: "Aktif",
        alamat: "Jl. Asia Afrika No. 90, Bandung",
        foto: "https://ui-avatars.com/api/?name=Dewi+Lestari&background=8b5cf6&color=fff&size=128",
    },
    {
        id: 5,
        nip: "197706152000032005",
        nama: "Hendra Gunawan, S.Pd",
        mapel: "PJOK",
        telepon: "081234567894",
        email: "hendra.g@school.com",
        status: "Tidak Aktif",
        alamat: "Jl. Braga No. 22, Bandung",
        foto: "https://ui-avatars.com/api/?name=Hendra+Gunawan&background=ef4444&color=fff&size=128",
    },
    {
        id: 6,
        nip: "198901102015012006",
        nama: "Rina Marlina, S.Pd",
        mapel: "IPS",
        telepon: "081234567895",
        email: "rina.marlina@school.com",
        status: "Aktif",
        alamat: "Jl. Dipatiukur No. 56, Bandung",
        foto: "https://ui-avatars.com/api/?name=Rina+Marlina&background=ec4899&color=fff&size=128",
    },
    {
        id: 7,
        nip: "197812202005011007",
        nama: "Muhammad Rizki, S.Ag",
        mapel: "Pendidikan Agama",
        telepon: "081234567896",
        email: "m.rizki@school.com",
        status: "Aktif",
        alamat: "Jl. Soekarno Hatta No. 111, Bandung",
        foto: "https://ui-avatars.com/api/?name=Muhammad+Rizki&background=14b8a6&color=fff&size=128",
    },
    {
        id: 8,
        nip: "199002052018012008",
        nama: "Lina Oktavia, S.Sn",
        mapel: "Seni Budaya",
        telepon: "081234567897",
        email: "lina.oktavia@school.com",
        status: "Aktif",
        alamat: "Jl. Buah Batu No. 67, Bandung",
        foto: "https://ui-avatars.com/api/?name=Lina+Oktavia&background=f43f5e&color=fff&size=128",
    },
];

// Variables
let currentPage = 1;
let itemsPerPage = 5;
let filteredData = [...dataGuru];
let editingId = null;

// DOM Elements
const guruTableBody = document.getElementById("guruTableBody");
const searchInput = document.getElementById("searchInput");
const filterMapel = document.getElementById("filterMapel");
const pagination = document.getElementById("pagination");
const modalGuru = document.getElementById("modalGuru");
const modalHapus = document.getElementById("modalHapus");
const formGuru = document.getElementById("formGuru");
const btnTambahGuru = document.getElementById("btnTambahGuru");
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
    btnTambahGuru.addEventListener("click", openAddModal);
    btnCloseModal.addEventListener("click", closeModal);
    btnBatal.addEventListener("click", closeModal);
    btnCloseHapus.addEventListener("click", closeDeleteModal);
    btnBatalHapus.addEventListener("click", closeDeleteModal);
    formGuru.addEventListener("submit", handleSubmit);
    searchInput.addEventListener("input", handleSearch);
    filterMapel.addEventListener("change", handleFilter);

    // Close modal when clicking outside
    modalGuru.addEventListener("click", function (e) {
        if (e.target === modalGuru) closeModal();
    });

    modalHapus.addEventListener("click", function (e) {
        if (e.target === modalHapus) closeDeleteModal();
    });
});

// ========================================
// Update Statistics
// ========================================
function updateStatistics() {
    const total = dataGuru.length;
    const aktif = dataGuru.filter((g) => g.status === "Aktif").length;
    const tidakAktif = dataGuru.filter(
        (g) => g.status === "Tidak Aktif",
    ).length;

    animateCounter("totalGuru", total);
    animateCounter("guruAktif", aktif);
    animateCounter("guruTidakAktif", tidakAktif);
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
        guruTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 10px; display: block;"></i>
                    Data tidak ditemukan
                </td>
            </tr>
        `;
        return;
    }

    guruTableBody.innerHTML = paginatedData
        .map(
            (guru, index) => `
        <tr>
            <td>${start + index + 1}</td>
            <td><img src="${guru.foto}" alt="${guru.nama}" class="guru-photo"></td>
            <td>${guru.nip}</td>
            <td><strong>${guru.nama}</strong></td>
            <td>${guru.mapel}</td>
            <td>${guru.telepon}</td>
            <td>
                <span class="status-badge ${guru.status === "Aktif" ? "status-aktif" : "status-tidak-aktif"}">
                    ${guru.status}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-view" onclick="viewGuru(${guru.id})" title="Lihat Detail">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" onclick="editGuru(${guru.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="confirmDelete(${guru.id})" title="Hapus">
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
    const mapelFilter = filterMapel.value;

    filteredData = dataGuru.filter((guru) => {
        const matchSearch =
            guru.nama.toLowerCase().includes(searchTerm) ||
            guru.nip.toLowerCase().includes(searchTerm) ||
            guru.mapel.toLowerCase().includes(searchTerm);
        const matchFilter = !mapelFilter || guru.mapel === mapelFilter;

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
    modalTitle.textContent = "Tambah Data Guru";
    formGuru.reset();
    modalGuru.classList.add("active");
}

// ========================================
// View Guru Detail
// ========================================
function viewGuru(id) {
    const guru = dataGuru.find((g) => g.id === id);
    if (!guru) return;

    alert(
        `Detail Guru:\n\nNama: ${guru.nama}\nNIP: ${guru.nip}\nMapel: ${guru.mapel}\nTelepon: ${guru.telepon}\nEmail: ${guru.email}\nAlamat: ${guru.alamat}\nStatus: ${guru.status}`,
    );
}

// ========================================
// Edit Guru
// ========================================
function editGuru(id) {
    const guru = dataGuru.find((g) => g.id === id);
    if (!guru) return;

    editingId = id;
    modalTitle.textContent = "Edit Data Guru";

    document.getElementById("nip").value = guru.nip;
    document.getElementById("nama").value = guru.nama;
    document.getElementById("mapel").value = guru.mapel;
    document.getElementById("telepon").value = guru.telepon;
    document.getElementById("email").value = guru.email || "";
    document.getElementById("status").value = guru.status;
    document.getElementById("alamat").value = guru.alamat || "";

    modalGuru.classList.add("active");
}

// ========================================
// Confirm Delete
// ========================================
function confirmDelete(id) {
    editingId = id;
    modalHapus.classList.add("active");

    btnKonfirmasiHapus.onclick = function () {
        deleteGuru(id);
    };
}

// ========================================
// Delete Guru
// ========================================
function deleteGuru(id) {
    dataGuru = dataGuru.filter((g) => g.id !== id);
    filteredData = filteredData.filter((g) => g.id !== id);

    closeDeleteModal();
    updateStatistics();
    renderTable();
    renderPagination();

    showNotification("Data guru berhasil dihapus!", "success");
}

// ========================================
// Handle Form Submit
// ========================================
function handleSubmit(e) {
    e.preventDefault();

    const formData = {
        nip: document.getElementById("nip").value,
        nama: document.getElementById("nama").value,
        mapel: document.getElementById("mapel").value,
        telepon: document.getElementById("telepon").value,
        email: document.getElementById("email").value,
        status: document.getElementById("status").value,
        alamat: document.getElementById("alamat").value,
        foto: `https://ui-avatars.com/api/?name=${encodeURIComponent(document.getElementById("nama").value)}&background=random&color=fff&size=128`,
    };

    if (editingId) {
        // Update existing
        const index = dataGuru.findIndex((g) => g.id === editingId);
        dataGuru[index] = { ...dataGuru[index], ...formData };
        showNotification("Data guru berhasil diupdate!", "success");
    } else {
        // Add new
        const newGuru = {
            id: Date.now(),
            ...formData,
        };
        dataGuru.unshift(newGuru);
        showNotification("Data guru berhasil ditambahkan!", "success");
    }

    filteredData = [...dataGuru];
    closeModal();
    updateStatistics();
    renderTable();
    renderPagination();
}

// ========================================
// Close Modal
// ========================================
function closeModal() {
    modalGuru.classList.remove("active");
    formGuru.reset();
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
