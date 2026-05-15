//Calculator

//Addition
const add = (a,b) => a+b;
console.log("Add : ",add(2,4));

//Substraction
const substraction = (a,b) => a-b;
console.log("Substract : ",substraction(4,2));

//Multiplication
const mul = (a,b) => a*b;
console.log("Multiply : ",mul(2,4));

//Division
const divide = (a,b) => b === 0 ? "Can't divide by zero!" : a/b
console.log("Division : ",divide(2 , 10));


//Modulus
const mod = (a,b) => b === 0 ? "Can't divide by zero !" : a%b;
console.log("Modulus : ",mod(2,4));