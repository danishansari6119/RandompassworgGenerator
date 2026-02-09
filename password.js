let generatePassword = document.querySelector(".Generate-Password");
let Copy = document.querySelector(".copy-Password");
let input = document.querySelector(".input");
console.log(generatePassword);
console.log(Copy);
console.log(input);

function generateRandom() {
    let length = 8;
    let char = "abcdefghijklmnopqrstuvwxyz!@#%)(ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";

    for (let i = 0; i < length; i++){
        let index = Math.floor(Math.random() * char.length);
        result += char[index];

    }
    return result;

}
generatePassword.addEventListener("click", function () {
    console.log(generateRandom());
    let password = generateRandom();
    input.value = password;
    
});

Copy.addEventListener("click", function () {

    if (input.value === "") {
        alert("generate password");
    }
    else {
        input.select();
        document.execCommand("Copy");
        alert("password coppied")
        input.value=""
    }
})