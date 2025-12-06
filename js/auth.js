


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCfGyDtr_EIH0iTGthBhC0fVqrhZRxL7Jw",
    authDomain: "boponk-store.firebaseapp.com",
    projectId: "boponk-store",
    storageBucket: "boponk-store.firebasestorage.app",
    messagingSenderId: "1075053871178",
    appId: "1:1075053871178:web:665d405165d161b0ae66b3",
    measurementId: "G-74YZWM4F55"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// 1. Cek Status Login (Proteksi Halaman)
onAuthStateChanged(auth, (user) => {
    // Ambil nama file saat ini (misal: index.html)
    const fileName = window.location.pathname.split("/").pop();
    
    // Jika file kosong (root), anggap sebagai index.html
    const currentPage = (fileName === "" || fileName === "Tugas_Final_Web") ? "index.html" : fileName;

    if (user) {
        console.log("User Login:", user.displayName);
        // Jika user sudah login tapi buka halaman login, pindahkan ke home
        if (currentPage === "login.html") {
            window.location.href = "index.html";
        }
    } else {
        console.log("User Belum Login");
        // Jika user BELUM login dan BUKAN di halaman login, tendang ke login
        if (currentPage !== "login.html") {
            window.location.href = "login.html";
        }
    }
});

// 2. Fungsi Login Google
const googleBtn = document.getElementById('googleLoginBtn');
if (googleBtn) {
    googleBtn.addEventListener('click', () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                alert("Login Berhasil! Selamat datang " + result.user.displayName);
                window.location.href = "index.html";
            }).catch((error) => {
                alert("Login Gagal: " + error.message);
            });
    });
}

// 3. Fungsi Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Mencegah link pindah halaman langsung
        if(confirm("Yakin ingin logout?")) {
            signOut(auth).then(() => {
                window.location.href = "login.html";
            });
        }
    });
}