// deposit.js
console.log("Deposit JS conectado correctamente");

// ===== FUNCIONES =====
function formatearSaldo(numero) {
    return numero.toLocaleString("es-CL");
}

$(document).ready(function () {

    // ===== ELEMENTOS HTML =====
    const inputMonto = $("#monto");
    const spanSaldo = $("#saldo");

    // ===== SALDO =====
    let saldoActual = Number(spanSaldo.text().replace(/\./g, ""));
    spanSaldo.text(formatearSaldo(saldoActual));

    // ===== BOTON DEPOSITAR =====
    $("#btnDepositar").click(function () {

        const montoIngresado = Number(inputMonto.val());

        if (montoIngresado <= 0) {
            alert("Ingrese un monto válido");
            return;
        }

        // ===== ACTUALIZAR SALDO =====
        saldoActual += montoIngresado;
        spanSaldo.text(formatearSaldo(saldoActual));

        // ===== GUARDAR MOVIMIENTO =====
        let movimientos = localStorage.getItem("movimientos");
        movimientos = movimientos ? JSON.parse(movimientos) : [];

        movimientos.push({
            destinatario: "-",
            fecha: new Date().toLocaleDateString(),
            banco: "-",
            tipo: "Depósito",
            monto: montoIngresado
        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        // ===== LIMPIAR INPUT =====
        inputMonto.val("");
    });

});

