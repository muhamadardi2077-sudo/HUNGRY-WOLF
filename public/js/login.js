// ========================================
// LOGIN PAGE JAVASCRIPT
// ========================================

// Demo Accounts (untuk testing UI/UX)
const demoAccounts = {
    admin: {
        username: "admin",
        password: "admin123",
        role: "Admin",
        redirect: "/dashboard",
    },
    guru: {
        username: "guru",
        password: "guru123",
        role: "Guru",
        redirect: "/dashboard",
    },
    siswa: {
        username: "siswa",
        password: "siswa123",
        role: "Siswa",
        redirect: "/dashboard-siswa",
    },
    orangtua: {
        username: "orangtua",
        password: "siswa123",
        role: "Orangtua",
        redirect: "/dashboard-ortu",
    },
};

// DOM Elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");
const btnLogin = document.getElementById("btnLogin");
const alertError = document.getElementById("alertError");
const errorMessage = document.getElementById("errorMessage");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
    // Toggle Password Visibility
    togglePasswordBtn.addEventListener("click", togglePassword);

    // Form Submit
    loginForm.addEventListener("submit", handleLogin);

    // Remove error on input
    usernameInput.addEventListener("input", hideError);
    passwordInput.addEventListener("input", hideError);

    // Check if remember me was checked
    checkRememberMe();
});

// Toggle Password Visibility
function togglePassword() {
    const type = passwordInput.type === "password" ? "text" : "password";
    passwordInput.type = type;

    // Toggle eye icon
    if (type === "text") {
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}

// Fill Demo Account
function fillDemoAccount(role) {
    const account = demoAccounts[role];
    if (account) {
        usernameInput.value = account.username;
        passwordInput.value = account.password;
        hideError();

        // Add animation
        usernameInput.classList.add("filled");
        passwordInput.classList.add("filled");

        setTimeout(() => {
            usernameInput.classList.remove("filled");
            passwordInput.classList.remove("filled");
        }, 500);
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const rememberMe = document.getElementById("rememberMe").checked;

    // Validation
    if (!username || !password) {
        showError("Username dan password harus diisi!");
        return;
    }

    // Show loading
    showLoading();

    // Simulate login process
    setTimeout(() => {
        // Check demo accounts
        let isValid = false;
        let redirectUrl = "/dashboard";

        for (const [key, account] of Object.entries(demoAccounts)) {
            if (
                username === account.username &&
                password === account.password
            ) {
                isValid = true;
                redirectUrl = account.redirect;

                // Save to localStorage if remember me
                if (rememberMe) {
                    localStorage.setItem("rememberedUsername", username);
                    localStorage.setItem("rememberedRole", account.role);
                }

                break;
            }
        }

        if (isValid) {
            // Success
            showSuccess();

            // Redirect after animation
            setTimeout(() => {
                window.location.href = redirectUrl;
            }, 1000);
        } else {
            // Failed
            hideLoading();
            showError("Username atau password salah!");
        }
    }, 1500);
}

// Show Loading
function showLoading() {
    btnLogin.classList.add("loading");
    btnLogin.disabled = true;
}

// Hide Loading
function hideLoading() {
    btnLogin.classList.remove("loading");
    btnLogin.disabled = false;
}

// Show Success
function showSuccess() {
    btnLogin.innerHTML = '<i class="fas fa-check-circle"></i> Login Berhasil!';
    btnLogin.style.background =
        "linear-gradient(135deg, #10b981 0%, #059669 100%)";
}

// Show Error
function showError(message) {
    errorMessage.textContent = message;
    alertError.style.display = "flex";

    // Shake animation
    alertError.style.animation = "none";
    setTimeout(() => {
        alertError.style.animation = "slideDown 0.3s ease";
    }, 10);
}

// Hide Error
function hideError() {
    alertError.style.display = "none";
}

// Check Remember Me
function checkRememberMe() {
    const rememberedUsername = localStorage.getItem("rememberedUsername");
    if (rememberedUsername) {
        usernameInput.value = rememberedUsername;
        document.getElementById("rememberMe").checked = true;
    }
}

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}
