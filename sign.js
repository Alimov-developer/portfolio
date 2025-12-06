const elForm = document.querySelector(".form");
const elEmailInput = document.querySelector(".user-email");
const elPasswordInput = document.querySelector(".user-password");
const elConfirmInput = document.querySelector(".user-confirm");
const elText = document.querySelector(".text1");
const elText2 = document.querySelector(".text2");
const elText3 = document.querySelector(".text3");

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (
    !elEmailInput.value.includes("@") ||
    (!elEmailInput.value.includes(".com") &&
      !elEmailInput.value.includes(".ru"))
  ) {
    elText.innerHTML = "Please enter a valid email ";
    elText.classList.add("red");
  } else {
    elText.innerHTML = "";
  }
  if (elPasswordInput.value.length < 8 || elPasswordInput.value.includes(" ")) {
    elText2.innerHTML = "Password must be at least 8 ";
    elText2.classList.add("red");
  } else {
    elText2.innerHTML = "";
  }
  if (elConfirmInput.value != elPasswordInput.value) {
    elText3.innerHTML = "Password is incorrect ";
    elText3.classList.add("red");
  } else {
    elText3.innerHTML = "";
  }
});

