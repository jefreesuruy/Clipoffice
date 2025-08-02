class Cliente{
    constructor(nomCliente,correo,comentario,calificacion){
        this.nomCliente = nomCliente,
        this.correo = correo,
        this.comentario = comentario
        this.calificacion = calificacion;
    }
    mostrarHTML(){
        const estrellas = '★'.repeat(this.calificacion) + '☆'.repeat(5 - this.calificacion)
        return`
        <div class="cliente">
            <section class="item-comentario">
                <article class="frente">
                    <h2>${this.nomCliente}</h2>
                    <strong>Correo: </strong>${this.correo}<br>
                </article>
                <article class="reverso">
                    <p class="comentario-reverso">
                        <strong>Comentario: </strong>${this.comentario}<br>
                        <strong>Calificación: </strong><span class="estrellas">${estrellas}</span>
                    </p>
                </article>
            </section>
        </div>
        `
    }
}

class Comentario{
    constructor(){
        this.clientes = []
    }
    agregarCliente(cliente){
        this.clientes.push(cliente)
        this.mostrarClientes()
    }
    mostrarClientes(){
        const contenedor = document.getElementById("mostrarClientes")
        contenedor.innerHTML = this.clientes.map(c => c.mostrarHTML()).join('')
    }
}

const miComentario = new Comentario()

miComentario.agregarCliente(new Cliente ("Daniel Orellana","dan199@gmail.com","Recibí mi pedido al día siguiente. Todo bien empacado y en perfecto estado. Muy recomendable.",4))
miComentario.agregarCliente(new Cliente ("Fredy Salguero","fredfred60@hotmail.com","Tuve una duda con mi pedido y me respondieron rápido por correo. Todo se resolvió sin problema.",5))
miComentario.agregarCliente(new Cliente ("Sheyla Picapiedras","picapiedrasheyla@gmail.com","Comparé con otras tiendas y aquí encontré mejores precios. Volveré a comprar.",5))
miComentario.agregarCliente(new Cliente ("Josue Carrillo","Josue11jr@yahoo.com","Tienen todo lo que necesito para la oficina, desde papel hasta artículos de tecnología. ¡Muy completo!",4))

document.getElementById("formCliente").addEventListener("submit",function(e){
    e.preventDefault()

    const nomCliente = document.getElementById("nomCliente").value;
    const correo = document.getElementById("correo").value
    const comentario = document.getElementById("comentario").value;
    const calificacion = parseInt(document.querySelector(`input[name="rating"]:checked`)?.value || 0)

    const nuevoCliente = new Cliente(nomCliente,correo,comentario,calificacion)

    miComentario.agregarCliente(nuevoCliente)

    document.getElementById("formCliente").reset()
})

const datosCliente = miComentario.clientes.map(c =>({
    nomCliente: c.nomCliente
}))

localStorage.setItem("datosClientes", JSON.stringify(datosCliente))