"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
// Crear interfaz de lectura
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Clase base
class CuentaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
    depositar(monto) {
        if (monto > 0) {
            this.saldo += monto;
            console.log(`Depósito de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        }
        else {
            console.log("El monto debe ser positivo.");
        }
    }
    retirar(monto) {
        if (monto > 0 && monto <= this.saldo) {
            this.saldo -= monto;
            console.log(`Retiro de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        }
        else {
            console.log("Saldo insuficiente.");
        }
    }
}
class CuentaAhorro extends CuentaBancaria {
    constructor(titular, saldo, tasaInteres = 0.05) {
        super(titular, saldo);
        this.tasaInteres = tasaInteres;
    }
    calcularInteres() {
        return this.saldo * this.tasaInteres;
    }
}
class CuentaCorriente extends CuentaBancaria {
    constructor(titular, saldo, limiteSobregiro = 500) {
        super(titular, saldo);
        this.limiteSobregiro = limiteSobregiro;
    }
    retirar(monto) {
        if (monto > 0 && monto <= this.saldo + this.limiteSobregiro) {
            this.saldo -= monto;
            console.log(`Retiro de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        }
        else {
            console.log("Límite de sobregiro excedido.");
        }
    }
}
// Preguntar datos al usuario
rl.question("Ingrese el nombre del titular: ", (nombre) => {
    rl.question("Ingrese saldo inicial: ", (saldoInput) => {
        const saldo = parseFloat(saldoInput);
        const cuenta = new CuentaAhorro(nombre, saldo);
        rl.question("Ingrese monto a depositar: ", (depInput) => {
            cuenta.depositar(parseFloat(depInput));
            rl.question("Ingrese monto a retirar: ", (retInput) => {
                cuenta.retirar(parseFloat(retInput));
                console.log("Interés generado:", cuenta.calcularInteres());
                rl.close();
            });
        });
    });
});
//# sourceMappingURL=Ejer1.js.map