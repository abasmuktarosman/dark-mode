const toggleButton = document.getElementById("mode-toggle");

function switchMode() {
  document.body.classList.toggle("dark-mode");
  toggleButton.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "Toggle Light Mode";
  } else {
    toggleButton.textContent = "Toggle Dark Mode";
  }
}

toggleButton.addEventListener("click", switchMode);
