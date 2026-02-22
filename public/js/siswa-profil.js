// ========================================
// PROFIL SISWA
// ========================================

// Dummy Data
const profilData = {
    nama: "Wildan Maulana",
    nisn: "0012345678",
    kelas: "XIIRPL 2",
    jenis_kelamin: "Laki-laki",
    tempat_lahir: "Bandung",
    tanggal_lahir: "2007 05 19",
    telepon: "081234567890",
    email: "wildan@gmail.com",
    alamat: "Kp.cibodas",
    foto: "https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=200",
};

let isEditing = false;

// Init
document.addEventListener("DOMContentLoaded", function () {
    loadProfilData();
    initTabs();
    initEditProfil();
    initPasswordToggle();
    initFormPassword();
});

// Load Data Profil
function loadProfilData() {
    document.getElementById("namaLengkap").textContent = profilData.nama;
    document.getElementById("nisn").textContent = profilData.nisn;
    document.getElementById("kelas").textContent = profilData.kelas;
    document.getElementById("profilePhoto").src = profilData.foto;

    // Tab Profil
    document.getElementById("viewNama").textContent = profilData.nama;
    document.getElementById("viewNisn").textContent = profilData.nisn;
    document.getElementById("viewGender").textContent =
        profilData.jenis_kelamin;
    document.getElementById("viewTempatLahir").textContent =
        profilData.tempat_lahir;
    document.getElementById("viewTanggalLahir").textContent = formatTanggal(
        profilData.tanggal_lahir,
    );
    document.getElementById("viewTelepon").textContent = profilData.telepon;
    document.getElementById("viewEmail").textContent = profilData.email;
    document.getElementById("viewAlamat").textContent = profilData.alamat;

    // Edit fields
    document.getElementById("editNama").value = profilData.nama;
    document.getElementById("editGender").value = profilData.jenis_kelamin;
    document.getElementById("editTempatLahir").value = profilData.tempat_lahir;
    document.getElementById("editTanggalLahir").value =
        profilData.tanggal_lahir;
    document.getElementById("editTelepon").value = profilData.telepon;
    document.getElementById("editEmail").value = profilData.email;
    document.getElementById("editAlamat").value = profilData.alamat;
}

// Format Tanggal
function formatTanggal(tanggal) {
    const date = new Date(tanggal);
    const options = { day: "numeric", month: "long", year: "numeric" };
    return date.toLocaleDateString("id-ID", options);
}

// Init Tabs
function initTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
            const targetTab = this.dataset.tab;

            // Remove active class
            tabBtns.forEach((b) => b.classList.remove("active"));
            tabPanels.forEach((p) => p.classList.remove("active"));

            // Add active class
            this.classList.add("active");
            document.getElementById(`tab-${targetTab}`).classList.add("active");
        });
    });
}

// Init Edit Profil
function initEditProfil() {
    const btnEdit = document.getElementById("btnEditProfil");
    const btnBatal = document.getElementById("btnBatalEdit");
    const btnSimpan = document.getElementById("btnSimpanProfil");

    btnEdit.addEventListener("click", toggleEditMode);
    btnBatal.addEventListener("click", cancelEdit);
    btnSimpan.addEventListener("click", saveProfile);
}

// Toggle Edit Mode
function toggleEditMode() {
    isEditing = !isEditing;

    const viewFields = [
        "viewNama",
        "viewGender",
        "viewTempatLahir",
        "viewTanggalLahir",
        "viewTelepon",
        "viewEmail",
        "viewAlamat",
    ];
    const editFields = [
        "editNama",
        "editGender",
        "editTempatLahir",
        "editTanggalLahir",
        "editTelepon",
        "editEmail",
        "editAlamat",
    ];

    if (isEditing) {
        // Show edit fields
        viewFields.forEach(
            (id) => (document.getElementById(id).style.display = "none"),
        );
        editFields.forEach(
            (id) => (document.getElementById(id).style.display = "block"),
        );
        document.getElementById("formActions").style.display = "flex";
        document.getElementById("btnEditProfil").style.display = "none";
    } else {
        // Show view fields
        viewFields.forEach(
            (id) => (document.getElementById(id).style.display = "block"),
        );
        editFields.forEach(
            (id) => (document.getElementById(id).style.display = "none"),
        );
        document.getElementById("formActions").style.display = "none";
        document.getElementById("btnEditProfil").style.display = "flex";
    }
}

// Cancel Edit
function cancelEdit() {
    toggleEditMode();
    loadProfilData(); // Reset to original values
}

// Save Profile
function saveProfile() {
    // Get values
    profilData.nama = document.getElementById("editNama").value;
    profilData.jenis_kelamin = document.getElementById("editGender").value;
    profilData.tempat_lahir = document.getElementById("editTempatLahir").value;
    profilData.tanggal_lahir =
        document.getElementById("editTanggalLahir").value;
    profilData.telepon = document.getElementById("editTelepon").value;
    profilData.email = document.getElementById("editEmail").value;
    profilData.alamat = document.getElementById("editAlamat").value;

    // Update display
    loadProfilData();
    toggleEditMode();

    alert("Profil berhasil diperbarui!");
}

// Init Password Toggle
function initPasswordToggle() {
    const toggleBtns = document.querySelectorAll(".toggle-password");

    toggleBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
            const targetId = this.dataset.target;
            const input = document.getElementById(targetId);
            const icon = this.querySelector("i");

            if (input.type === "password") {
                input.type = "text";
                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");
            } else {
                input.type = "password";
                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");
            }
        });
    });
}

// Init Form Password
function initFormPassword() {
    const form = document.getElementById("formPassword");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const passwordLama = document.getElementById("passwordLama").value;
        const passwordBaru = document.getElementById("passwordBaru").value;
        const passwordKonfirmasi =
            document.getElementById("passwordKonfirmasi").value;

        // Validation
        if (passwordBaru.length < 8) {
            alert("Password baru minimal 8 karakter!");
            return;
        }

        if (passwordBaru !== passwordKonfirmasi) {
            alert("Password baru dan konfirmasi password tidak cocok!");
            return;
        }

        // Success (dummy)
        alert("Password berhasil diubah!");
        form.reset();

        // Nanti kalau udah connect ke backend:
        // sendPasswordChange(passwordLama, passwordBaru);
    });
}
