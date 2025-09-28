export default class Cl_mEmpleado{
    private _cedula: string = "";
    private _sueldoA: number = 0;
    private _tipo: number = 1;

    constructor({c= "", sA= 0, t=1}){
        this.cedula = c;
        this.sueldoA = sA;
        this.tipo = t;
    }

    set cedula(c:string){
        this._cedula = c;}
    get cedula():string{
        return this._cedula;}

        
    set sueldoA(sA:number){
    this._sueldoA = +sA;}
    get sueldoA():number{
        return this._sueldoA;}

    set tipo(t:number){
        this._tipo = +t;}
    get tipo():number{
        return this._tipo;}

        aumento():number{
            let valor = 0;
            if(this.tipo == 1)
                valor = (this.sueldoA * 0.2) + this.sueldoA;
            else if(this.tipo == 2)
                valor = (this.sueldoA * 0.1) + this.sueldoA;
            return valor;
        }

        calculadorPorcentaje():number{
            let valor = 0;
            if(this.tipo == 1)
                valor = (this.sueldoA * 0.2);
            else if(this.tipo == 2)
                valor = (this.sueldoA * 0.1);
            return valor;
        }

}


