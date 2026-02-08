// sendmoney.js
console.log("SendMoney JS conectado correctamente");

// ===== SALDO =====
const spanSaldo = document.getElementById("saldo");
let saldoActual = Number(spanSaldo.textContent.replace(/\./g, ""));

$(document).ready(function () {

    // ===== ELEMENTOS HTML =====
    const tablaContactos = document.getElementById("tablaContactos");
    const formTransferencia = document.getElementById("formTransferencia");

    // ===== FORMULARIO =====
    $("#formTransferencia").submit(function (event) {
        event.preventDefault();

        const destinatario = document.getElementById("destinatario").value;
        const banco = document.getElementById("banco").value;
        const correo = document.getElementById("correo").value;
        const monto = Number(document.getElementById("montoTransferencia").value);

        // ===== VALIDACIONES =====
        if (destinatario === "" || banco === "" || correo === "" || isNaN(monto)) {
            alert("Por favor completa todos los campos");
            return;
        }

        if (monto <= 0) {
            alert("El monto debe ser mayor a 0");
            return;
        }

        if (monto > saldoActual) {
            alert("Saldo insuficiente");
            return;
        }

        // ===== ACTUALIZAR SALDO =====
        saldoActual -= monto;
        spanSaldo.textContent = saldoActual.toLocaleString("es-CL");

        // ===== GUARDAR MOVIMIENTO =====
        let movimientos = localStorage.getItem("movimientos");
        movimientos = movimientos ? JSON.parse(movimientos) : [];

        movimientos.push({
            destinatario: destinatario,
            fecha: new Date().toLocaleDateString(),
            banco: banco,
            tipo: "Transferencia",
            monto: monto
        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        // ===== MOSTRAR CONTACTO =====
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${destinatario}</td>
            <td>${banco}</td>
            <td>${correo}</td>
        `;
        tablaContactos.appendChild(fila);

        // ===== LIMPIAR FORM =====
        formTransferencia.reset();
    });

    // ===== BUSCADOR CONTACTOS =====
    $("#buscarContacto").on("keyup", function () {
        let valor = $(this).val().toLowerCase();

        $("#tablaContactos tr").filter(function () {
            $(this).toggle(
                $(this).text().toLowerCase().indexOf(valor) > -1
            );
        });
    });

});
