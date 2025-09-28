export default class Cl_mEmpleado {
    constructor({ c = "", sA = 0, t = 1 }) {
        this._cedula = "";
        this._sueldoA = 0;
        this._tipo = 1;
        this.cedula = c;
        this.sueldoA = sA;
        this.tipo = t;
    }
    set cedula(c) {
        this._cedula = c;
    }
    get cedula() {
        return this._cedula;
    }
    set sueldoA(sA) {
        this._sueldoA = +sA;
    }
    get sueldoA() {
        return this._sueldoA;
    }
    set tipo(t) {
        this._tipo = +t;
    }
    get tipo() {
        return this._tipo;
    }
    aumento() {
        let valor = 0;
        if (this.tipo == 1)
            valor = (this.sueldoA * 0.2) + this.sueldoA;
        else if (this.tipo == 2)
            valor = (this.sueldoA * 0.1) + this.sueldoA;
        return valor;
    }
    calculadorPorcentaje() {
        let valor = 0;
        if (this.tipo == 1)
            valor = (this.sueldoA * 0.2);
        else if (this.tipo == 2)
            valor = (this.sueldoA * 0.1);
        return valor;
    }
}
