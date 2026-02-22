<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil Saya - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/siswa-profil.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body>

    <!-- Sidebar -->
    <nav class="sidebar">
        <div class="sidebar-brand">
            <img src="{{ asset('images/logo bbc.png') }}" alt="Logo">
            <p>SISTEM</p>
        </div>

        <ul class="sidebar-menu">
            <li>
                <a href="/dashboard-siswa">
                    <i class="fas fa-home"></i> Dashboard
                </a>
            </li>

            <li>
                <a href="/siswa/absensi">
                    <i class="fas fa-calendar-check"></i> Absensi Saya
                </a>
            </li>

            <li>
                <a href="/siswa/pelanggaran">
                    <i class="fas fa-exclamation-circle"></i> Pelanggaran Saya
                </a>
            </li>

            <li class="active">
                <a href="/siswa/profil">
                    <i class="fas fa-user"></i> Profil Saya
                </a>
            </li>
        </ul>

        <div class="sidebar-logout">
            <a href="/login">
                <i class="fas fa-sign-out-alt"></i> Logout
            </a>
        </div>
    </nav>

    <!-- Main Content -->
    <div class="main-content">

        <!-- Top Bar -->
        <div class="topbar">
            <div class="topbar-left">
                <h2>Profil Saya</h2>
                <p>Kelola informasi profil dan akun Anda</p>
            </div>
            <div class="topbar-icons">
                <button class="icon-btn"><i class="fas fa-bell"></i></button>
                <button class="icon-btn"><i class="fas fa-user"></i></button>
            </div>
        </div>

        <!-- Profile Header -->
        <div class="profile-header">
            <div class="profile-photo-section">
                <div class="photo-wrapper">
                    <img src="https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=200" alt="Profile Photo" id="profilePhoto">
                    <div class="photo-overlay">
                        <i class="fas fa-camera"></i>
                        <p>Ubah Foto</p>
                    </div>
                </div>
                <div class="photo-info">
                    <h3 id="namaLengkap">Wildan Maulana</h3>
                    <p><i class="fas fa-id-card"></i> NISN: <span id="nisn">0012345678</span></p>
                    <p><i class="fas fa-school"></i> Kelas: <span id="kelas">XII-1</span></p>
                    <span class="status-badge status-aktif">
                        <i class="fas fa-check-circle"></i> Aktif
                    </span>
                </div>
            </div>
        </div>

        <!-- Tab Navigation -->
        <div class="tab-navigation">
            <button class="tab-btn active" data-tab="profil">
                <i class="fas fa-user"></i> Informasi Profil
            </button>
            <button class="tab-btn" data-tab="akun">
                <i class="fas fa-lock"></i> Keamanan Akun
            </button>
        </div>

        <!-- Tab Content -->
        <div class="tab-content">

            <!-- Tab Profil -->
            <div class="tab-panel active" id="tab-profil">
                <div class="profile-card">
                    <div class="card-header">
                        <h3>Data Pribadi</h3>
                        <button class="btn-edit" id="btnEditProfil">
                            <i class="fas fa-edit"></i> Edit Profil
                        </button>
                    </div>
                    <div class="card-body">
                        <div class="info-grid">
                            <div class="info-item">
                                <label>Nama Lengkap</label>
                                <p id="viewNama">Wildan Maulana</p>
                                <input type="text" id="editNama" value="Ahmad Rivaldy Hidayat" style="display: none;">
                            </div>
                            <div class="info-item">
                                <label>NISN</label>
                                <p id="viewNisn">0012345678</p>
                            </div>
                            <div class="info-item">
                                <label>Jenis Kelamin</label>
                                <p id="viewGender">Laki-laki</p>
                                <select id="editGender" style="display: none;">
                                    <option value="Laki-laki">Laki-laki</option>
                                    <option value="Perempuan">Perempuan</option>
                                </select>
                            </div>
                            <div class="info-item">
                                <label>Tempat Lahir</label>
                                <p id="viewTempatLahir">Bandung</p>
                                <input type="text" id="editTempatLahir" value="Bandung" style="display: none;">
                            </div>
                            <div class="info-item">
                                <label>Tanggal Lahir</label>
                                <p id="viewTanggalLahir">19 05 2007</p>
                                <input type="date" id="editTanggalLahir" value="2006-05-15" style="display: none;">
                            </div>
                            <div class="info-item">
                                <label>No. Telepon</label>
                                <p id="viewTelepon">081234567890</p>
                                <input type="tel" id="editTelepon" value="081234567890" style="display: none;">
                            </div>
                            <div class="info-item full-width">
                                <label>Email</label>
                                <p id="viewEmail">wildan@gmail.com</p>
                                <input type="email" id="editEmail" value="ahmad.rivaldy@student.com" style="display: none;">
                            </div>
                            <div class="info-item full-width">
                                <label>Alamat</label>
                                <p id="viewAlamat">Kp. Cibodas</p>
                                <textarea id="editAlamat" rows="2" style="display: none;">Kp. Cibodas</textarea>
                            </div>
                        </div>
                        <div class="form-actions" id="formActions" style="display: none;">
                            <button class="btn-cancel" id="btnBatalEdit">
                                <i class="fas fa-times"></i> Batal
                            </button>
                            <button class="btn-save" id="btnSimpanProfil">
                                <i class="fas fa-save"></i> Simpan Perubahan
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Data Akademik -->
                <div class="profile-card">
                    <div class="card-header">
                        <h3>Data Akademik</h3>
                    </div>
                    <div class="card-body">
                        <div class="info-grid">
                            <div class="info-item">
                                <label>Kelas</label>
                                <p>XII RPL 2</p>
                            </div>
                            <div class="info-item">
                                <label>Jurusan</label>
                                <p>Rekayasa Perangkat Lunak</p>
                            </div>
                            <div class="info-item">
                                <label>Wali Kelas</label>
                                <p>Bu Siti Nurjanah, S.Pd</p>
                            </div>
                            <div class="info-item">
                                <label>Tahun Ajaran</label>
                                <p>2025/2026</p>
                            </div>
                            <div class="info-item">
                                <label>Status</label>
                                <p><span class="badge badge-aktif">Aktif</span></p>
                            </div>
                            <div class="info-item">
                                <label>Tanggal Masuk</label>
                                <p>15 Juli 2023</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Data Orang Tua -->
                <div class="profile-card">
                    <div class="card-header">
                        <h3>Data Orang Tua/Wali</h3>
                    </div>
                    <div class="card-body">
                        <div class="ortu-grid">
                            <div class="ortu-section">
                                <h4><i class="fas fa-male"></i> Ayah</h4>
                                <div class="info-item">
                                    <label>Nama</label>
                                    <p>Dadan</p>
                                </div>
                                <div class="info-item">
                                    <label>Pekerjaan</label>
                                    <p>Bos Sapi</p>
                                </div>
                                <div class="info-item">
                                    <label>No. Telepon</label>
                                    <p>081234567890</p>
                                </div>
                            </div>
                            <div class="ortu-section">
                                <h4><i class="fas fa-female"></i> Ibu</h4>
                                <div class="info-item">
                                    <label>Nama</label>
                                    <p>Siti Aisyah</p>
                                </div>
                                <div class="info-item">
                                    <label>Pekerjaan</label>
                                    <p>Ibu Rumah Tangga</p>
                                </div>
                                <div class="info-item">
                                    <label>No. Telepon</label>
                                    <p>081234567891</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tab Keamanan Akun -->
            <div class="tab-panel" id="tab-akun">
                <div class="profile-card">
                    <div class="card-header">
                        <h3>Ubah Password</h3>
                    </div>
                    <div class="card-body">
                        <form id="formPassword">
                            <div class="form-group">
                                <label>Password Lama <span class="required">*</span></label>
                                <div class="password-wrapper">
                                    <input type="password" id="passwordLama" required>
                                    <button type="button" class="toggle-password" data-target="passwordLama">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Password Baru <span class="required">*</span></label>
                                <div class="password-wrapper">
                                    <input type="password" id="passwordBaru" required>
                                    <button type="button" class="toggle-password" data-target="passwordBaru">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                                <small>Minimal 8 karakter, gunakan kombinasi huruf dan angka</small>
                            </div>
                            <div class="form-group">
                                <label>Konfirmasi Password Baru <span class="required">*</span></label>
                                <div class="password-wrapper">
                                    <input type="password" id="passwordKonfirmasi" required>
                                    <button type="button" class="toggle-password" data-target="passwordKonfirmasi">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="form-actions">
                                <button type="submit" class="btn-save">
                                    <i class="fas fa-key"></i> Ubah Password
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Informasi Akun -->
                <div class="profile-card">
                    <div class="card-header">
                        <h3>Informasi Akun</h3>
                    </div>
                    <div class="card-body">
                        <div class="info-grid">
                            <div class="info-item">
                                <label>Username</label>
                                <p>0012345678</p>
                            </div>
                            <div class="info-item">
                                <label>Terakhir Login</label>
                                <p>15 Februari 2026, 08:30 WIB</p>
                            </div>
                            <div class="info-item">
                                <label>Akun Dibuat</label>
                                <p>15 Juli 2023</p>
                            </div>
                            <div class="info-item">
                                <label>Status Akun</label>
                                <p><span class="badge badge-aktif">Aktif</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    </div>

    <script src="{{ asset('js/siswa-profil.js') }}"></script>
</body>

</html>