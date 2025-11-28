** start of script.js **

let str = "A-tisket a-tasket A green and yellow basket";
let num = 8;
function truncateString(str, num) {
  if ( str.length <= num) {
    return str;
  } else {
    return str.slice(0, num) + "...";
  }
  
}

console.log(truncateString(str, num));


** end of script.js **

