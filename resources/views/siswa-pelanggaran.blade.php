<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pelanggaran Saya - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/siswa-pelanggaran.css') }}">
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

            <li class="active">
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
                <h2>Pelanggaran Saya</h2>
                <p>Lihat riwayat pelanggaran dan poin Anda</p>
            </div>
            <div class="topbar-icons">
                <button class="icon-btn"><i class="fas fa-bell"></i></button>
                <button class="icon-btn"><i class="fas fa-user"></i></button>
            </div>
        </div>

        <!-- Status Card -->
        <div class="status-card" id="statusCard">
            <!-- Status akan di-generate oleh JavaScript -->
        </div>

        <!-- Poin Summary -->
        <div class="poin-summary">
            <div class="poin-card poin-total">
                <div class="poin-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="poin-content">
                    <p class="poin-label">TOTAL POIN PELANGGARAN</p>
                    <h2 class="poin-number" id="totalPoin">0</h2>
                    <p class="poin-status" id="poinStatus">Status: Baik</p>
                </div>
            </div>

            <div class="kategori-grid">
                <div class="kategori-item ringan">
                    <div class="kategori-header">
                        <i class="fas fa-info-circle"></i>
                        <span>Ringan</span>
                    </div>
                    <h3 id="jumlahRingan">0</h3>
                    <p>Pelanggaran</p>
                </div>

                <div class="kategori-item sedang">
                    <div class="kategori-header">
                        <i class="fas fa-exclamation-circle"></i>
                        <span>Sedang</span>
                    </div>
                    <h3 id="jumlahSedang">0</h3>
                    <p>Pelanggaran</p>
                </div>

                <div class="kategori-item berat">
                    <div class="kategori-header">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Berat</span>
                    </div>
                    <h3 id="jumlahBerat">0</h3>
                    <p>Pelanggaran</p>
                </div>
            </div>
        </div>

        <!-- Filter & Search -->
        <div class="filter-section">
            <div class="filter-group">
                <label>Kategori:</label>
                <select id="filterKategori" class="filter-select">
                    <option value="">Semua Kategori</option>
                    <option value="Ringan">Ringan</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Berat">Berat</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Bulan:</label>
                <select id="filterBulan" class="filter-select">
                    <option value="">Semua Bulan</option>
                    <option value="02">Februari 2026</option>
                    <option value="01">Januari 2026</option>
                    <option value="12">Desember 2025</option>
                </select>
            </div>
            <div class="search-box">
                <i class="fas fa-search"></i>
                <input type="text" id="searchInput" placeholder="Cari jenis pelanggaran...">
            </div>
        </div>

        <!-- Pelanggaran List -->
        <div class="pelanggaran-container" id="pelanggaranContainer">
            <!-- Content dari JavaScript -->
        </div>

        <!-- Info Panel -->
        <div class="info-panel">
            <div class="info-header">
                <i class="fas fa-info-circle"></i>
                <h3>Informasi Poin Pelanggaran</h3>
            </div>
            <div class="info-content">
                <div class="info-item">
                    <div class="info-badge ringan">
                        <i class="fas fa-info-circle"></i> RINGAN
                    </div>
                    <p><strong>10 - 25 Poin</strong></p>
                    <p>Terlambat, tidak mengerjakan PR, lupa atribut</p>
                </div>
                <div class="info-item">
                    <div class="info-badge sedang">
                        <i class="fas fa-exclamation-circle"></i> SEDANG
                    </div>
                    <p><strong>30 - 50 Poin</strong></p>
                    <p>Alpha tanpa keterangan, menyontek, membawa HP</p>
                </div>
                <div class="info-item">
                    <div class="info-badge berat">
                        <i class="fas fa-exclamation-triangle"></i> BERAT
                    </div>
                    <p><strong>60 - 100 Poin</strong></p>
                    <p>Berkelahi, membawa senjata tajam, terlibat narkoba</p>
                </div>
            </div>
            <div class="info-footer">
                <p><strong>Konsekuensi:</strong></p>
                <ul>
                    <li>0 - 50 poin: Peringatan lisan</li>
                    <li>51 - 100 poin: Peringatan tertulis + panggilan orang tua</li>
                    <li>101 - 150 poin: Skorsing 3 hari</li>
                    <li>> 150 poin: Pertimbangan dikeluarkan dari sekolah</li>
                </ul>
            </div>
        </div>

    </div>

    <script src="{{ asset('js/siswa-pelanggaran.js') }}"></script>
</body>

</html>