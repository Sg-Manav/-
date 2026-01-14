const messages = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again 😢",
  "nooo plzzz 🥺🥺"..."
];

let messageIndex = 0;

function handleNoClick() {
  const noBtn = document.querySelector(".no-button");
  const yesBtn = document.querySelector(".yes-button");

  noBtn.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const size = parseFloat(
    window.getComputedStyle(yesBtn).fontSize
  );

  yesBtn.style.fontSize = `${size * 1.4}px`;
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}