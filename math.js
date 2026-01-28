let num = -10;

console.log(Math.abs(num)); 

console.log(Math.round(4.6)); 

console.log(Math.round(4.4));

console.log(Math.ceil(4.1)); 

console.log(Math.floor(4.9)); 

console.log(Math.pow(2, 3)); 

console.log(Math.sqrt(16)); 

console.log(Math.max(10, 20, 5, 40)); 

console.log(Math.min(10, 20, 5, 40)); 

console.log(Math.random());

let randomNum = Math.floor(Math.random() * 10) + 1;

console.log(randomNum);

console.log(Math.trunc(4.9)); 

console.log(Math.sign(-5)); 

console.log(Math.sign(0));  

console.log(Math.sign(5));

console.log(Math.PI); 


function calculate(a, b) {
  console.log("Addition:", a + b);
  console.log("Subtraction:", a - b);
  console.log("Multiplication:", a * b);
  console.log("Division:", a / b);
}

calculate(10, 5);
