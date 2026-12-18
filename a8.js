let weight = Number(prompt("Enter weight (kg):"));
let height = Number(prompt("Enter height (m):"));

let bmi = weight / (height * height);

console.log("BMI:", bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("Category: Underweight");
}
else if (bmi < 25) {
    console.log("Category: Normal weight");
}
else if (bmi <= 29.9) {
    console.log("Category: Overweight");
}
else {
    console.log("Category: Obesity");
}