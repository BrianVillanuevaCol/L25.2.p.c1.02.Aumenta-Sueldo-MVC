import Cl_mEmpresa from "./Cl_mEmpresa.js";
import Cl_vEmpresa from "./Cl_vEmpresa.js";


export default class Cl_controlador{
    public vista: Cl_vEmpresa;
    public modelo: Cl_mEmpresa;

    constructor(modelo: Cl_mEmpresa, vista: Cl_vEmpresa){
        this.modelo = modelo;
        this.vista = vista;
}

    procesarEmpleado(): void{
        this.modelo.procesarEmpleado(this.vista.procesarEmpleado());
        this.vista.reporteEmpleado({
            montAllIncrement: this.modelo.montAllIncrement(),
            porcentaje: this.modelo.porcentaje(),
            cantAdministrativos: this.modelo.cantAdministrativos()
        })
    }
}