function runPortal() {
    let username = prompt("Enter your username:");
    let password = prompt("Enter your password:");
    let age = parseInt(prompt("Enter your age:"));
    let isStudent = confirm("Are you a student? Click OK for Yes, Cancel for No.");
    let isMember = confirm("Are you a member? Click OK for Yes, Cancel for No.");
    let price = parseFloat(prompt("Enter product price:"));

    if (username === "admin" && password === "1234") {
        alert("Login successful");

        if (age >= 18) {
            alert("Age verified");

            let discount = 0;

            if (isStudent && isMember) {
                discount = 0.30;
            } else if (isStudent || isMember) {
                discount = 0.20;
            } else {
                discount = 0;
            }

            let finalPrice = price - (price * discount);

            alert(
                "Original price: " + price +
                "\nDiscount applied: " + discount * 100 + "%" +
                "\nFinal price: " + finalPrice
            );

        } else {
            alert("Underage - access denied");
        }

    } else {
        alert("Invalid login details");
    }
}
