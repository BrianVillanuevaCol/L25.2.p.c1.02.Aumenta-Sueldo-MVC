import Cl_Empleado from "./Cl_mEmpleado.js"
export default class Cl_mEmpresa{
    private cntAdministrativo: number = 0;
    private cntObrero: number = 0;
    private cntTotalEmpleado: number = 0;
    private acPorc: number = 0.0;

    constructor(){
        this.cntObrero = 0;
        this.cntTotalEmpleado = 0;
        this.acPorc = 0.0;
    }

    procesarEmpleado(e: Cl_Empleado): void{
        this.cntTotalEmpleado++;

        if(e.tipo == 1)
            this.cntObrero++;

        if(e.tipo == 2)
            this.cntAdministrativo++;

        this.acPorc += e.calculadorPorcentaje();
    }

    montAllIncrement():number{
        return this.acPorc;
    }

    porcentaje():number{
        if(this.cntTotalEmpleado === 0)
            return 0;
        else
        return this.cntObrero *100 / this.cntTotalEmpleado;
    }

    cantAdministrativos():number{
        return this.cntAdministrativo;
    }
}