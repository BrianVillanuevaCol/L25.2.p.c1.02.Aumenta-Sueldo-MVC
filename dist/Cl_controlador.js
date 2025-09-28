export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarEmpleado() {
        this.modelo.procesarEmpleado(this.vista.procesarEmpleado());
        this.vista.reporteEmpleado({
            montAllIncrement: this.modelo.montAllIncrement(),
            porcentaje: this.modelo.porcentaje(),
            cantAdministrativos: this.modelo.cantAdministrativos()
        });
    }
}
