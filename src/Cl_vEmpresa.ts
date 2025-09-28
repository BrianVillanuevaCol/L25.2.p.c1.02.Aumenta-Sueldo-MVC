import Cl_vEmpleado from "./Cl_vEmpleado.js";
import Cl_mEmpleado from "./Cl_mEmpleado.js";
import Cl_controlador from "./Cl_controlador.js";
export default class Cl_vEmpresa{
    private _controlador: Cl_controlador | null = null;
    private salida: HTMLElement;
    private vEmpleado: Cl_vEmpleado;
    private mEmpleado: Cl_mEmpleado | null = null;

    constructor(){
        this.salida = document.getElementById("mainForm_salida") as HTMLElement;
        if (!this.salida) throw new Error("Elemento salida no encontrado");
        this.vEmpleado = new Cl_vEmpleado();
    }

    set controlador(controlador: Cl_controlador | null){
        this._controlador = controlador;
        this.vEmpleado.controlador = controlador;
    }

    get controlador(): Cl_controlador | null{
        return this._controlador;
    }

    procesarEmpleado(): Cl_mEmpleado{
        this.mEmpleado = new Cl_mEmpleado({
            c: this.vEmpleado.cedula,
            sA: this.vEmpleado.sueldoA,
            t: this.vEmpleado.tipo
        });
        return this.mEmpleado;
    }
    reporteEmpleado({
        montAllIncrement = 0,
        porcentaje = 0,
        cantAdministrativos = 0,
    }): void{
        if (!this.mEmpleado) throw new Error("Empleado no procesado");
        this.salida.innerHTML += `
        <br><br> la Cedula del ${this.mEmpleado.cedula} tiene de nuevo sueldo ${this.mEmpleado.aumento()} <br><br>
        Total a pagar sólo por aumento de sueldos: ${montAllIncrement} <br>
        Porcentaje de personal obrero: ${porcentaje.toFixed(2)}% <br>
        Cantidad de administrativos procesados: ${cantAdministrativos}
        `;}
}
