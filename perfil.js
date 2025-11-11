// Importar las funciones necesarias de los SDK de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Configuración de Firebase para la aplicación web
const firebaseConfig = { 
  apiKey: "AIzaSyAeRdkX-sNKF8ue0ffdruxP7V2hildEy6Y",
  authDomain: "conectamudanzas.firebaseapp.com",
  projectId: "conectamudanzas",
  storageBucket: "conectamudanzas.firebasestorage.app",
  messagingSenderId: "81117153158",
  appId: "1:81117153158:web:38f1bd173946d003990e07",
  measurementId: "G-0EHT2VBCTD"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Esperar a que el DOM esté completamente cargado para ejecutar el script
document.addEventListener('DOMContentLoaded', function() {
    // Obtener referencias a los elementos del DOM
    const userAvatar = document.getElementById('userAvatar');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    // --- LÓGICA DE AUTENTICACIÓN Y CARGA DE DATOS DEL USUARIO ---
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // El usuario ha iniciado sesión
            console.log("Usuario autenticado:", user);
            
            // Obtener los datos del usuario
            const userName = user.displayName || "Usuario sin nombre";
            const userEmail = user.email;
            const userInitial = userName.charAt(0).toUpperCase();

            // Actualizar la interfaz con los datos del usuario
            document.getElementById('userName').textContent = userName;
            document.getElementById('userEmail').textContent = userEmail;
            document.getElementById('userAvatar').textContent = userInitial;
            document.getElementById('profileAvatar').textContent = userInitial;
            
            // Actualizar datos en el menú desplegable
            document.getElementById('dropdownUserName').textContent = userName;
            document.getElementById('dropdownUserEmail').textContent = userEmail;

            // Aquí puedes cargar las solicitudes recientes del usuario desde Firestore
            // loadRecentRequests(user.uid);

        } else {
            // El usuario no ha iniciado sesión, redirigir a Login.html
            console.log("Usuario no autenticado. Redirigiendo a login...");
            window.location.href = 'Login.html';
        }
    });

    // --- LÓGICA DEL MENÚ DESPLEGABLE DE USUARIO ---
    if (userAvatar && userDropdown) {
        userAvatar.addEventListener('click', () => {
            userDropdown.classList.toggle('show');
        });

        // Cerrar el menú si se hace clic fuera de él
        window.addEventListener('click', function(e) {
            if (!userAvatar.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('show');
            }
        });
    }

    // --- LÓGICA PARA CERRAR SESIÓN ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            signOut(auth).then(() => {
                console.log('Usuario cerró sesión');
                window.location.href = 'Login.html';
            }).catch((error) => {
                console.error('Error al cerrar sesión:', error);
            });
        });
    }
});

// --- FUNCIÓN PARA CARGAR SOLICITUDES RECIENTES (EJEMPLO) ---
function loadRecentRequests(userId) {
    // Lógica para cargar solicitudes desde Firestore usando el userId
    console.log("Cargando solicitudes para el usuario:", userId);
}