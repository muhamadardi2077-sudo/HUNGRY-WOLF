<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Absensi Anak - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/ortu-absensi.css') }}">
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
                <a href="/dashboard-ortu">
                    <i class="fas fa-home"></i> Dashboard
                </a>
            </li>

            <li class="active">
                <a href="/ortu/absensi">
                    <i class="fas fa-calendar-check"></i> Absensi Anak
                </a>
            </li>

            <li>
                <a href="/ortu/pelanggaran">
                    <i class="fas fa-exclamation-circle"></i> Pelanggaran Anak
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
                <h2>Absensi Anak</h2>
                <p>Pantau kehadiran <span id="namaAnak">Wildan Maulana</span> di sekolah</p>
            </div>
            <div class="topbar-icons">
                <button class="icon-btn"><i class="fas fa-bell"></i></button>
                <button class="icon-btn"><i class="fas fa-user"></i></button>
            </div>
        </div>

        <!-- Anak Info Mini -->
        <div class="anak-mini-card">
            <img src="https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=80" alt="Foto Anak" id="fotoAnak">
            <div class="anak-mini-info">
                <h3 id="namaSiswa">Wildan Maulana</h3>
                <p><i class="fas fa-id-card"></i> NISN: <span id="nisn">0012345678</span> | <i class="fas fa-school"></i> Kelas: <span id="kelas">XII RPL 2</span></p>
            </div>
        </div>

        <!-- Filter Section -->
        <div class="filter-card">
            <div class="filter-group">
                <label>Periode:</label>
                <select id="filterPeriode" class="filter-select">
                    <option value="bulan">Bulan Ini</option>
                    <option value="semester">Semester Ini</option>
                    <option value="tahun">Tahun Ajaran</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Bulan:</label>
                <select id="filterBulan" class="filter-select">
                    <option value="02">Februari 2026</option>
                    <option value="01">Januari 2026</option>
                    <option value="12">Desember 2025</option>
                    <option value="11">November 2025</option>
                </select>
            </div>
            <button class="btn-filter" id="btnFilter">
                <i class="fas fa-filter"></i> Filter
            </button>
        </div>

        <!-- Rekap Cards -->
        <div class="rekap-grid">
            <div class="rekap-card rekap-hadir">
                <div class="rekap-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="rekap-content">
                    <h3 id="rekapHadir">18</h3>
                    <p>Hari Hadir</p>
                    <span class="rekap-percent">90%</span>
                </div>
            </div>

            <div class="rekap-card rekap-sakit">
                <div class="rekap-icon">
                    <i class="fas fa-notes-medical"></i>
                </div>
                <div class="rekap-content">
                    <h3 id="rekapSakit">1</h3>
                    <p>Hari Sakit</p>
                    <span class="rekap-percent">5%</span>
                </div>
            </div>

            <div class="rekap-card rekap-izin">
                <div class="rekap-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="rekap-content">
                    <h3 id="rekapIzin">1</h3>
                    <p>Hari Izin</p>
                    <span class="rekap-percent">5%</span>
                </div>
            </div>

            <div class="rekap-card rekap-alpha">
                <div class="rekap-icon">
                    <i class="fas fa-times-circle"></i>
                </div>
                <div class="rekap-content">
                    <h3 id="rekapAlpha">0</h3>
                    <p>Hari Alpha</p>
                    <span class="rekap-percent">0%</span>
                </div>
            </div>

            <div class="rekap-card rekap-total">
                <div class="rekap-icon">
                    <i class="fas fa-calendar"></i>
                </div>
                <div class="rekap-content">
                    <h3 id="rekapTotal">20</h3>
                    <p>Total Hari Efektif</p>
                    <span class="rekap-percent">Feb 2026</span>
                </div>
            </div>
        </div>

        <!-- Chart Section -->
        <div class="chart-section">
            <div class="chart-card">
                <div class="card-header">
                    <h3>Grafik Kehadiran Anak</h3>
                    <div class="chart-legend">
                        <span class="legend-item hadir"><i class="fas fa-square"></i> Hadir</span>
                        <span class="legend-item sakit"><i class="fas fa-square"></i> Sakit</span>
                        <span class="legend-item izin"><i class="fas fa-square"></i> Izin</span>
                        <span class="legend-item alpha"><i class="fas fa-square"></i> Alpha</span>
                    </div>
                </div>
                <div class="chart-container">
                    <canvas id="absensiChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="table-card">
            <div class="card-header">
                <h3>Riwayat Absensi Detail</h3>
                <div class="header-controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchInput" placeholder="Cari tanggal...">
                    </div>
                    <select id="filterStatus" class="filter-dropdown">
                        <option value="">Semua Status</option>
                        <option value="Hadir">Hadir</option>
                        <option value="Sakit">Sakit</option>
                        <option value="Izin">Izin</option>
                        <option value="Alpha">Alpha</option>
                    </select>
                </div>
            </div>

            <div class="table-container">
                <table class="absensi-table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Tanggal</th>
                            <th>Hari</th>
                            <th>Status</th>
                            <th>Waktu Absen</th>
                            <th>Keterangan</th>
                        </tr>
                    </thead>
                    <tbody id="tableBody">
                        <!-- Data from JavaScript -->
                    </tbody>
                </table>
            </div>

            <div class="pagination" id="pagination">
                <!-- Pagination from JavaScript -->
            </div>
        </div>

        <!-- Info Banner -->
        <div class="info-banner">
            <i class="fas fa-info-circle"></i>
            <div>
                <h4>Catatan untuk Orang Tua</h4>
                <p><strong>Kehadiran minimal 90%</strong> dari total hari efektif diperlukan agar anak dapat mengikuti ujian akhir semester. Jika anak berhalangan hadir, mohon segera hubungi wali kelas dan sertakan surat keterangan dokter (untuk sakit) atau surat izin. Pantau kehadiran anak secara rutin untuk memastikan kedisiplinan mereka di sekolah.</p>
            </div>
        </div>

    </div>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="{{ asset('js/ortu-absensi.js') }}"></script>
</body>

</html>