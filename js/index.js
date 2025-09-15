const reminderInput = document.querySelector(".reminder-input");
const addButton = document.querySelector(".reminder-btn");
const reminders = document.querySelector(".reminders")
const reminderbox = document.querySelector(".reminder-box")

// when input is focused
reminderInput.addEventListener("focus", () => {
  addButton.innerHTML = `<i class="fa-solid fa-check"></i>`;
  addButton.classList.add("is-check");
});

// when input loses focus
reminderInput.addEventListener("blur", () => {
  addButton.innerHTML = `<i class="fa fa-plus"></i>`;
});

//alert function
function showAlert(message, type = "success") {
  const alertBox = document.getElementById("alert-box");
  alertBox.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message}
      </div>
    `;
  // Auto disappear after 3 seconds
  setTimeout(() => {
    alertBox.innerHTML = "";
  }, 3000);
}
// Handle button click

addButton.addEventListener("click", () => {
  if (addButton.classList.contains("is-check")) {
    const text = reminderInput.value.trim();
    // Only add if input has value
    if (text !== "") {
      // create list item
      const cont = document.createElement("div");
      cont.className =
        "d-flex  align-items-center reminder-item";
      cont.innerHTML = `
        <button class="circle-btn me-2">
        </button>
        <span>${text}</span>
      `;
      // add done handler
      cont.querySelector(".circle-btn").addEventListener("click", (e) => {
        if (e.target.classList.contains("circle-btn")) {
          let btn = e.target;
          let reminder = btn.closest(".reminder-item");

          // Step 1: change to checkmark
          btn.classList.add("checked");
          btn.innerHTML = "&#10003;"; // ✔ symbol

          // Step 2: wait 500ms then remove item
          setTimeout(() => {
            reminder.remove();
            showAlert("Reminder completed ✅");
          }, 800);
        }
      });

      reminderbox.appendChild(cont);
      reminderInput.value = "";
    }
    // Reset back to plus
    addButton.innerHTML = `<i class="fa-solid fa-plus"></i>`;
    addButton.classList.remove("is-check");
  } else {
    // If it's plus, just focus input (so it flips to check on focus)
    reminderInput.focus();
  }
  
});