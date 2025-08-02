class Empleado{
    constructor(nomEmpleado,puesto,salario,foto){
        this.nomEmpleado = nomEmpleado,
        this.puesto = puesto,
        this.salario = salario,
        this.foto = foto
    }
    mostrarHTML(){
        return`
        <div class="empleado">
            <div>
                <h2>${this.nomEmpleado}</h2>
                <p>
                    <strong>Puesto: </strong>${this.puesto}<br>
                    <strong>Salario: </strong>Q. ${(this.salario.toLocaleString('en-EN', 
                                {minimumFractionDigits: 2,maximumFractionDigits: 2}))}
                </p>
            </div>
            <div>
                <img class="fotoEmpleado" src="${this.foto}" alt="${this.nomEmpleado}" width="150">
            </div>
        </div>
        `
    }
}

class Planilla{
    constructor(){
        this.empleados = []
    }
    agregarEmpleado(empleado){
        this.empleados.push(empleado)
        this.mostrarEmpleados()
    }
    mostrarEmpleados(){
        const contenedor = document.getElementById("mostrarEmpleados")
        contenedor.innerHTML = this.empleados.map(e => e.mostrarHTML()).join('')
    }
}

const miPlanilla = new Planilla()

miPlanilla.agregarEmpleado(new Empleado("Jefree Suruy","Jefe de Sucursal",15000,"https://pbs.twimg.com/profile_images/1623995003734315008/gSO8GdCk_400x400.jpg"))
miPlanilla.agregarEmpleado(new Empleado("Estefany Rodriguez","Secretaria",7500,"https://pbs.twimg.com/profile_images/1677354228342312960/GS574Ki6_400x400.jpg"))
miPlanilla.agregarEmpleado(new Empleado("Nory Salguero","Cajera",5800,"https://pbs.twimg.com/profile_images/1853541679044694016/RBnIMOQn_400x400.jpg"))
miPlanilla.agregarEmpleado(new Empleado("Pamela Garcia","Acomodadora",4500,"https://pbs.twimg.com/profile_images/1757531076036313088/pR5-DNUM_400x400.jpg"))

document.getElementById("formEmpleado").addEventListener("submit",function(e){
    e.preventDefault()

    const nomEmpleado = document.getElementById("nomEmpleado").value;
    const puesto = document.getElementById("puesto").value
    const salario = document.getElementById("salario").value
    const foto = document.getElementById("foto").value

    const nuevoEmpleado = new Empleado(nomEmpleado,puesto,salario,foto)

    miPlanilla.agregarEmpleado(nuevoEmpleado)

    document.getElementById("formEmpleado").reset()
})