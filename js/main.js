let continuar = true

while(continuar) {
    let menu = parseInt(prompt("Ingresa 1 para Cotizar Toldo, 2 para Cotizar Vela, 3 para Cotizar Cierre, o otro numero para salir"))

    let medida  = 0
    let email = ""

    switch(menu) {
        case 1:
            medida = parseInt(prompt("Ingresa los m2 del Toldo"))
            alert("Te enviaremos cotizacion por un Toldo de " + medida + "m2")
            break
        case 2:
            medida = parseInt(prompt("Ingresa los m2 de la Vela"))
            alert("Te enviaremos cotizacion por una Vela de " + medida + "m2")
            break
        case 3:
            medida = parseInt(prompt("Ingresa los m2 del Cierre"))
            alert("Te enviaremos cotizacion por un Cierre de " + medida + "m2")
            break
        default:
            alert("Salir")

    }

    if (medida > 0) {
        email = prompt("Indiquenos su email de contacto y le enviaremos la cotizacion")    
    }
        let confirmacion = prompt("desea continuar?si/no").toLowerCase()
    if (confirmacion == "no"){
        continuar = false
        alert("Gracias por su consulta, le enviaremos la cotizacion a su email: " + email)
    }
}