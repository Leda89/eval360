export function printAge(age){
    console.log(age)
}

 export class CustomerDetails{
    /**
     * This method will print the first name
     * @param {string} firstName 
     */
    printFirstName(firstName){
        console.log(firstName)
    }
    /**
     * This method will print the last name 
     * @param {string} lastName 
     */
    printLastName(lastName){
        console.log(lastName)
    }
}
export const customerDetails = new CustomerDetails()

export function happyBD(name, age) {
  console.log(`Happy ${age}th BDay, ${name}`);
}
