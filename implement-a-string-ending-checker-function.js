** start of script.js **

let str1 = "Open sesame";
let str2 = "game";

function confirmEnding(str1, str2) {
  let ending = str2.length;
  if (str1.slice(-ending) == str2) {
    return true;
  } else {
    return false;
  }
}

let result = confirmEnding(str1, str2);

console.log(result);




** end of script.js **

