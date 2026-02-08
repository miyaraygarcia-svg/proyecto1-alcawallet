// transactions.js
console.log("Transactions JS conectado correctamente");

$(document).ready(function () {

    const tabla = $("#tablaMovimientos");

    let movimientos = localStorage.getItem("movimientos");
    movimientos = movimientos ? JSON.parse(movimientos) : [];
    let saldo = localStorage.getItem("saldo") || 200000;
    $("#saldoFinal").text(Number(saldo).toLocaleString("es-CL"));


    movimientos.forEach(function (mov) {

        const fila = `
            <tr>
                <td>${mov.destinatario ? mov.destinatario : "-"}</td>
                <td>${mov.fecha}</td>
                <td>${mov.banco ? mov.banco : "-"}</td>
                <td>${mov.tipo}</td>
                <td>$${mov.monto}</td>
            </tr>
        `;

        tabla.append(fila);
    });

});
