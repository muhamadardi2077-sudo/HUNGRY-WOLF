<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes - Sistem Absensi & Pelanggaran
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application.
|
*/

// Route halaman utama (redirect ke login)
Route::get('/', function () {
    return redirect('/login');
});

// Login
Route::get('/login', function () {
    return view('login');
});

// Dashboard
Route::get('/dashboard', function () {
    return view('dashboard');
});

// Data Guru
Route::get('/data-guru', function () {
    return view('data-guru');
});

// Data Siswa
Route::get('/data-siswa', function () {
    return view('data-siswa');
});

// Data Orang Tua
Route::get('/data-orang-tua', function () {
    return view('data-orang-tua');
});

// Absensi
Route::get('/absensi', function () {
    return view('absensi');
});

// Pelanggaran
Route::get('/pelanggaran', function () {
    return view('pelanggaran');
});

// Dashboard Siswa (untuk siswa yang login)
Route::get('/dashboard-siswa', function () {
    return view('dashboard-siswa');
});

// Absensi Siswa (siswa lihat absensi sendiri)
Route::get('/siswa/absensi', function () {
    return view('siswa-absensi');
});

// Pelanggaran Siswa (siswa lihat pelanggaran sendiri)
Route::get('/siswa/pelanggaran', function () {
    return view('siswa-pelanggaran');
});

// Profil Siswa (siswa lihat/edit profil & ganti password)
Route::get('/siswa/profil', function () {
    return view('siswa-profil');
});

// Dashboard Orang Tua (untuk orang tua yang login)
Route::get('/dashboard-ortu', function () {
    return view('dashboard-ortu');
});

// Absensi Anak (orang tua lihat absensi anak)
Route::get('/ortu/absensi', function () {
    return view('ortu-absensi');
});

// Absensi Anak (orang tua lihat absensi anak)
Route::get('/ortu/absensi', function () {
    return view('ortu-absensi');
});

// Pelanggaran Anak (orang tua lihat pelanggaran anak)
Route::get('/ortu/pelanggaran', function () {
    return view('ortu-pelanggaran');
});


/*
|--------------------------------------------------------------------------
| NANTI KALAU UDAH MAU SAMBUNGIN KE DATABASE (Backend)
|--------------------------------------------------------------------------
| Uncomment dan sesuaikan dengan Controller yang dibuat
|
*/

// use App\Http\Controllers\DashboardController;
// use App\Http\Controllers\GuruController;
// use App\Http\Controllers\SiswaController;
// use App\Http\Controllers\OrangTuaController;
// use App\Http\Controllers\AbsensiController;
// use App\Http\Controllers\PelanggaranController;

// Dashboard
// Route::get('/dashboard', [DashboardController::class, 'index']);

// Data Guru
// Route::get('/data-guru', [GuruController::class, 'index']);
// Route::post('/data-guru', [GuruController::class, 'store']);
// Route::get('/data-guru/{id}', [GuruController::class, 'show']);
// Route::put('/data-guru/{id}', [GuruController::class, 'update']);
// Route::delete('/data-guru/{id}', [GuruController::class, 'destroy']);

// Data Siswa
// Route::get('/data-siswa', [SiswaController::class, 'index']);
// Route::post('/data-siswa', [SiswaController::class, 'store']);
// Route::get('/data-siswa/{id}', [SiswaController::class, 'show']);
// Route::put('/data-siswa/{id}', [SiswaController::class, 'update']);
// Route::delete('/data-siswa/{id}', [SiswaController::class, 'destroy']);

// Data Orang Tua
// Route::get('/data-orang-tua', [OrangTuaController::class, 'index']);
// Route::post('/data-orang-tua', [OrangTuaController::class, 'store']);
// Route::get('/data-orang-tua/{id}', [OrangTuaController::class, 'show']);
// Route::put('/data-orang-tua/{id}', [OrangTuaController::class, 'update']);
// Route::delete('/data-orang-tua/{id}', [OrangTuaController::class, 'destroy']);

// Absensi
// Route::get('/absensi', [AbsensiController::class, 'index']);
// Route::post('/absensi', [AbsensiController::class, 'store']);
// Route::get('/absensi/{id}', [AbsensiController::class, 'show']);
// Route::put('/absensi/{id}', [AbsensiController::class, 'update']);
// Route::delete('/absensi/{id}', [AbsensiController::class, 'destroy']);
// Route::get('/absensi/riwayat', [AbsensiController::class, 'riwayat']);

// Pelanggaran
// Route::get('/pelanggaran', [PelanggaranController::class, 'index']);
// Route::post('/pelanggaran', [PelanggaranController::class, 'store']);
// Route::get('/pelanggaran/{id}', [PelanggaranController::class, 'show']);
// Route::put('/pelanggaran/{id}', [PelanggaranController::class, 'update']);
// Route::delete('/pelanggaran/{id}', [PelanggaranController::class, 'destroy']);