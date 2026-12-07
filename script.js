const form = document.getElementById("request-form");
const feedback = document.getElementById("feedback");
const modal = document.getElementById("confirm-modal");
const modalIntro = document.getElementById("modal-intro");
const modalSummary = document.getElementById("modal-summary");
const closeModalBtn = document.getElementById("close-modal");

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

function showError(message) {
  feedback.hidden = false;
  feedback.textContent = message;
}

function hideError() {
  feedback.hidden = true;
  feedback.textContent = "";
}

function openModal(data) {
  hideError();
  modalIntro.textContent = `Thank you, ${data.fullName}. Your reservation details are listed below:`;
  modalSummary.innerHTML = "";

  const items = [
    ["Room", data.room],
    ["Date", data.date],
    ["Time", `${formatTime(data.startTime)} – ${formatTime(data.endTime)}`],
    ["Purpose", data.purpose],
    ["Email", data.email],
  ];

  for (const [label, value] of items) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    modalSummary.append(dt, dd);
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  closeModalBtn.focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const room = document.getElementById("room").value.trim();
  const fullName = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const startTime = document.getElementById("start-time").value;
  const endTime = document.getElementById("end-time").value;
  const purposeInput = form.querySelector('input[name="purpose"]:checked');
  const purpose = purposeInput ? purposeInput.value : "";

  if (!room || !fullName || !email || !date || !startTime || !endTime || !purpose) {
    showError("Please complete all required fields before submitting.");
    return;
  }

  const startMins = toMinutes(startTime);
  const endMins = toMinutes(endTime);

  if (endMins <= startMins) {
    showError("End time must be later than the start time. Please adjust your time slot.");
    return;
  }

  if (endMins - startMins > 180) {
    showError("Study room bookings are limited to 3 hours maximum. Please choose a shorter time slot.");
    return;
  }

  openModal({ room, fullName, email, date, startTime, endTime, purpose });
});
