document.getElementById("login-btn").addEventListener("click", () => {
    // Get Mobile Number
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;

    // Get Pin
    const pinInput = document.getElementById("input-pin");
    const pin = pinInput.value;

    // Match Pin & Mobile Number
    if (contactNumber == "01234567890" && pin == "1234") {
        alert("Login Successful");
        window.location.assign("/home.html");
    }
    else {
        alert("Login Failed");
    }
})