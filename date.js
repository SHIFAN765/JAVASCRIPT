const d = new Date("2022-03-25");
console.log(d)

const a = new Date();
a.toUTCString();
console.log(a)

const b = new Date();
b.getFullYear();
console.log(b)

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const c = new Date("2021-03-25");
let month = months[c.getMonth()];
console.log(month)

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const f = new Date();
let day = days[f.getDay()];
console.log(day)

const monthss = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const o = new Date();
let monthsss = monthss[o.getMonth()];
console.log(monthsss)