class Compra{
    constructor(nomCliente,articulo,precio,cantidad,imagen,total){
        this.nomCliente = nomCliente
        this.articulo = articulo
        this.precio = precio
        this.cantidad = cantidad
        this.imagen = imagen
        this.total = total
    }
    mostrarHTML(){
        return`
        <div class ="compra">
            <div>
                <p>
                    <strong>Cliente: </strong>${this.nomCliente}<br>
                    <strong>Articulo: </strong>${this.articulo}<br>
                    <strong>Precio: </strong>Q. ${this.precio}.00<br>
                    <strong>Cantidad: </strong>${this.cantidad}<br>
                    <strong>Total: </strong>Q. ${this.total}.00
                </p>
            </div>
            <div>
                <img src="${this.imagen}" alt=${this.articulo} width="150">
            </div>
        </div>
        `
    }
}

class Data{
    constructor(){
        this.compras = []
    }
    agregarCompra(compra){
        this.compras.push(compra)
        this.mostrarCompras()
    }
    mostrarCompras(){
        const contenedor = document.getElementById("mostrarCompras")
        contenedor.innerHTML = this.compras.map(c => c.mostrarHTML()).join('')
    }
}

const miData = new Data()

document.getElementById("formCompra").addEventListener("submit",function(e){
    e.preventDefault()

    const nomCliente = document.getElementById("nomCliente").value;
    const articulo = document.getElementById("articulo").value;

    if (nomCliente === "" || articulo === "") {
        alert("Por favor seleccione un cliente y un artículo.");
        return;
    }
    
    const cantidad = document.getElementById("cantidad").value;

    const precio = document.querySelector("#articulo option:checked").getAttribute("data-precio")

    const imagen = document.querySelector("#articulo option:checked").getAttribute("data-imagen")

    const total = parseFloat(precio) * parseFloat (cantidad)

    const nuevaCompra = new Compra(nomCliente,articulo,precio,cantidad,imagen,total)

    miData.agregarCompra(nuevaCompra)

    document.getElementById("formCompra").reset()

})

// Recuperar datos del cliente
const selectCliente = document.getElementById("nomCliente");

selectCliente.innerHTML = `<option value="">Seleccione Cliente</option>`

const clientesGuardados = JSON.parse(localStorage.getItem("datosClientes")) || [];

clientesGuardados.forEach(cli => {
    const opcion = document.createElement("option")
    opcion.value = cli.nomCliente;
    opcion.textContent = `${cli.nomCliente}`
    selectCliente.appendChild(opcion)
})


// Recuperar datos de servicios
const selectArticulo = document.getElementById("articulo")

selectArticulo.innerHTML = `<option value="">Seleccione Articulo</option>`

const serviciosGuardados = JSON.parse(localStorage.getItem("datosServicios")) || [];

serviciosGuardados.forEach(ser =>{
    const opcionser = document.createElement("option")
    opcionser.value = ser.articulo;
    opcionser.textContent = `${ser.articulo} -  Q.${ser.precio}.00`
    opcionser.setAttribute("data-precio",ser.precio)
    opcionser.setAttribute("data-imagen",ser.imagen)
    selectArticulo.appendChild(opcionser)
})