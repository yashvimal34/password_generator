const passwordBox = document.getElementById("Password")
const length = 8;
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()={}[]|";
const passBtn = document.getElementById("btn");
const copyBtn = document.getElementById("copyBtn");

const allChars = upperCase + lowerCase + number + symbol;

function createPassword() {
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random() * number.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];

    while (length > password.length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    };
    passBtn.addEventListener("click", () => {
        passwordBox.value = password;
        createPassword();
    });  
};
createPassword();

function copyPassoword() {
copyBtn.addEventListener("click", () => {
    passwordBox.select();
    document.execCommand("copy");
    copyPassoword();
})
};
copyPassoword();


