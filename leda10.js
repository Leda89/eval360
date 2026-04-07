//Functions

function helloOne(){
    console.log('helloOne')
}

helloOne()

//
var helloTwo = function(){
    console.log('HelloTwo')
}
helloTwo()

//
var helloThree =() => {
        console.log('helloThree')
}
helloThree() 

//

function printName(name,lastname){
    console.log(name + ' ' + lastname)
}
printName('Leda','Nestori')



//
function multipleByTwo(number){
    var result = number *2
    return result
}
var myResult = multipleByTwo(20)
console.log(myResult)

//import functions

import {printAge} from './helpers/printHelper.js'
printAge(5)

// //import everything
import * as helper from './helpers/printHelper.js'
helper.printAge(15)