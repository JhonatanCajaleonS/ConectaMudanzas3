// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAeRdkX-sNKF8ue0ffdruxP7V2hildEy6Y",
  authDomain: "conectamudanzas.firebaseapp.com",
  projectId: "conectamudanzas",
  storageBucket: "conectamudanzas.firebasestorage.app",
  messagingSenderId: "81117153158",
  appId: "1:81117153158:web:38f1bd173946d003990e07",
  measurementId: "G-0EHT2VBCTD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- Lógica de Inicio de Sesión Simplificada ---

// 1. Obtener los elementos del DOM que necesitamos
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordErrorDiv = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');

// 2. Añadir el evento al formulario cuando se envíe
loginForm.addEventListener('submit', (e) => {
  // Prevenir que la página se recargue
  e.preventDefault();

  // Limpiar errores previos
  passwordErrorDiv.style.display = 'none';

  // Obtener los valores de los campos
  const email = emailInput.value;
  const password = passwordInput.value;

  // 3. Llamar a Firebase para iniciar sesión
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // SI EL LOGIN ES CORRECTO:
      console.log('Inicio de sesión exitoso para:', userCredential.user.email);
      
      // Redirigir a Perfil.html
      window.location.href = 'Perfil.html';
    })
    .catch((error) => {
      // SI EL LOGIN FALLA:
      console.error('Error en el inicio de sesión:', error.code);
      
      // Mostrar un mensaje de error genérico
      passwordErrorDiv.textContent = 'Error: Correo o contraseña incorrectos.';
      passwordErrorDiv.style.display = 'block';
    });
});

// --- Lógica para mostrar/ocultar contraseña ---
if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        // Cambiar el tipo de input
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Cambiar el ícono del botón
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
}