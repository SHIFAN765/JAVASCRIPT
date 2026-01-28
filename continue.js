let text = "";

loop1: for (let j = 1; j < 7; j++) {
  loop2: for (let i = 1; i < 7; i++) {
    if (i === 3) { continue loop1; }
    text += i;
   }
}
console.log(text)

let text1 = "";

loop1: for (let j = 1; j < 5; j++) {
  loop2: for (let i = 1; i < 5; i++) {
    if (i === 3) { continue loop2; }
    text1 += i;
   }
}
console.log(text1)

let text2 =""
for (let i = 1; i < 10; i++) {
  if (i === 3) { continue; }
  text2 += "The number is " + i ;
}
console.log(text2)
