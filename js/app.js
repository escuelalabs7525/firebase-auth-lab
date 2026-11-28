// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCnlauBmNjrMrSOVSf0XnC8mD5Hrk-hOfU",
    authDomain: "lab-auth-firebase-4ce6d.firebaseapp.com",
    projectId: "lab-auth-firebase-4ce6d",
    storageBucket: "lab-auth-firebase-4ce6d.firebasestorage.app",
    messagingSenderId: "479044677134",
    appId: "1:479044677134:web:9f93fec3ea67203bfbd65f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


// Test
console.log("Firebase conectado correctamente");
console.log(app);

// Form
const formRegistro = document.getElementById("form-registro");

if (formRegistro) {
    formRegistro.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email-registro").value;
        const password = document.getElementById("password-registro").value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            alert("Usuario registrado correctamente");

            console.log("Usuario creado:", userCredential.user);

            window.location.href = "index.html";
        } catch (error) {
            console.error("Error al registrar usuario:", error.message);
            alert("Error al registrar usuario: " + error.message);
        }
    });
}

// Conexion Form
const formLogin = document.getElementById("form-login");

if (formLogin) {
    formLogin.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email-login").value;

        const password = document.getElementById("password-login").value;

        try {
            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            console.log(
                "Usuario autenticado:",
                userCredential.user
            );

            alert("Inicio de sesión exitoso");
            window.location.href = "dashboard.html";

        } catch (error) {

            console.error(error);
            alert(
                "Correo electrónico o contraseña incorrectos"
            );
        }
    });
}

// Private
const usuarioInfo = document.getElementById("usuario-info");

if (usuarioInfo) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            usuarioInfo.textContent =
                "Bienvenido: " + user.email;
        } else {
            window.location.href = "index.html";
        }
    });
}

// Logout
const btnLogout = document.getElementById("btn-logout");

if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
        try {
            await signOut(auth);
            alert("Sesión cerrada correctamente");
            window.location.href = "index.html";

        } catch (error) {
            console.error(error);
            alert("Error al cerrar sesión");
        }
    });
}
