** start of script.js **


let count = 0;

function cc(card) {
  // Increase count for 2–6
  if (card >= 2 && card <= 6) {
    count++;
  }
  // Decrease count for 10, J, Q, K, A
  else if (
    card === 10 ||
    card === "J" ||
    card === "Q" ||
    card === "K" ||
    card === "A"
  ) {
    count--;
  }

  // Decide Bet or Hold
  let decision = count > 0 ? "Bet" : "Hold";

  return count + " " + decision;
}

console.log(cc("A"));
console.log(cc("A"));
console.log(cc("5"));
console.log(cc("6"));




** end of script.js **

