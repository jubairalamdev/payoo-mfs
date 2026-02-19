import { getValueFromInput, getBalance, setBalance } from "./machine.js";
// console.log(getValueFromInput);

document.getElementById("cashout-btn").addEventListener("click", () => {
    // Get The Agenct Number & Validate it
    const cashoutNumber = getValueFromInput("cashout-number");
    if (cashoutNumber.length < 11) {
        alert("Agent Number Invalid!");
        return;
    }

    // Get The Amount, Validate, Convert to Number
    const cashoutAmount = getValueFromInput("cashout-amount")

    // Get Current Balance, validate, convert to number
    const balance = getBalance();

    // calculate new balance
    const newBalance = balance - Number(cashoutAmount);

    if (newBalance < 0) {
        alert("Invalid Amount");
        return;
    }

    // Get The Pin and Verify
    const pin = getValueFromInput("cashout-pin");
    if (pin === "1234") {
        alert("Cashout Successful");
        setBalance(newBalance)
    }
    else {
        alert("Invalid Pin");
        return;
    }
}) 