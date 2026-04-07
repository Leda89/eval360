//Logical Operators

//logical AND
//console.log (true && true )
//console.log (true && false)

//logical OR
//console.log (true || true)
//console.log (true || false)


var ageIsMoreThanEighteen = true
var isUSCitizien = true
var DL = ageIsMoreThanEighteen && isUSCitizien

console.log ('Eligible for Licence :'+ DL)

var ageIsMoreThanEighteen = false
var isUSCitizien = false
var DL = ageIsMoreThanEighteen || isUSCitizien

console.log ('Non-Eligible for Licence :'+ DL)
console.log (!true)
console.log (6 !== 10)