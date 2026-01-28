let i = 0;
while (i < 10) {
  console.log( i)
  i++;
}

let num =2;
while (num < 20){
    console.log(num)
    num += 2;
}


let number1 = 1234;
let sum = 0 ;
while (number1 > 0){
    sum += number1 % 10;
    number1 = Math.floor(number1 / 10);
}
console.log("the sum is ", sum);


let number2 =4567;
let reversed =0;
while( number2 >0){
    let digit = number2 % 10;
    reversed =reversed + 10 + digit;
    number2 = Math.floor (number2 / 10);
}
console.log("the sum is ",reversed)
