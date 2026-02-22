<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Sistem Absensi</title>
    <link rel="stylesheet" href="{{ asset('css/login.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body>
    <div class="login-container">
        <!-- Left Side - Login Form -->
        <div class="login-box">
            <div class="login-header">
                <img src="{{ asset('images/logo bbc.png') }}" alt="Logo Sekolah" class="logo">
                <h1>Sistem Absensi & Pelanggaran Siwa</h1>
                <p>Silakan login untuk melanjutkan</p>
            </div>

            <form id="loginForm" class="login-form">
                <div class="alert alert-error" id="alertError" style="display: none;">
                    <i class="fas fa-exclamation-circle"></i>
                    <span id="errorMessage">Username atau password salah!</span>
                </div>

                <div class="form-group">
                    <label for="username">
                        <i class="fas fa-user"></i>
                        Username
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Masukkan username"
                        required
                        autocomplete="username">
                </div>

                <div class="form-group">
                    <label for="password">
                        <i class="fas fa-lock"></i>
                        Password
                    </label>
                    <div class="password-input-group">
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Masukkan password"
                            required
                            autocomplete="current-password">
                        <button type="button" class="toggle-password" id="togglePassword">
                            <i class="fas fa-eye" id="eyeIcon"></i>
                        </button>
                    </div>
                </div>

                <div class="form-options">
                    <label class="checkbox-container">
                        <input type="checkbox" id="rememberMe" name="rememberMe">
                        <span class="checkmark"></span>
                        <span class="checkbox-label">Ingat Saya</span>
                    </label>
                    <a href="#" class="forgot-password">Lupa Password?</a>
                </div>

                <button type="submit" class="btn-login" id="btnLogin">
                    <span class="btn-text">Login</span>
                    <i class="fas fa-arrow-right btn-icon"></i>
                </button>

                <div class="demo-accounts">
                    <p class="demo-title">Demo Akun:</p>
                    <div class="demo-buttons">
                        <button type="button" class="btn-demo" onclick="fillDemoAccount('admin')">
                            <i class="fas fa-user-shield"></i> Admin
                        </button>
                        <button type="button" class="btn-demo" onclick="fillDemoAccount('guru')">
                            <i class="fas fa-chalkboard-teacher"></i> Guru
                        </button>
                        <button type="button" class="btn-demo" onclick="fillDemoAccount('siswa')">
                            <i class="fas fa-user-graduate"></i> Siswa
                        </button>
                        <button type="button" class="btn-demo" onclick="fillDemoAccount('orangtua')">
                            <i class="fas fa-user"></i> Orang Tua
                        </button>
                    </div>
                </div>
            </form>

            <div class="login-footer">
                <p>&copy; 2026 Sistem Absensi & Dan Pelanggaran Siswa. All rights reserved.</p>
            </div>
        </div>


        <script src="{{ asset('js/login.js') }}"></script>
</body>

</html>