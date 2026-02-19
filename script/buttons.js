const cashoutSection = document.getElementById("cashout");
const addMoneySection = document.getElementById("add-money");

document.getElementById("add-money-main-btn").addEventListener("click", () => {
    addMoneySection.classList.remove("hidden");
    cashoutSection.classList.add("hidden");
})

document.getElementById("cashout-main-btn").addEventListener("click", () => {
    cashoutSection.classList.remove("hidden");
    addMoneySection.classList.add("hidden");
})