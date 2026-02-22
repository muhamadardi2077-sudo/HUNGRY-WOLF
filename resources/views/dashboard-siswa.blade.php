<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Siswa - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard-siswa.css') }}">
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
            <li class="active">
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

            <li>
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
                <h2>Selamat Datang, <span id="namaSiswa">Wildan Maulana</span>!</h2>
                <p>NISN: <span id="nisnSiswa">0012345678</span> | Kelas: <span id="kelasSiswa">XII RPl 2</span></p>
            </div>
            <div class="topbar-icons">
                <button class="icon-btn"><i class="fas fa-bell"></i></button>
                <button class="icon-btn"><i class="fas fa-user"></i></button>
            </div>
        </div>

        <!-- Profile Card -->
        <div class="profile-card">
            <div class="profile-avatar">
                <img src="https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=200" alt="Profile" id="fotoSiswa">
            </div>
            <div class="profile-info">
                <h2 id="namaLengkap">Wildan Maulana</h2>
                <p><i class="fas fa-id-card"></i> NISN: <span id="nisn">0012345678</span></p>
                <p><i class="fas fa-school"></i> Kelas: <span id="kelas">XII RPL 2</span></p>
                <p><i class="fas fa-user-friends"></i> Wali Kelas: <span id="waliKelas">Bu Siti Nurjanah, S.Pd</span></p>
            </div>
            <div class="profile-status">
                <div class="status-badge status-aktif">
                    <i class="fas fa-check-circle"></i> Aktif
                </div>
            </div>
        </div>

        <!-- Statistics Cards -->
        <div class="cards-container">
            <div class="card card-green">
                <div class="card-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="card-content">
                    <p class="card-label">KEHADIRAN BULAN INI</p>
                    <h2 class="card-number" id="totalHadir">18 hari</h2>
                    <p class="card-detail">dari 20 hari efektif</p>
                </div>
            </div>

            <div class="card card-yellow">
                <div class="card-icon">
                    <i class="fas fa-notes-medical"></i>
                </div>
                <div class="card-content">
                    <p class="card-label">SAKIT</p>
                    <h2 class="card-number" id="totalSakit">1 hari</h2>
                    <p class="card-detail">dengan surat keterangan</p>
                </div>
            </div>

            <div class="card card-blue">
                <div class="card-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="card-content">
                    <p class="card-label">IZIN</p>
                    <h2 class="card-number" id="totalIzin">1 hari</h2>
                    <p class="card-detail">dengan surat izin</p>
                </div>
            </div>

            <div class="card card-red">
                <div class="card-icon">
                    <i class="fas fa-times-circle"></i>
                </div>
                <div class="card-content">
                    <p class="card-label">ALPHA</p>
                    <h2 class="card-number" id="totalAlpha">0 hari</h2>
                    <p class="card-detail">tanpa keterangan</p>
                </div>
            </div>
        </div>

        <!-- Chart & Pelanggaran -->
        <div class="content-grid">
            <!-- Chart Absensi -->
            <div class="chart-card">
                <div class="card-header">
                    <h3>Grafik Kehadiran</h3>
                    <select id="filterBulan" class="filter-select">
                        <option value="02">Februari 2026</option>
                        <option value="01">Januari 2026</option>
                        <option value="12">Desember 2025</option>
                    </select>
                </div>
                <div class="chart-container">
                    <canvas id="absensiChart"></canvas>
                </div>
            </div>

            <!-- Pelanggaran Card -->
            <div class="pelanggaran-card">
                <div class="card-header">
                    <h3>Pelanggaran Saya</h3>
                </div>
                <div class="pelanggaran-content" id="pelanggaranContent">
                    <!-- Jika tidak ada pelanggaran -->
                    <div class="no-violation">
                        <i class="fas fa-check-circle"></i>
                        <h4>Tidak Ada Pelanggaran</h4>
                        <p>Terus pertahankan perilaku baikmu!</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tabel Absensi Terakhir -->
        <div class="table-card">
            <div class="card-header">
                <h3>Riwayat Absensi Terakhir</h3>
                <a href="/siswa/absensi" class="btn-link">Lihat Semua <i class="fas fa-arrow-right"></i></a>
            </div>
            <div class="table-container">
                <table class="absensi-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Hari</th>
                            <th>Status</th>
                            <th>Waktu</th>
                            <th>Keterangan</th>
                        </tr>
                    </thead>
                    <tbody id="absensiTableBody">
                        <tr>
                            <td>14 Feb 2026</td>
                            <td>Jumat</td>
                            <td><span class="badge badge-hadir"><i class="fas fa-check"></i> Hadir</span></td>
                            <td>07:15 WIB</td>
                            <td>-</td>
                        </tr>
                        <tr>
                            <td>13 Feb 2026</td>
                            <td>Kamis</td>
                            <td><span class="badge badge-hadir"><i class="fas fa-check"></i> Hadir</span></td>
                            <td>07:10 WIB</td>
                            <td>-</td>
                        </tr>
                        <tr>
                            <td>12 Feb 2026</td>
                            <td>Rabu</td>
                            <td><span class="badge badge-sakit"><i class="fas fa-notes-medical"></i> Sakit</span></td>
                            <td>-</td>
                            <td>Demam</td>
                        </tr>
                        <tr>
                            <td>11 Feb 2026</td>
                            <td>Selasa</td>
                            <td><span class="badge badge-hadir"><i class="fas fa-check"></i> Hadir</span></td>
                            <td>07:20 WIB</td>
                            <td>-</td>
                        </tr>
                        <tr>
                            <td>10 Feb 2026</td>
                            <td>Senin</td>
                            <td><span class="badge badge-hadir"><i class="fas fa-check"></i> Hadir</span></td>
                            <td>07:05 WIB</td>
                            <td>-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Info Card -->
        <div class="info-banner">
            <i class="fas fa-info-circle"></i>
            <div>
                <h4>Informasi Penting</h4>
                <p>Pastikan selalu hadir tepat waktu dan jaga kedisiplinan. Jika berhalangan hadir, segera hubungi wali kelas dan sertakan surat keterangan.</p>
            </div>
        </div>

    </div>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="{{ asset('js/dashboard-siswa.js') }}"></script>
</body>

</html>