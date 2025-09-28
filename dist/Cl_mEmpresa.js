export default class Cl_mEmpresa {
    constructor() {
        this.cntAdministrativo = 0;
        this.cntObrero = 0;
        this.cntTotalEmpleado = 0;
        this.acPorc = 0.0;
        this.cntObrero = 0;
        this.cntTotalEmpleado = 0;
        this.acPorc = 0.0;
    }
    procesarEmpleado(e) {
        this.cntTotalEmpleado++;
        if (e.tipo == 1)
            this.cntObrero++;
        if (e.tipo == 2)
            this.cntAdministrativo++;
        this.acPorc += e.calculadorPorcentaje();
    }
    montAllIncrement() {
        return this.acPorc;
    }
    porcentaje() {
        if (this.cntTotalEmpleado === 0)
            return 0;
        else
            return this.cntObrero * 100 / this.cntTotalEmpleado;
    }
    cantAdministrativos() {
        return this.cntAdministrativo;
    }
}
