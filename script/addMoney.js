import { getBalance, getValueFromInput, setBalance } from "./machine.js"

document.getElementById("add-money-btn").addEventListener("click", () => {
    const bankSelection = getValueFromInput("add-money-bank");
    if (bankSelection == "Select a bank") {
        alert("Please Select a Bank");
        return;
    }
    
    const bankNumber = getValueFromInput("add-money-number");
    if (bankNumber.length != 11) {
        alert("Invalid Bank Account Number");
        return;
    }
    
    const addAmount = getValueFromInput("add-money-amount");
    if (addAmount.length <= 0) {
        alert("Invalid Amount");
        return;
    }

    const pin = getValueFromInput("add-money-pin");
    if (pin != "1234") {
        alert("Invalid Pin Number");
        return;
    }
    else {
        const newBalance = getBalance() + Number(addAmount);
        alert("Money Successfully Added!")
        setBalance(newBalance);
    }
})