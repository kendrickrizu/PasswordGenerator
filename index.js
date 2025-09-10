const characters =
  ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P",
    "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h",
    "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$",
    "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";",
    "<", ">", ".", "?", "/"];

const displayA = document.querySelector(".A")
const displayB = document.querySelector(".B")
const generatePasswordBtn = document.querySelector(".generate-password-btn")
const lengthInput = document.getElementById("length-input")

generatePasswordBtn.addEventListener("click", generatePassword)

function generatePassword() {

  const randomIndexA = () => { return Math.floor(Math.random() * (characters.length - 1)) }
  const randomIndexB = () => { return Math.floor(Math.random() * (characters.length - 1)) }
  let passwordA = ""
  let passwordB = ""

  if (lengthInput.value.trim() < 16 && lengthInput.value.trim() > 0) {
    for (let i = 0; i < lengthInput.value.trim(); i++) {
      passwordA += characters[randomIndexA()]
      passwordB += characters[randomIndexB()]
    }
    displayA.textContent = passwordA
    displayB.textContent = passwordB
  } else {
    alert("MAXIMUM PASSWORD LENGTH IS 15!!")
  }

}

