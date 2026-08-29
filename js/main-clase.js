//if//
let validar = true
if (validar) {
    console.log("Variable verdera")
}

let fruta = "pera"
let mes = agosto
if (fruta == "pera"){
    console.log("Me parece que es invierno")
} else if(fruta == "frutilla"){
    console.log("es primavera")
} else {
    console.log("banana o manzana son todo el año")
}

// or ||//
if (fruta == sandia || mes == enero){
    console.log("es verano")
}

// and &&//
if (fruta == sandia && mes == enero){
    console.log("es verano")
}

//mayor y menor//
let edad = 18
if (edad >= 18){
    console.log("puedes consumir")
} else {
    console.log("no puedes")
}

// for//
for("desde"; "hasta"; "frecuencia-actualizacion") {
    //bloque de codigo a ejecutar//
}

for(let i=1; i<=10; i++) {
    console.log(i)
}
//pythontutor.com//

let numero = parseInt(prompt("Bienvenidos, q tabla de mult desesa?"))
console.log("Tabla del " + numero)
for(let i=1; i<=15; i++){
    let resultado = numero*i
    console.log(numero + "x" + i + ":" + resultado)
}

//while//
let continuar = true
while(continuar){
   let numero = parseInt(prompt("Bienvenidos, q tabla de mult desesa?"))
console.log("Tabla del " + numero)
for(let i=1; i<=15; i++){
    let resultado = numero*i
    console.log(numero + "x" + i + ":" + resultado)
}
let confirmacion = prompt("desea continuar?si/no").toLowerCase()
if (confirmacion == "no"){
    continuar = false
    console.log("Gracias")
} 
}

//switch case//
let menu = parseInt(prompt("ingrese 1, ver cta, 2 para extraccion 3 para deposito, otro N para salir"))

switch(menu) {
    case 1: 
        console.log("Total 30 mil")
        break
    case 2: 
        console.log("extrae")
        break
    case 3: 
        console.log("Salir")
        break
    default:
        console.log("Retire tarjeta")
}

let continuar = true
while(continuar) {
    let menu = parseInt(prompt("ingrese 1, ver cta, 2 para extraccion 3 para deposito, otro N para salir"))

    switch(menu) {
        case 1: 
            alert("Total 30 mil")
            break
        case 2: 
            alert("extrae")
            break
        case 3: 
            alert("Salir")
            break
        default:
            alert("Retire tarjeta")
    }
    let confirmacion = prompt("desea continuar?si/no").toLowerCase()
    if (confirmacion == "no"){
        continuar = false
        alert("Retira Tarjeta")
    }
}