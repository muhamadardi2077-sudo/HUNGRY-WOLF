<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Guru - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="{{ asset('css/data-guru.css') }}">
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

            <li class="active">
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
                <h1>Data Guru</h1>
                <p>Kelola data guru dan tenaga pengajar</p>
            </div>
            <button class="btn-primary" id="btnTambahGuru">
                <i class="fas fa-plus"></i> Tambah Guru
            </button>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-box stat-total">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <p>Total Guru</p>
                    <h3 id="totalGuru">45</h3>
                </div>
            </div>

            <div class="stat-box stat-active">
                <div class="stat-icon">
                    <i class="fas fa-user-check"></i>
                </div>
                <div class="stat-info">
                    <p>Guru Aktif</p>
                    <h3 id="guruAktif">42</h3>
                </div>
            </div>

            <div class="stat-box stat-inactive">
                <div class="stat-icon">
                    <i class="fas fa-user-times"></i>
                </div>
                <div class="stat-info">
                    <p>Tidak Aktif</p>
                    <h3 id="guruTidakAktif">3</h3>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-section">
            <div class="table-header">
                <h2>Daftar Guru</h2>
                <div class="table-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari nama guru, NIP, atau mata pelajaran...">
                    </div>
                    <select id="filterMapel" class="filter-select">
                        <option value="">Semua Mata Pelajaran</option>
                        <option value="Matematika">Matematika</option>
                        <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                        <option value="Bahasa Inggris">Bahasa Inggris</option>
                        <option value="IPA">IPA</option>
                        <option value="IPS">IPS</option>
                        <option value="Pendidikan Agama">Pendidikan Agama</option>
                        <option value="Seni Budaya">Seni Budaya</option>
                        <option value="PJOK">PJOK</option>
                    </select>
                </div>
            </div>

            <div class="table-container">
                <table class="data-table" id="guruTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Foto</th>
                            <th>NIP</th>
                            <th>Nama Lengkap</th>
                            <th>Mata Pelajaran</th>
                            <th>No. Telepon</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="guruTableBody">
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

    <!-- Modal Tambah/Edit Guru -->
    <div class="modal" id="modalGuru">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Tambah Data Guru</h2>
                <button class="btn-close" id="btnCloseModal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form id="formGuru">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="nip">NIP <span class="required">*</span></label>
                            <input type="text" id="nip" name="nip" placeholder="Masukkan NIP" required>
                        </div>
                        <div class="form-group">
                            <label for="nama">Nama Lengkap <span class="required">*</span></label>
                            <input type="text" id="nama" name="nama" placeholder="Masukkan nama lengkap" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="mapel">Mata Pelajaran <span class="required">*</span></label>
                            <select id="mapel" name="mapel" required>
                                <option value="">Pilih Mata Pelajaran</option>
                                <option value="Matematika">Matematika</option>
                                <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                                <option value="Bahasa Inggris">Bahasa Inggris</option>
                                <option value="IPA">IPA</option>
                                <option value="IPS">IPS</option>
                                <option value="Pendidikan Agama">Pendidikan Agama</option>
                                <option value="Seni Budaya">Seni Budaya</option>
                                <option value="PJOK">PJOK</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="telepon">No. Telepon <span class="required">*</span></label>
                            <input type="tel" id="telepon" name="telepon" placeholder="08xxxxxxxxxx" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="email@example.com">
                        </div>
                        <div class="form-group">
                            <label for="status">Status <span class="required">*</span></label>
                            <select id="status" name="status" required>
                                <option value="Aktif">Aktif</option>
                                <option value="Tidak Aktif">Tidak Aktif</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="alamat">Alamat</label>
                        <textarea id="alamat" name="alamat" rows="3" placeholder="Masukkan alamat lengkap"></textarea>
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
                    <p>Apakah Anda yakin ingin menghapus data guru ini?</p>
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

    <script src="{{ asset('js/data-guru.js') }}"></script>
</body>

</html>