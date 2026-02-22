<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Siswa - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="{{ asset('css/data-siswa.css') }}">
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
                <a href="/dashboard">
                    <i class="fas fa-home"></i> &nbsp; Dashboard
                </a>
            </li>

            <li>
                <a href="/data-guru">
                    <i class="fas fa-chalkboard-teacher"></i> &nbsp; Data Guru
                </a>
            </li>

            <li class="active">
                <a href="/data-siswa">
                    <i class="fas fa-user-graduate"></i> &nbsp; Data Siswa
                </a>
            </li>

            <li>
                <a href="/data-orang-tua">
                    <i class="fas fa-users"></i> &nbsp; Data Orang Tua
                </a>
            </li>

            <li>
                <a href="/absensi">
                    <i class="fas fa-calendar-check"></i> &nbsp; Absensi
                </a>
            </li>

            <li>
                <a href="/pelanggaran">
                    <i class="fas fa-exclamation-circle"></i> &nbsp; Pelanggaran
                </a>
            </li>
        </ul>

        <li class="menu-logout">
            <a href="#"><i class="fas fa-sign-out-alt"></i> &nbsp; Logout</a>
        </li>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Top Header -->
        <div class="top-header">
            <div class="header-box"><i class="fas fa-search"></i></div>
            <div class="header-box"><i class="fas fa-bell"></i></div>
            <div class="header-box"><i class="fas fa-cog"></i></div>
            <div class="header-box"><i class="fas fa-user"></i></div>
        </div>

        <!-- Page Header -->
        <div class="page-header">
            <div>
                <h1>Data Siswa</h1>
                <p>Kelola data siswa dan informasi akademik</p>
            </div>
            <button class="btn-primary" id="btnTambahSiswa">
                <i class="fas fa-plus"></i> Tambah Siswa
            </button>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-box stat-total">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <p>Total Siswa</p>
                    <h3 id="totalSiswa">3</h3>
                </div>
            </div>

            <div class="stat-box stat-laki">
                <div class="stat-icon">
                    <i class="fas fa-mars"></i>
                </div>
                <div class="stat-info">
                    <p>Laki-Laki</p>
                    <h3 id="totalLaki">3</h3>
                </div>
            </div>

            <div class="stat-box stat-perempuan">
                <div class="stat-icon">
                    <i class="fas fa-venus"></i>
                </div>
                <div class="stat-info">
                    <p>Perempuan</p>
                    <h3 id="totalPerempuan">0</h3>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-section">
            <div class="table-header">
                <h2>Daftar Siswa</h2>
                <div class="table-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari nama siswa, NISN, atau kelas...">
                    </div>
                    <select id="filterKelas" class="filter-select">
                        <option value="">Semua Kelas</option>
                        <option value="XII BDP 1">XII BDP 1</option>
                        <option value="XII BDP 2">XII BDP 2</option>
                        <option value="XII BDP 3">XII BDP 3</option>
                        <option value="XII RPL 1">XII RPL 1</option>
                        <option value="XII RPL 2">XII RPL 2</option>
                        <option value="XII RPL 3">XII RPL 3</option>
                        <option value="XII DKV 1">XII DKV 1</option>
                        <option value="XII DKV 2">XII DKV 2</option>
                        <option value="XII DKV 3">XII DKV 3</option>

                    </select>
                    <select id="filterJK" class="filter-select">
                        <option value="">Semua Jenis Kelamin</option>
                        <option value="L">Laki-Laki</option>
                        <option value="P">Perempuan</option>
                    </select>
                </div>
            </div>

            <div class="table-container">
                <table class="data-table" id="siswaTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Foto</th>
                            <th>NISN</th>
                            <th>Nama Lengkap</th>
                            <th>Kelas</th>
                            <th>Jenis Kelamin</th>
                            <th>Tanggal Lahir</th>
                            <th>No. Telepon</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="siswaTableBody">
                        <!-- Data diisi oleh JavaScript -->
                    </tbody>
                </table>
            </div>

            <!-- Pagination -->
            <div class="pagination" id="pagination">
                <!-- Pagination diisi oleh JavaScript -->
            </div>
        </div>
    </main>

    <!-- Modal Tambah/Edit Siswa -->
    <div class="modal" id="modalSiswa">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Tambah Data Siswa</h2>
                <button class="btn-close" id="btnCloseModal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formSiswa">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="nisn">NISN <span class="required">*</span></label>
                            <input type="text" id="nisn" name="nisn" placeholder="Masukkan NISN" required>
                        </div>
                        <div class="form-group">
                            <label for="nama">Nama Lengkap <span class="required">*</span></label>
                            <input type="text" id="nama" name="nama" placeholder="Masukkan nama lengkap" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="kelas">Kelas <span class="required">*</span></label>
                            <select id="kelas" name="kelas" required>
                                <option value="">Pilih Kelas</option>
                                <option value="XII BDP 1">XII BDP 1</option>
                                <option value="XII BDP 2">XII BDP 2</option>
                                <option value="XII BDP 3">XII BDP 3</option>
                                <option value="XII RPL 1">XII RPL 1</option>
                                <option value="XII RPL 2">XII RPL 2</option>
                                <option value="XII RPL 3">XII RPL 3</option>
                                <option value="XII DKV 1">XII DKV 1</option>
                                <option value="XII DKV 2">XII DKV 2</option>
                                <option value="XII DKV 3">XII DKV 3</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="jenisKelamin">Jenis Kelamin <span class="required">*</span></label>
                            <select id="jenisKelamin" name="jenisKelamin" required>
                                <option value="">Pilih Jenis Kelamin</option>
                                <option value="L">Laki-Laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="tempatLahir">Tempat Lahir <span class="required">*</span></label>
                            <input type="text" id="tempatLahir" name="tempatLahir" placeholder="Kota kelahiran" required>
                        </div>
                        <div class="form-group">
                            <label for="tanggalLahir">Tanggal Lahir <span class="required">*</span></label>
                            <input type="date" id="tanggalLahir" name="tanggalLahir" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="telepon">No. Telepon</label>
                            <input type="tel" id="telepon" name="telepon" placeholder="08xxxxxxxxxx">
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="email@example.com">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="namaOrangTua">Nama Orang Tua/Wali <span class="required">*</span></label>
                            <input type="text" id="namaOrangTua" name="namaOrangTua" placeholder="Nama orang tua" required>
                        </div>
                        <div class="form-group">
                            <label for="status">Status <span class="required">*</span></label>
                            <select id="status" name="status" required>
                                <option value="Aktif">Aktif</option>
                                <option value="Tidak Aktif">Tidak Aktif</option>
                                <option value="Lulus">Lulus</option>
                                <option value="Pindah">Pindah</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="alamat">Alamat <span class="required">*</span></label>
                        <textarea id="alamat" name="alamat" rows="3" placeholder="Masukkan alamat lengkap" required></textarea>
                    </div>

                    <div class="form-group">
                        <label for="foto">Foto Profil</label>
                        <input type="file" id="foto" name="foto" accept="image/*">
                        <small>Format: JPG, PNG (Max 2MB)</small>
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-secondary" id="btnBatal">Batal</button>
                    <button type="submit" class="btn-primary" id="btnSimpan">
                        <i class="fas fa-save"></i> Simpan Data
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal Konfirmasi Hapus -->
    <div class="modal" id="modalHapus">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h2>Konfirmasi Hapus</h2>
                <button class="btn-close" id="btnCloseHapus">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="delete-confirm">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Apakah Anda yakin ingin menghapus data siswa ini?</p>
                    <p class="delete-warning">Data yang dihapus tidak dapat dikembalikan!</p>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-secondary" id="btnBatalHapus">Batal</button>
                <button type="button" class="btn-danger" id="btnKonfirmasiHapus">
                    <i class="fas fa-trash"></i> Ya, Hapus
                </button>
            </div>
        </div>
    </div>

    <script src="{{ asset('js/data-siswa.js') }}"></script>
</body>

</html>