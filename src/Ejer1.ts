import * as readline from "readline";

// Crear interfaz de lectura
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Clase base
class CuentaBancaria {
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
            console.log(`Depósito de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        } else {
            console.log("El monto debe ser positivo.");
        }
    }

    retirar(monto: number): void {
        if (monto > 0 && monto <= this.saldo) {
            this.saldo -= monto;
            console.log(`Retiro de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        } else {
            console.log("Saldo insuficiente.");
        }
    }
}

class CuentaAhorro extends CuentaBancaria {
    tasaInteres: number;

    constructor(titular: string, saldo: number, tasaInteres: number = 0.05) {
        super(titular, saldo);
        this.tasaInteres = tasaInteres;
    }

    calcularInteres(): number {
        return this.saldo * this.tasaInteres;
    }
}

class CuentaCorriente extends CuentaBancaria {
    limiteSobregiro: number;

    constructor(titular: string, saldo: number, limiteSobregiro: number = 500) {
        super(titular, saldo);
        this.limiteSobregiro = limiteSobregiro;
    }

    retirar(monto: number): void {
        if (monto > 0 && monto <= this.saldo + this.limiteSobregiro) {
            this.saldo -= monto;
            console.log(`Retiro de ${monto} realizado. Nuevo saldo: ${this.saldo}`);
        } else {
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