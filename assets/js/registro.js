console.log("Registro JS conectado");

const formRegistro = document.getElementById("formRegistro");

formRegistro.addEventListener("submit", function (event) {
    event.preventDefault(); // evita recargar la página

    const email = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terminos = document.getElementById("gridCheck").checked;

    if (!terminos) {
        alert("Debes aceptar los términos");
        return;
    }

    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // revisar si ya existe
    const existe = usuarios.find(u => u.email === email);

    if (existe) {
        alert("Este usuario ya está registrado");
        return;
    }

    const nuevoUsuario = {
        email: email,
        telefono: telefono,
        password: password
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro exitoso");
    window.location.href = "login.html";
});
