console.log("Login JS conectado correctamente");

const botonLogin = document.getElementById("btnLogin");
const inputUsuario = document.getElementById("usuario");
const inputPassword = document.getElementById("password");

botonLogin.addEventListener("click", function () {

    const usuarioIngresado = inputUsuario.value;
    const passwordIngresado = inputPassword.value;

    // Validar campos vacíos
    if (usuarioIngresado === "" || passwordIngresado === "") {
        alert("Por favor completa todos los campos");
        return;
    }

    // Admin fijo
    if (usuarioIngresado === "admin" && passwordIngresado === "1234") {
        alert("Login exitoso Admin");
        window.location.href = "menu.html";
        return;
    }

    // Usuarios registrados
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const encontrado = usuarios.find(u =>
        u.email === usuarioIngresado && u.password === passwordIngresado
    );

    if (encontrado) {
        alert("Login exitoso");
        window.location.href = "menu.html";
    } else {
        alert("Usuario o contraseña incorrectos");
        inputUsuario.value = "";
        inputPassword.value = "";
    }
});












