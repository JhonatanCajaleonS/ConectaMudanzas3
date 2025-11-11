// Importar las funciones necesarias de los SDK de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Configuración de Firebase para la aplicación web
// Para el SDK de Firebase JS v7.20.0 y posteriores, measurementId es opcional
const firebaseConfig = {
  apiKey: "AIzaSyAeRdkX-sNKF8ue0ffdruxP7V2hildEy6Y", // Clave de API para autenticar las solicitudes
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

// Obtener referencias a los elementos del DOM
const registerForm = document.getElementById('registerForm');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

// --- LÓGICA DEL FORMULARIO DE REGISTRO ---
if (registerForm) {
    registerForm.addEventListener('submit', (e) => { // Añadir un listener para el evento 'submit'
        e.preventDefault(); // Evita que el formulario se envíe de la manera tradicional

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const documentType = document.getElementById('documentType').value;
        const documentNumber = document.getElementById('documentNumber').value;
        const phone = document.getElementById('phone').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;

        // Validaciones básicas de los campos del formulario
        if (!email || !password || !firstName || !lastName || !documentType || !documentNumber || !phone) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }

        if (!acceptTerms) {
            alert('Debes aceptar los Términos y Condiciones y la Política de Privacidad para registrarte.');
            return;
        }

        // Usar Firebase Auth para crear un nuevo usuario con correo y contraseña
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Usuario registrado
                const user = userCredential.user;
                
                // Actualizar el perfil del usuario con su nombre
                updateProfile(user, {
                    displayName: `${firstName} ${lastName}`
                }).then(() => {
                    // Perfil actualizado, ahora enviar correo de verificación
                    alert('¡Usuario registrado con éxito!');
                    sendEmailVerification(user)
                        .then(() => {
                            alert('Correo de verificación enviado. Revisa tu bandeja de entrada para activar tu cuenta. Serás redirigido al inicio de sesión.');
                            window.location.href = 'Login.html';
                        })
                        .catch((error) => {
                            console.error("Error al enviar correo de verificación:", error);
                            alert('Hubo un error al enviar el correo de verificación.');
                        });
                }).catch((error) => {
                    console.error("Error al actualizar el perfil:", error);
                    alert('Hubo un error al guardar tu nombre.');
                });
            })
            // Manejo de errores durante el registro
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.error("Error en el registro:", errorCode, errorMessage);

                if (errorCode === 'auth/email-already-in-use') {
                    alert('Error: El correo electrónico ya está registrado.');
                } else if (errorCode === 'auth/invalid-email') {
                    alert('Error: El formato del correo electrónico no es válido.');
                } else if (errorCode === 'auth/weak-password') {
                    alert('Error: La contraseña es muy débil. Debe tener al menos 6 caracteres.');
                } else {
                    alert(`Error en el registro: ${errorMessage}`);
                }
            });
    });
}

// --- FUNCIONALIDAD PARA MOSTRAR/OCULTAR CONTRASEÑA ---
if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePassword.innerHTML = '<i class="far fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            togglePassword.innerHTML = '<i class="far fa-eye"></i>';
        }
    });
}
