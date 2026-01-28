let marks =15;
if(marks >=90){
    grade ="Grade A";
}else if(marks >=75){
    grade ="Grade B";
}else if (marks >=60){
    grade ="Grade C";
}else{
    grade ="Fail";
}
console.log(grade)



let time = new Date().getHours();
if (time < 10) {
  greeting = "Good morning";
} else if (time < 20) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
console.log(greeting)


let mark =95;
if(mark >=90){
    grade ="Grade A";
}else if(mark >=75){
    grade ="Grade B";
}else if (mark >=60){
    grade ="Grade C";
}else{
    grade ="Fail";
}
console.log(grade)


let a =10;
let b =5;
let operator ="*";
if (operator ==="+"){
    operators =a+b;
}else if(operator ==="-"){
    operators =a-b;
}else if(operator ==="*"){
    operators =a*b;
}else{
    operators ="invalid operator";
}
console.log(operators)
