<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Orang Tua/Wali - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="{{ asset('css/data-orang-tua.css') }}">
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

            <li class="active">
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
                <h1>Data Orang Tua/Wali</h1>
                <p>Kelola data orang tua dan wali siswa</p>
            </div>
            <button class="btn-primary" id="btnTambahOrangTua">
                <i class="fas fa-plus"></i> Tambah Orang Tua
            </button>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-box stat-total">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <p>Total Orang Tua</p>
                    <h3 id="totalOrangTua">3</h3>
                </div>
            </div>

            <div class="stat-box stat-ayah">
                <div class="stat-icon">
                    <i class="fas fa-male"></i>
                </div>
                <div class="stat-info">
                    <p>Ayah</p>
                    <h3 id="totalAyah">2</h3>
                </div>
            </div>

            <div class="stat-box stat-ibu">
                <div class="stat-icon">
                    <i class="fas fa-female"></i>
                </div>
                <div class="stat-info">
                    <p>Ibu</p>
                    <h3 id="totalIbu">1</h3>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-section">
            <div class="table-header">
                <h2>Daftar Orang Tua/Wali Siswa</h2>
                <div class="table-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari nama orang tua atau siswa...">
                    </div>
                    <select id="filterStatus" class="filter-select">
                        <option value="">Semua Status</option>
                        <option value="Ayah Kandung">Ayah Kandung</option>
                        <option value="Ibu Kandung">Ibu Kandung</option>
                        <option value="Wali">Wali</option>
                    </select>
                </div>
            </div>

            <div class="table-container">
                <table class="data-table" id="orangTuaTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Nama Orang Tua/Wali</th>
                            <th>Status</th>
                            <th>Nama Siswa</th>
                            <th>Pekerjaan</th>
                            <th>No. Telepon</th>
                            <th>Email</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="orangTuaTableBody">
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

    <!-- Modal Tambah/Edit Orang Tua -->
    <div class="modal" id="modalOrangTua">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Tambah Data Orang Tua/Wali</h2>
                <button class="btn-close" id="btnCloseModal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formOrangTua">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="namaOrangTua">Nama Orang Tua/Wali <span class="required">*</span></label>
                            <input type="text" id="namaOrangTua" name="namaOrangTua" placeholder="Masukkan nama lengkap" required>
                        </div>
                        <div class="form-group">
                            <label for="status">Status <span class="required">*</span></label>
                            <select id="status" name="status" required>
                                <option value="">Pilih Status</option>
                                <option value="Ayah Kandung">Ayah Kandung</option>
                                <option value="Ibu Kandung">Ibu Kandung</option>
                                <option value="Wali">Wali</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="namaSiswa">Nama Siswa <span class="required">*</span></label>
                            <input type="text" id="namaSiswa" name="namaSiswa" placeholder="Nama siswa" required>
                        </div>
                        <div class="form-group">
                            <label for="pekerjaan">Pekerjaan <span class="required">*</span></label>
                            <input type="text" id="pekerjaan" name="pekerjaan" placeholder="Pekerjaan" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="telepon">No. Telepon <span class="required">*</span></label>
                            <input type="tel" id="telepon" name="telepon" placeholder="08xxxxxxxxxx" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="email@example.com">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="alamat">Alamat</label>
                        <textarea id="alamat" name="alamat" rows="3" placeholder="Masukkan alamat lengkap"></textarea>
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
                    <p>Apakah Anda yakin ingin menghapus data orang tua/wali ini?</p>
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

    <script src="{{ asset('js/data-orang-tua.js') }}"></script>
</body>

</html>