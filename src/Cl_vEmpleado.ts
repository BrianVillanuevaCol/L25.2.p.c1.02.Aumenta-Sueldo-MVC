import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vEmpleado{
    public controlador: Cl_controlador | null = null;
    private inCedula: HTMLInputElement;
    private inSueldoA: HTMLInputElement;
    private inTipo: HTMLInputElement;
    public btProcesar: HTMLElement;

    constructor(){
        this.inCedula = document.getElementById("empleadoForm_InCedula") as HTMLInputElement;
        this.inSueldoA = document.getElementById("empleadoForm_InSueldoAc") as HTMLInputElement;
        this.inTipo = document.getElementById("empleadoForm_InTipo") as HTMLInputElement;
        this.btProcesar = document.getElementById("empleadoForm_BtProcesar") as HTMLElement;
    

    if ( !this.inCedula || !this.inSueldoA || !this.inTipo || !this.btProcesar){
        throw new Error("ELEMENTOS DEL DOM NO ENCONTRADOS");
    }
        this.btProcesar.onclick = () => {
            if (!this.controlador) throw new Error("Controlador no asignado");
            this.controlador.procesarEmpleado();
        }
}
    get cedula():string{
        if (!this.inCedula) throw new Error("Elemento inCedula no está definido");
        return this.inCedula.value;
    }

    get sueldoA():number{
        if(!this.inSueldoA) throw new Error("Elemento inSueldoA no está definido");
        return +this.inSueldoA.value;
    }

    get tipo():number{
        if(!this.inTipo) throw new Error("Elemento inTipo no está definido");
        return +this.inTipo.value;
    }
}