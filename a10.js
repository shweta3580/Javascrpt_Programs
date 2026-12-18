let total = Number(prompt("Enter total amount:"));

if (total > 100) {

    let discount = total * 10 / 100;

    total -= discount;
}

console.log("Discounted total:", total);