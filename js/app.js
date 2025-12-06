import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// --- GANTI CONFIG SAMA PERSIS DENGAN FILE AUTH.JS ---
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
const db = getFirestore(app);

async function loadData() {
    const container = document.getElementById('gallery-content');
    if(!container) return; 

    container.innerHTML = '<div class="col-12 text-center mt-5"><div class="spinner-border text-primary" role="status"></div><p class="mt-2">Mengambil data dari Firebase...</p></div>';

    try {
        const querySnapshot = await getDocs(collection(db, "gallery"));
        
        container.innerHTML = ''; 
        
        if (querySnapshot.empty) {
            container.innerHTML = '<div class="alert alert-warning">Tidak ada data di database Firestore (Collection: gallery).</div>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const item = doc.data(); 
            const html = `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm hover-effect">
                        <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                        <div class="card-body">
                            <h5 class="card-title">${item.title}</h5>
                            <p class="card-text">${item.desc}</p>
                        </div>
                    </div>
                </div>`;
            container.innerHTML += html;
        });

    } catch (err) {
        console.error("Error:", err);
        container.innerHTML = '<div class="alert alert-danger">Gagal memuat data. Periksa config Firebase Anda.</div>';
    }
}

document.addEventListener("DOMContentLoaded", loadData);