<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Orang Tua - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard-ortu.css') }}">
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
                <a href="/dashboard-ortu">
                    <i class="fas fa-home"></i> Dashboard
                </a>
            </li>

            <li>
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
                <h2>Selamat Datang, <span id="namaOrtu">Budi Hidayat</span>!</h2>
                <p>Pantau perkembangan anak Anda di sekolah</p>
            </div>
            <div class="topbar-icons">
                <button class="icon-btn"><i class="fas fa-bell"></i></button>
                <button class="icon-btn"><i class="fas fa-user"></i></button>
            </div>
        </div>

        <!-- Info Anak Card -->
        <div class="anak-card">
            <div class="anak-header">
                <h3><i class="fas fa-user-graduate"></i> Informasi Anak</h3>
            </div>
            <div class="anak-content">
                <div class="anak-photo">
                    <img src="https://ui-avatars.com/api/?name=Wildan+Maulana&background=3b82f6&color=fff&size=200" alt="Foto Anak" id="fotoAnak">
                </div>
                <div class="anak-info">
                    <h2 id="namaAnak">Wildan Maulana</h2>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-id-card"></i>
                            <div>
                                <label>NISN</label>
                                <p id="nisnAnak">0012345678</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-school"></i>
                            <div>
                                <label>Kelas</label>
                                <p id="kelasAnak">XII RPL 2</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-user-tie"></i>
                            <div>
                                <label>Wali Kelas</label>
                                <p id="waliKelas">Bu Siti Nurjanah, S.Pd</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-check-circle"></i>
                            <div>
                                <label>Status</label>
                                <p><span class="badge badge-aktif">Aktif</span></p>
                            </div>
                        </div>
                    </div>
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
                    <p class="card-detail">dari 20 hari efektif (90%)</p>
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
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="card-content">
                    <p class="card-label">PELANGGARAN</p>
                    <h2 class="card-number" id="totalPelanggaran">0 poin</h2>
                    <p class="card-detail">Tidak ada pelanggaran</p>
                </div>
            </div>
        </div>

        <!-- Chart & Info -->
        <div class="content-grid">
            <!-- Chart Absensi -->
            <div class="chart-card">
                <div class="card-header">
                    <h3>Grafik Kehadiran Anak</h3>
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

            <!-- Ringkasan Card -->
            <div class="ringkasan-card">
                <div class="card-header">
                    <h3>Ringkasan Akademik</h3>
                </div>
                <div class="ringkasan-content">
                    <div class="ringkasan-item">
                        <div class="ringkasan-icon hadir">
                            <i class="fas fa-percent"></i>
                        </div>
                        <div>
                            <label>Persentase Kehadiran</label>
                            <h4>90%</h4>
                            <p class="status-baik">Sangat Baik</p>
                        </div>
                    </div>

                    <div class="ringkasan-item">
                        <div class="ringkasan-icon pelanggaran">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div>
                            <label>Status Perilaku</label>
                            <h4>Baik</h4>
                            <p class="status-baik">Tidak ada pelanggaran</p>
                        </div>
                    </div>

                    <div class="ringkasan-item">
                        <div class="ringkasan-icon kelas">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <div>
                            <label>Tingkat Kelas</label>
                            <h4>Kelas 12</h4>
                            <p>Tahun Ajaran 2025/2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Absensi Terakhir -->
        <div class="table-card">
            <div class="card-header">
                <h3>Absensi Terakhir (7 Hari)</h3>
                <a href="/ortu/absensi" class="btn-link">Lihat Semua <i class="fas fa-arrow-right"></i></a>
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

        <!-- Info Banner -->
        <div class="info-banner">
            <i class="fas fa-lightbulb"></i>
            <div>
                <h4>Tips untuk Orang Tua</h4>
                <p>Pantau kehadiran anak secara rutin. Jika anak sering tidak hadir, segera hubungi wali kelas. Kehadiran minimal 90% diperlukan untuk mengikuti ujian akhir semester. Komunikasi yang baik antara orang tua dan sekolah sangat penting untuk perkembangan anak.</p>
            </div>
        </div>

    </div>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="{{ asset('js/dashboard-ortu.js') }}"></script>
</body>

</html>