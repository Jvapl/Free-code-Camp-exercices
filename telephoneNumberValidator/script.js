const userInputEl = document.getElementById("user-input");
const checkButtonEl = document.getElementById("check-btn");
const clearBtnEl = document.getElementById("clear-btn");
const resultsDivEl = document.getElementById("results-div")

const telephoneChecker = /^(?:\+1|1)?[ .-]?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/

const checkTelephone = () => {
    if (userInputEl.value === "") {
        alert("Please provide a phone number")
        return
    }
    if (telephoneChecker.test(userInputEl.value)) {
        resultsDivEl.innerText = `Valid US number: ${userInputEl.value}`
    } else {
        resultsDivEl.innerText = `Invalid US number: ${userInputEl.value}`
    }
}

clearBtnEl.addEventListener("click", clearBtn => {
    userInputEl.value = ""
    resultsDivEl.innerText = ""
})