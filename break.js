let date = new Date().getDay();
 
switch (date) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case  6:
    day = "Saturday";
}
console.log(day)


let month = new Date().getMonth();
 
switch (month) {
  case 0:
    month = "jan";
    break;
  case 1:
    month = "feb";
    break;
  case 2:
    month = "mar";
    break;
  case 3:
    month = "apr";
    break;
  case 4:
    month = "may";
    break;
  case 5:
    month = "june";
    break;
  case  6:
    month = "july";
    break;
  case 7:
    month = "aug";
    break;
  case 8:
    month = "sep";
    break;
  case 9:
    month = "oct";
    break;
  case 10:
    month = "nov";
    break;
  case 11:
    month = "dec";
    
}
console.log(month)

switch (new Date().getDay()) {
  case 6:
    text = "Today is Saturday";
    break;
  case 0:
    text = "Today is Sunday";
    break;
  default:
    text = "Looking forward to the Weekend";
  }
    console.log(text)

    
