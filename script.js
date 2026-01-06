document.addEventListener("DOMContentLoaded", function () {
    const generateBtn = document.getElementById("generate-btn");
    const passwordDisplay = document.getElementById("password-output");
    const lengthInput = document.getElementById("password-length");
    const uppercaseCheckbox = document.getElementById("include-uppercase");
    const lowercaseCheckbox = document.getElementById("include-lowercase");
    const numbersCheckbox = document.getElementById("include-numbers");
    const symbolsCheckbox = document.getElementById("include-symbols");
    const copyBtn = document.getElementById("copy-btn");

    function generatePassword() {   
        const length = parseInt(lengthInput.value);
        const includeUppercase = uppercaseCheckbox.checked;
        const includeLowercase = lowercaseCheckbox.checked;
        const includeNumbers = numbersCheckbox.checked;
        const includeSymbols = symbolsCheckbox.checked;
        const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
        const numberChars = "0123456789";
        const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
        let allChars = "";
        let password = "";
        if (includeUppercase) allChars += uppercaseChars;
        if (includeLowercase) allChars += lowercaseChars;
        if (includeNumbers) allChars += numberChars;
        if (includeSymbols) allChars += symbolChars;
        if (allChars === "") {
            alert("Please select at least one character type.");
            return "";
        }

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * allChars.length);
            password += allChars[randomIndex];
        }
        return password;
    }
    generateBtn.addEventListener("click", function () {
        const password = generatePassword();
        passwordDisplay.value = password;
    });
    copyBtn.addEventListener("click", function () {
        passwordDisplay.select();
        document.execCommand("copy");
        alert("Password copied to clipboard!");
    });
});
