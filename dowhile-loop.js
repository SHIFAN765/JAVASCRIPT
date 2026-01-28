let number3 =78910;
let count =0;
do{
    count++;
    number3 =Math.floor(number3 / 10);
}
while( number3 > 0);
console.log("test digit", count);


let n = 5;
let fact =1;
do {
    fact *=n;
    n --;
} while (n > 0);

console.log("the fact is ",fact);


let number =1234;
let count1 =0;
do{
    count1++;
    number =Math.floor(number / 10);
}
while( number > 0);
console.log("test digit", count1);


let num = 10;
let factt =1;
do {
    factt *=num;
    num --;
} while (num > 0);

console.log("the fact is ",factt);

