
import { agregarProducto, eliminarProducto, obtenerProducto, obtenerProductos } from "./productos.js"
main()

function main (){


    const argumentos = process.argv.slice(2)

    if (argumentos[0] == "GET" && argumentos[1] == "products"){
        obtenerProductos()
    }else if(argumentos[0] == "GET" && argumentos[1].includes("products/")){
        const posicion = argumentos[1].indexOf("/")
        obtenerProducto(argumentos[1].slice(posicion))
    }else if (argumentos[0] == "POST" && argumentos[1] == "products" && argumentos.length == 5){
        const producto = {
            title: argumentos[2],
            price: argumentos[3],
            category: argumentos[4]
        }

        agregarProducto(producto)
    }else if (argumentos[0] == "DELETE" && argumentos[1].includes("products/")) {
        const posicion = argumentos[1].indexOf("/")
        eliminarProducto(argumentos[1].slice(posicion))
    }else{
        console.log("Comando y/o parametros erroneos")
    }

}

