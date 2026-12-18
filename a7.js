let age = Number(prompt("Enter age:"));

let citizen = confirm("Are you a citizen? (OK = Yes, Cancel = No)");

let eligible = !(age < 18) && citizen;

console.log("Are you a citizen?", citizen);
console.log("Eligible to vote:", eligible);