export async function obtenerProductos () {
    try{  
        const response = await fetch("https://fakestoreapi.com/products",{
            method: "GET"
        })

        const data = await response.json()

        console.log(`Lista de productos: `)
        data.map((producto) => {
            console.log(producto)
        })
        
    }catch(error){
        console.log(error)
    }
}

export async function obtenerProducto(id) {
    try{
        const response = await fetch(`https://fakestoreapi.com/products/${id}`,{      
            method: "GET"
        })

        const data = await response.json()
        console.log("Informacion del producto: ", data)
    }catch(error){
        console.log(error)
    }
}
export async function agregarProducto(producto) {
    try{
        const response = await fetch("https://fakestoreapi.com/products", {
            method: "POST",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify(producto)
        })

        const data = await response.json()
        console.log("Producto agregado: ",data)
    }catch(error){
        console.log(error)
    }
}

export async function eliminarProducto(id) {
    try{
        
        const response = await fetch(`https://fakestoreapi.com/products/${id}`,{
            method: "DELETE"
        })
        const data = await response.json()
        console.log("Producto agregado: ",data)
    }catch(error){
        console.log(error)
    }
}