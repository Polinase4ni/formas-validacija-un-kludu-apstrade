console.log("JS pieslēgts un darbojas");

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const msg = document.getElementById("msg");

function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();

  msg.textContent = "";
  msg.className = "msg";
  nameInput.classList.remove("error", "ok");
  emailInput.classList.remove("error", "ok");

  if (nameVal === "") {
    msg.textContent = "Kļūda: ievadi vārdu.";
    msg.classList.add("err");
    nameInput.classList.add("error");
  } else if (nameVal.length < 2) {
    msg.textContent = "Kļūda: vārdam jābūt vismaz 2 rakstzīmēm.";
    msg.classList.add("err");
    nameInput.classList.add("error");
  } else if (emailVal === "") {
    msg.textContent = "Kļūda: ievadi e-pastu.";
    msg.classList.add("err");
    emailInput.classList.add("error");
  } else if (!isValidEmail(emailVal)) {
    msg.textContent = "Kļūda: e-pasta formāts nav pareizs (piemēram, vards@domena.lv).";
    msg.classList.add("err");
    emailInput.classList.add("error");
  } else {

    msg.textContent = "Veiksmīgi! Forma ir pārbaudīta un dati ir pareizi.";
    msg.classList.add("ok");
    nameInput.classList.add("ok");
    emailInput.classList.add("ok");

  }
});
