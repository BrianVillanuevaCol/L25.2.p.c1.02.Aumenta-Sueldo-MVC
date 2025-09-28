export default class Cl_vEmpleado {
    constructor() {
        this.controlador = null;
        this.inCedula = document.getElementById("empleadoForm_InCedula");
        this.inSueldoA = document.getElementById("empleadoForm_InSueldoAc");
        this.inTipo = document.getElementById("empleadoForm_InTipo");
        this.btProcesar = document.getElementById("empleadoForm_BtProcesar");
        if (!this.inCedula || !this.inSueldoA || !this.inTipo || !this.btProcesar) {
            throw new Error("ELEMENTOS DEL DOM NO ENCONTRADOS");
        }
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("Controlador no asignado");
            this.controlador.procesarEmpleado();
        };
    }
    get cedula() {
        if (!this.inCedula)
            throw new Error("Elemento inCedula no está definido");
        return this.inCedula.value;
    }
    get sueldoA() {
        if (!this.inSueldoA)
            throw new Error("Elemento inSueldoA no está definido");
        return +this.inSueldoA.value;
    }
    get tipo() {
        if (!this.inTipo)
            throw new Error("Elemento inTipo no está definido");
        return +this.inTipo.value;
    }
}
