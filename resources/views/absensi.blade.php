<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Absensi - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="{{ asset('css/absensi.css') }}">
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

            <li class="active">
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
                <h1>Absensi Siswa</h1>
                <p>Kelola dan rekap absensi harian siswa</p>
            </div>
            <div class="header-actions">
                <button class="btn-primary" id="btnInputAbsensi">
                    <i class="fas fa-clipboard-check"></i> Input Absensi
                </button>
                <button class="btn-secondary" id="btnRekapAbsensi">
                    <i class="fas fa-file-excel"></i> Export Rekap
                </button>
            </div>
        </div>

        <!-- Date & Filter Section -->
        <div class="filter-section">
            <div class="date-picker-group">
                <label><i class="fas fa-calendar"></i> Tanggal:</label>
                <input type="date" id="filterTanggal" class="date-input">
            </div>
            <div class="filter-group">
                <label><i class="fas fa-school"></i> Kelas:</label>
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
            </div>
            <div class="filter-group">
                <label><i class="fas fa-filter"></i> Status:</label>
                <select id="filterStatus" class="filter-select">
                    <option value="">Semua Status</option>
                    <option value="Hadir">Hadir</option>
                    <option value="Izin">Izin</option>
                    <option value="Sakit">Sakit</option>
                    <option value="Alpa">Alpa</option>
                </select>
            </div>
            <button class="btn-filter" id="btnApplyFilter">
                <i class="fas fa-search"></i> Terapkan
            </button>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-box stat-hadir">
                <div class="stat-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="stat-info">
                    <p>Hadir</p>
                    <h3 id="totalHadir">45</h3>
                </div>
            </div>

            <div class="stat-box stat-izin">
                <div class="stat-icon">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="stat-info">
                    <p>Izin</p>
                    <h3 id="totalIzin">3</h3>
                </div>
            </div>

            <div class="stat-box stat-sakit">
                <div class="stat-icon">
                    <i class="fas fa-notes-medical"></i>
                </div>
                <div class="stat-info">
                    <p>Sakit</p>
                    <h3 id="totalSakit">2</h3>
                </div>
            </div>

            <div class="stat-box stat-alpa">
                <div class="stat-icon">
                    <i class="fas fa-times-circle"></i>
                </div>
                <div class="stat-info">
                    <p>Alpa</p>
                    <h3 id="totalAlpa">0</h3>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-section">
            <div class="table-header">
                <h2>Daftar Absensi Hari Ini</h2>
                <div class="table-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari nama siswa atau NISN...">
                    </div>
                </div>
            </div>

            <div class="table-container">
                <table class="data-table" id="absensiTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Foto</th>
                            <th>NISN</th>
                            <th>Nama Siswa</th>
                            <th>Kelas</th>
                            <th>Tanggal</th>
                            <th>Jam Masuk</th>
                            <th>Status</th>
                            <th>Keterangan</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="absensiTableBody">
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

    <!-- Modal Input Absensi -->
    <div class="modal" id="modalAbsensi">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h2 id="modalTitle">Input Absensi Siswa</h2>
                <button class="btn-close" id="btnCloseModal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formAbsensi">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="tanggal">Tanggal <span class="required">*</span></label>
                            <input type="date" id="tanggal" name="tanggal" required>
                        </div>
                        <div class="form-group">
                            <label for="kelasInput">Kelas <span class="required">*</span></label>
                            <select id="kelasInput" name="kelasInput" required>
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
                    </div>

                    <div class="siswa-list" id="siswaList">
                        <!-- Daftar siswa akan dimuat di sini -->
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-secondary" id="btnBatal">Batal</button>
                    <button type="submit" class="btn-primary" id="btnSimpan">
                        <i class="fas fa-save"></i> Simpan Absensi
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal Edit Absensi -->
    <div class="modal" id="modalEditAbsensi">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h2>Edit Absensi</h2>
                <button class="btn-close" id="btnCloseEdit">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formEditAbsensi">
                <div class="modal-body">
                    <div class="form-group">
                        <label>Nama Siswa</label>
                        <input type="text" id="editNamaSiswa" readonly style="background: #f1f5f9;">
                    </div>

                    <div class="form-group">
                        <label for="editStatus">Status <span class="required">*</span></label>
                        <select id="editStatus" name="editStatus" required>
                            <option value="Hadir">Hadir</option>
                            <option value="Izin">Izin</option>
                            <option value="Sakit">Sakit</option>
                            <option value="Alpa">Alpa</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="editJamMasuk">Jam Masuk</label>
                        <input type="time" id="editJamMasuk" name="editJamMasuk">
                    </div>

                    <div class="form-group">
                        <label for="editKeterangan">Keterangan</label>
                        <textarea id="editKeterangan" name="editKeterangan" rows="3" placeholder="Tambahkan keterangan..."></textarea>
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-secondary" id="btnBatalEdit">Batal</button>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-save"></i> Update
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
                    <p>Apakah Anda yakin ingin menghapus data absensi ini?</p>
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

    <script src="{{ asset('js/absensi.js') }}"></script>
</body>

</html>