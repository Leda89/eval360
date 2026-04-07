//LOOPS

// console.log ('Hello World!')
// console.log ('Hello World!')
// console.log ('Hello World!')
// console.log ('Hello World!')
// console.log ('Hello World!')

for(let i=0; i<5; i++){
    console.log ('Hello World!' +i)
}

var cars = ["Shkoda", "Mercedes", "Tesla"]
for(let car of cars){
    console.log(car)
    if (car == "Shkoda"){
        break
    }
}

cars.forEach(car =>{
    console.log(car)
})