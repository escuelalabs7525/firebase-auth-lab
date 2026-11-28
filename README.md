# 🔐 Laboratorio 1: Autenticación con Firebase

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge\&logo=firebase\&logoColor=black)
![Authentication](https://img.shields.io/badge/Firebase%20Authentication-Enabled-orange?style=for-the-badge)

---

## 📖 Descripción del Proyecto

Este proyecto corresponde al **Laboratorio 1: Autenticación con Firebase**, desarrollado como parte de las actividades prácticas de la asignatura.

La aplicación implementa un sistema básico de autenticación utilizando **Firebase Authentication**, permitiendo:

* Registro de usuarios mediante correo electrónico y contraseña.
* Inicio de sesión.
* Gestión de sesiones.
* Protección de páginas privadas.
* Cierre de sesión.

El objetivo principal es comprender el funcionamiento de una plataforma **Backend as a Service (BaaS)** y la integración de servicios de autenticación en aplicaciones web utilizando HTML, CSS y JavaScript.

---

## 👨‍🎓 Información del Estudiante

| Campo              | Información |
| ------------------ | ----------- |
| Nombre(s)          | Diego José            |
| Apellido(s)        | Marín Hernández            |
| Correo Electrónico | diegomhlernen@gmail.com           |
| Asignatura         | Desarrollo Web 1            |
| Docente            | JONATHAN VLADIMIR MATE VILLANUEVA            |
| Fecha de Entrega   | sábado, 28 de noviembre de 2026            |

---

## 🎯 Objetivos del Laboratorio

* Comprender el concepto de Backend as a Service (BaaS).
* Integrar Firebase en una aplicación web.
* Implementar autenticación mediante correo electrónico y contraseña.
* Gestionar sesiones de usuario.
* Proteger recursos y páginas privadas.

---

## 🛠️ Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (ES Modules)
* Firebase Authentication
* Visual Studio Code
* Live Server

---


## 📁 Estructura del Proyecto

```text
firebase-auth-lab/
│
├── index.html
├── registro.html
├── dashboard.html
├── README.md
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
│
└── capturas/
    ├── registro.png
    ├── inicio-sesion.png
    ├── dashboard.png
    ├── credenciales-incorrectas.png
    ├── acceso-no-autorizado.png
    └── cierre-sesion.png
```

## 🚀 Funcionalidades Implementadas

* [x] Registro de usuarios
* [x] Inicio de sesión
* [x] Gestión de sesión
* [x] Protección de páginas privadas
* [x] Cierre de sesión


---

## 🔄 Flujo de la Aplicación

```text
Registro
    ↓
Inicio de Sesión
    ↓
Dashboard
    ↓
Cerrar Sesión
```

---

## 🔥 Configuración de Firebase

El proyecto utiliza Firebase Authentication mediante el proveedor:

```text
Correo electrónico / Contraseña
```

La configuración específica del proyecto se encuentra definida en:

```text
js/app.js
```

---


## 📸 Capturas de Pantalla

### Registro de Usuario

Registro exitoso de un nuevo usuario mediante correo electrónico y contraseña.

![Registro de Usuario](capturas/registro.png)

### Inicio de Sesión

Autenticación exitosa de un usuario registrado en Firebase Authentication.

![Inicio de Sesión](capturas/inicio-sesion.png)

### Dashboard

Visualización del panel privado con el correo electrónico del usuario autenticado.

![Dashboard](capturas/dashboard.png)

### Credenciales Incorrectas

Comprobación del rechazo de acceso al introducir una contraseña incorrecta.

![Credenciales Incorrectas](capturas/credenciales-incorrectas.png)

### Protección de la Página Privada

Comparación entre el acceso de un usuario autenticado y la redirección automática al inicio de sesión de un usuario no autenticado.

![Acceso No Autorizado](capturas/acceso-no-autorizado.png)

### Cierre de Sesión

Confirmación del cierre de sesión y finalización de la sesión activa del usuario.

![Cierre de Sesión](capturas/cierre-sesion.png)


---

## 📚 Conceptos Aprendidos

* Firebase
* Firebase Authentication
* Backend as a Service (BaaS)
* Autenticación de usuarios
* Gestión de sesiones
* Protección de rutas
* Integración de APIs

---


## ✍️ Observaciones

Durante el desarrollo de este laboratorio aprendí a crear y
configurar un proyecto en Firebase e integrarlo con una
aplicación web utilizando HTML, CSS y JavaScript.

Al principio, una de las principales dificultades fue
familiarizarme con Visual Studio Code, organizar los archivos
del proyecto y comprender cómo establecer la conexión con
Firebase Authentication.

También aprendí a utilizar Live Server para ejecutar la
aplicación localmente y las herramientas de desarrollador
de Microsoft Edge para comprobar la ejecución del código
JavaScript.

Además de las actividades indicadas en la guía, realicé
pruebas adicionales para comprobar el comportamiento de
la aplicación ante diferentes situaciones:

* Inicio de sesión con una contraseña incorrecta.
* Persistencia de la sesión al actualizar la página.
* Intento de acceso al panel privado desde una ventana InPrivate.
* Intento de acceso al panel privado después de cerrar sesión.

Todas las pruebas realizadas fueron satisfactorias y me
permitieron comprender mejor cómo funciona la autenticación
de usuarios y la gestión de sesiones.

Considero que Firebase es una herramienta útil para el
desarrollo web, ya que permite incorporar servicios de
autenticación sin necesidad de desarrollar un servidor
propio desde cero.

Como posibles mejoras futuras, se podría implementar la
recuperación de contraseñas, la verificación del correo
electrónico y reglas de seguridad para proteger los datos
almacenados en Firebase.

---

## 📄 Licencia

Proyecto desarrollado con fines académicos para prácticas de laboratorio.
