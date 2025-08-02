class Servicio{
    constructor(articulo,descripcion,precio,imagen){
        this.articulo = articulo;
        this.descripcion = descripcion;
        this.precio = precio;
        this.imagen = imagen
    }
    mostrarHTML(){
        return`
        <div class="servicio">
            <div>
                <h2>${this.articulo}</h2>
                <p>
                    <strong>Descripcion: </strong>${this.descripcion}<br>
                    <strong>Precio: </strong>Q. ${(this.precio.toLocaleString('en-EN', 
                                {minimumFractionDigits: 2,maximumFractionDigits: 2}))}
                </p>
            </div>
            <div>
                <img src="${this.imagen}" alt="${this.articulo}" width="150">
            </div>
        </div>
            `
    }
}

class Bodega{
    constructor(){
        this.servicios = []
    }
    agregarServicio(servicio){
        this.servicios.push(servicio)
        this.mostrarServicios()
    }
    mostrarServicios(){
        const contenedor = document.getElementById("mostrarServicios")
        contenedor.innerHTML = this.servicios.map(s => s.mostrarHTML()).join('')
    }
}

const miBodega = new Bodega()

miBodega.agregarServicio(new Servicio("Crayones para colorear","Ideales para escribir o dibujar con precisión. Su mina resistente permite trazos suaves y definidos.",30,"https://www.pngmart.com/files/23/Crayola-PNG-HD.png"))
miBodega.agregarServicio(new Servicio("Cuadernos","Perfectos para tomar apuntes o llevar registros. Su encuadernado facilita el uso diario en clases u oficina.",18,"https://www.pngmart.com/files/23/Book-Stack-PNG-Clipart.png"))
miBodega.agregarServicio(new Servicio("Marcadores permanentes","Escriben sobre múltiples superficies. Sus tintas intensas y duraderas los hacen útiles para etiquetas y presentaciones.",75,"https://www.pngmart.com/files/22/Art-Supplies-PNG-Image.png"))
miBodega.agregarServicio(new Servicio("Tijeras escolares","Diseñadas para cortar papel de forma segura. Tienen bordes redondeados y mango cómodo para facilitar su uso.",22,"https://www.pngmart.com/files/1/Scissors-Realistic-PNG.png"))



document.getElementById("formServicio").addEventListener("submit",function(e){
    e.preventDefault()

    const articulo = document.getElementById("articulo").value;
    const descripcion = document.getElementById("descripcion").value
    const precio = document.getElementById("precio").value
    const imagen = document.getElementById("imagen").value

    const nuevoServicio = new Servicio(articulo,descripcion,precio,imagen)

    miBodega.agregarServicio(nuevoServicio)

    document.getElementById("formServicio").reset()
})

const datosServicio = miBodega.servicios.map(s => ({
    articulo: s.articulo,
    precio: s.precio,
    imagen: s.imagen
}))

localStorage.setItem("datosServicios",JSON.stringify(datosServicio))