let maths = Number(prompt("Enter Maths score:"));
let science = Number(prompt("Enter Science score:"));

let eligibility = maths >= 90 && science >= 85;

console.log("Scholarship Eligibility:", eligibility);