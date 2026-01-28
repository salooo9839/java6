
// Employee Role & Access Level
let role = prompt("Enter your role (admin / manager / developer / intern)").toLowerCase();

switch (role) {
  case "admin":
    alert("Full system access");
    break;
  case "manager":
    alert("Team management access");
    break;
  case "developer":
    alert("Code access");
    break;
  case "intern":
    alert("Limited access");
    break;
  default:
    alert("Invalid input. Please try again.");
}
// Online Payment Method Selection

let paymentMethod = prompt("Choose payment method (credit / debit / upi / cod)").toLowerCase();

switch (paymentMethod) {
  case "credit":
    alert("You selected Credit Card payment");
    break;
  case "debit":
    alert("You selected Debit Card payment");
    break;
  case "upi":
    alert("You selected UPI payment");
    break;
  case "cod":
    alert("You selected Cash on Delivery");
    break;
  default:
    alert("Invalid input. Please try again.");
}


// Order Status Checker
let orderStatus = prompt(
  "Enter order status (placed / packed / shipped / delivered / cancelled)"
).toLowerCase();

switch (orderStatus) {
  case "placed":
    alert("Your order has been placed.");
    break;
  case "packed":
    alert("Your order is packed.");
    break;
  case "shipped":
    alert("Your order is on the way.");
    break;
  case "delivered":
    alert("Your order has been delivered.");
    break;
  case "cancelled":
    alert("Your order has been cancelled.");
    break;
  default:
    alert("Invalid input. Please try again.");
}

// Office Working Day Checker

let day = prompt("Enter day name (Monday – Sunday)").toLowerCase();

switch (day) {
  case "monday":
  case "tuesday":
  case "wednesday":
  case "thursday":
  case "friday":
    alert("Working day");
    break;
  case "saturday":
    alert("Half day");
    break;
  case "sunday":
    alert("Holiday");
    break;
  default:
    alert("Invalid input. Please try again.");
}
