import Cl_vEmpleado from "./Cl_vEmpleado.js";
import Cl_mEmpleado from "./Cl_mEmpleado.js";
export default class Cl_vEmpresa {
    constructor() {
        this._controlador = null;
        this.mEmpleado = null;
        this.salida = document.getElementById("mainForm_salida");
        if (!this.salida)
            throw new Error("Elemento salida no encontrado");
        this.vEmpleado = new Cl_vEmpleado();
    }
    set controlador(controlador) {
        this._controlador = controlador;
        this.vEmpleado.controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    procesarEmpleado() {
        this.mEmpleado = new Cl_mEmpleado({
            c: this.vEmpleado.cedula,
            sA: this.vEmpleado.sueldoA,
            t: this.vEmpleado.tipo
        });
        return this.mEmpleado;
    }
    reporteEmpleado({ montAllIncrement = 0, porcentaje = 0, cantAdministrativos = 0, }) {
        if (!this.mEmpleado)
            throw new Error("Empleado no procesado");
        this.salida.innerHTML += `
        <br><br> la Cedula del ${this.mEmpleado.cedula} tiene de nuevo sueldo ${this.mEmpleado.aumento()} <br><br>
        Total a pagar sólo por aumento de sueldos: ${montAllIncrement} <br>
        Porcentaje de personal obrero: ${porcentaje.toFixed(2)}% <br>
        Cantidad de administrativos procesados: ${cantAdministrativos}
        `;
    }
}
