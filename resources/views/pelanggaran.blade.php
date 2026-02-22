<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pelanggaran - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="{{ asset('css/pelanggaran.css') }}">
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

            <li>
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

            <li class="active">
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
                <h1>Data Pelanggaran Siswa</h1>
                <p>Kelola dan pantau pelanggaran tata tertib siswa</p>
            </div>
            <div class="header-actions">
                <button class="btn-primary" id="btnTambahPelanggaran">
                    <i class="fas fa-plus"></i> Tambah Pelanggaran
                </button>
                <button class="btn-secondary" id="btnExportPelanggaran">
                    <i class="fas fa-file-excel"></i> Export Laporan
                </button>
            </div>
        </div>

        <!-- Filter Section -->
        <div class="filter-section">
            <div class="filter-group">
                <label><i class="fas fa-calendar"></i> Tanggal:</label>
                <input type="date" id="filterTanggal" class="date-input">
            </div>
            <div class="filter-group">
                <label><i class="fas fa-school"></i> Kelas:</label>
                <select id="filterKelas" class="filter-select">
                    <option value="">Semua Kelas</option>
                    <option value="X IPA 1">X IPA 1</option>
                    <option value="X IPA 2">X IPA 2</option>
                    <option value="X IPS 1">X IPS 1</option>
                    <option value="XI IPA 1">XI IPA 1</option>
                    <option value="XI IPS 1">XI IPS 1</option>
                    <option value="XII IPA 1">XII IPA 1</option>
                    <option value="XII IPS 1">XII IPS 1</option>
                </select>
            </div>
            <div class="filter-group">
                <label><i class="fas fa-layer-group"></i> Kategori:</label>
                <select id="filterKategori" class="filter-select">
                    <option value="">Semua Kategori</option>
                    <option value="Ringan">Ringan</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Berat">Berat</option>
                </select>
            </div>
            <button class="btn-filter" id="btnApplyFilter">
                <i class="fas fa-search"></i> Terapkan
            </button>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-box stat-total">
                <div class="stat-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="stat-info">
                    <p>Total Pelanggaran</p>
                    <h3 id="totalPelanggaran">15</h3>
                </div>
            </div>

            <div class="stat-box stat-ringan">
                <div class="stat-icon">
                    <i class="fas fa-info-circle"></i>
                </div>
                <div class="stat-info">
                    <p>Ringan</p>
                    <h3 id="totalRingan">8</h3>
                </div>
            </div>

            <div class="stat-box stat-sedang">
                <div class="stat-icon">
                    <i class="fas fa-exclamation-circle"></i>
                </div>
                <div class="stat-info">
                    <p>Sedang</p>
                    <h3 id="totalSedang">5</h3>
                </div>
            </div>

            <div class="stat-box stat-berat">
                <div class="stat-icon">
                    <i class="fas fa-ban"></i>
                </div>
                <div class="stat-info">
                    <p>Berat</p>
                    <h3 id="totalBerat">2</h3>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-section">
            <div class="table-header">
                <h2>Daftar Pelanggaran</h2>
                <div class="table-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari nama siswa atau jenis pelanggaran...">
                    </div>
                </div>
            </div>

            <div class="table-container">
                <table class="data-table" id="pelanggaranTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Tanggal</th>
                            <th>Foto</th>
                            <th>NISN</th>
                            <th>Nama Siswa</th>
                            <th>Kelas</th>
                            <th>Jenis Pelanggaran</th>
                            <th>Kategori</th>
                            <th>Poin</th>
                            <th>Sanksi</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="pelanggaranTableBody">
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

    <!-- Modal Tambah/Edit Pelanggaran -->
    <div class="modal" id="modalPelanggaran">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Tambah Data Pelanggaran</h2>
                <button class="btn-close" id="btnCloseModal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formPelanggaran">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="tanggal">Tanggal <span class="required">*</span></label>
                            <input type="date" id="tanggal" name="tanggal" required>
                        </div>
                        <div class="form-group">
                            <label for="siswaSelect">Nama Siswa <span class="required">*</span></label>
                            <select id="siswaSelect" name="siswaSelect" required>
                                <option value="">Pilih Siswa</option>
                                <!-- Options diisi oleh JavaScript -->
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="jenisPelanggaran">Jenis Pelanggaran <span class="required">*</span></label>
                            <select id="jenisPelanggaran" name="jenisPelanggaran" required>
                                <option value="">Pilih Jenis Pelanggaran</option>
                                <option value="Terlambat Masuk Kelas">Terlambat Masuk Kelas</option>
                                <option value="Tidak Memakai Seragam Lengkap">Tidak Memakai Seragam Lengkap</option>
                                <option value="Tidak Mengerjakan Tugas">Tidak Mengerjakan Tugas</option>
                                <option value="Membuat Keributan di Kelas">Membuat Keributan di Kelas</option>
                                <option value="Bolos Sekolah">Bolos Sekolah</option>
                                <option value="Merokok di Area Sekolah">Merokok di Area Sekolah</option>
                                <option value="Berkelahi">Berkelahi</option>
                                <option value="Membawa HP ke Sekolah">Membawa HP ke Sekolah</option>
                                <option value="Tidak Hormat ke Guru">Tidak Hormat ke Guru</option>
                                <option value="Vandalisme">Vandalisme</option>
                                <option value="Lainnya">Lainnya</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="kategori">Kategori <span class="required">*</span></label>
                            <select id="kategori" name="kategori" required>
                                <option value="">Pilih Kategori</option>
                                <option value="Ringan">Ringan (1-10 poin)</option>
                                <option value="Sedang">Sedang (11-25 poin)</option>
                                <option value="Berat">Berat (26-50 poin)</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="poin">Poin Pelanggaran <span class="required">*</span></label>
                            <input type="number" id="poin" name="poin" min="1" max="50" placeholder="Masukkan poin" required>
                        </div>
                        <div class="form-group">
                            <label for="sanksi">Sanksi <span class="required">*</span></label>
                            <select id="sanksi" name="sanksi" required>
                                <option value="">Pilih Sanksi</option>
                                <option value="Teguran Lisan">Teguran Lisan</option>
                                <option value="Teguran Tertulis">Teguran Tertulis</option>
                                <option value="Panggilan Orang Tua">Panggilan Orang Tua</option>
                                <option value="Skorsing 1 Hari">Skorsing 1 Hari</option>
                                <option value="Skorsing 3 Hari">Skorsing 3 Hari</option>
                                <option value="Skorsing 1 Minggu">Skorsing 1 Minggu</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="kronologi">Kronologi Kejadian <span class="required">*</span></label>
                        <textarea id="kronologi" name="kronologi" rows="4" placeholder="Jelaskan kronologi pelanggaran..." required></textarea>
                    </div>

                    <div class="form-group">
                        <label for="status">Status</label>
                        <select id="status" name="status">
                            <option value="Proses">Proses</option>
                            <option value="Selesai">Selesai</option>
                        </select>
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

    <!-- Modal Detail Pelanggaran -->
    <div class="modal" id="modalDetail">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Detail Pelanggaran</h2>
                <button class="btn-close" id="btnCloseDetail">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="detail-container" id="detailContainer">
                    <!-- Detail akan diisi oleh JavaScript -->
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-primary" id="btnTutupDetail">Tutup</button>
            </div>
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
                    <p>Apakah Anda yakin ingin menghapus data pelanggaran ini?</p>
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

    <script src="{{ asset('js/pelanggaran.js') }}"></script>
</body>

</html>