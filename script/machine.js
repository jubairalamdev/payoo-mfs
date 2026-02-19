const getValueFromInput = id => {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}

const getBalance = id => {
    const balanceElement = document.getElementById("balance");
    const currentBlaance = balanceElement.innerText;
    return Number(currentBlaance);
}

const setBalance = value => {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}

export { getValueFromInput, getBalance, setBalance }