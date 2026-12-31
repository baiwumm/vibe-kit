(() => {
  const windows = [
    {
      time: "06:40",
      name: "First bell",
      state: "available",
      stateLabel: "Available",
      depth: "2.4 m",
      duration: "18 min",
      note: "Quiet water before the market boats leave."
    },
    {
      time: "08:10",
      name: "Morning run",
      state: "limited",
      stateLabel: "Limited",
      depth: "2.1 m",
      duration: "22 min",
      note: "One vehicle space remains on this crossing."
    },
    {
      time: "09:40",
      name: "Market bell",
      state: "unavailable",
      stateLabel: "Closed",
      depth: "1.6 m",
      duration: "Suspended",
      note: "The channel is too shallow. Choose 08:10 or a later open window."
    },
    {
      time: "12:20",
      name: "Midday link",
      state: "available",
      stateLabel: "Available",
      depth: "2.8 m",
      duration: "18 min",
      note: "Direct to the north quay."
    },
    {
      time: "15:50",
      name: "School crossing",
      state: "limited",
      stateLabel: "Limited",
      depth: "2.2 m",
      duration: "24 min",
      note: "Priority boarding for the island school."
    },
    {
      time: "18:30",
      name: "Last light",
      state: "available",
      stateLabel: "Available",
      depth: "2.6 m",
      duration: "20 min",
      note: "The final crossing before the harbour closes."
    }
  ];

  const form = document.querySelector("#ferryForm");
  if (!form) return;

  const range = document.querySelector("#departureWindow");
  const selector = document.querySelector("#windowSelector");
  const ticketBadge = document.querySelector("#ticketBadge");
  const selectedTime = document.querySelector("#selectedTime");
  const selectedName = document.querySelector("#selectedName");
  const selectedDepth = document.querySelector("#selectedDepth");
  const selectedDuration = document.querySelector("#selectedDuration");
  const selectedAvailability = document.querySelector("#selectedAvailability");
  const selectedNote = document.querySelector("#selectedNote");
  const status = document.querySelector("#windowStatus");
  const error = document.querySelector("#windowError");
  const confirmButton = document.querySelector("#confirmButton");
  const resetButton = document.querySelector("#resetButton");
  const receipt = document.querySelector("#receipt");
  const receiptTitle = document.querySelector("#receiptTitle");
  const receiptWindow = document.querySelector("#receiptWindow");
  const receiptReference = document.querySelector("#receiptReference");
  const receiptDepth = document.querySelector("#receiptDepth");
  const optionButtons = Array.from(document.querySelectorAll(".window-option"));
  const markers = Array.from(document.querySelectorAll("[data-marker]"));

  let selectedIndex = Number(range.value);
  let confirmed = false;

  function setPressedState(button, pressed) {
    button.setAttribute("aria-pressed", String(pressed));
  }

  function clearConfirmation({ focusRange = false, announce = true } = {}) {
    confirmed = false;
    form.classList.remove("is-confirmed");
    receipt.hidden = true;
    resetButton.hidden = true;
    confirmButton.disabled = false;
    confirmButton.textContent = "Hold this crossing";

    if (announce) {
      status.textContent = "Choose a departure window.";
    }

    if (focusRange) {
      range.focus();
    }
  }

  function updateSelection(index, { announce = true } = {}) {
    const item = windows[index];
    if (!item) return;

    selectedIndex = index;

    if (confirmed) {
      clearConfirmation({ announce: false });
    }

    range.value = String(index);
    range.setAttribute(
      "aria-valuetext",
      `${item.time}, ${item.name}, ${item.stateLabel.toLowerCase()}, ${item.depth}`
    );

    selector.style.setProperty("--token-pos", `${((index + 0.5) / windows.length) * 100}cqw`);
    selector.dataset.state = item.state;
    form.dataset.state = item.state;
    ticketBadge.dataset.state = item.state;
    ticketBadge.textContent = item.stateLabel;

    selectedTime.textContent = item.time;
    selectedName.textContent = item.name;
    selectedDepth.textContent = item.depth;
    selectedDuration.textContent = item.duration;
    selectedAvailability.textContent = item.stateLabel;
    selectedNote.textContent = item.note;

    optionButtons.forEach((button, buttonIndex) => {
      setPressedState(button, buttonIndex === index);
    });

    markers.forEach((marker, markerIndex) => {
      marker.dataset.state = windows[markerIndex].state;
    });

    error.hidden = true;
    error.textContent = "";

    if (announce) {
      status.textContent = `${item.time} selected. ${item.stateLabel}. ${item.depth} of water.`;
    }
  }

  range.addEventListener("input", () => {
    updateSelection(Number(range.value));
  });

  range.addEventListener("focus", () => {
    if (range.matches(":focus-visible")) {
      selector.classList.add("is-range-focused");
    }
  });

  range.addEventListener("blur", () => {
    selector.classList.remove("is-range-focused");
  });

  optionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateSelection(Number(button.dataset.index));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const item = windows[selectedIndex];

    if (item.state === "unavailable") {
      error.textContent = `The ${item.time} crossing is closed because the channel is too shallow. Choose 08:10 or one of the later open windows.`;
      error.hidden = false;
      status.textContent = `${item.time} is unavailable. Choose another departure window.`;
      error.focus();
      return;
    }

    confirmed = true;
    error.hidden = true;
    error.textContent = "";
    form.classList.add("is-confirmed");
    confirmButton.disabled = true;
    confirmButton.textContent = "Crossing held";
    resetButton.hidden = false;

    const reference = `LW-${item.time.replace(":", "")}-${String(selectedIndex + 1).padStart(2, "0")}`;
    receiptWindow.textContent = `${item.time} · ${item.name}`;
    receiptReference.textContent = reference;
    receiptDepth.textContent = item.depth;
    receipt.hidden = false;
    status.textContent = `Crossing held locally for ${item.time}. Reference ${reference}.`;
    receiptTitle.focus();
  });

  resetButton.addEventListener("click", () => {
    clearConfirmation({ focusRange: true });
  });

  updateSelection(selectedIndex, { announce: false });
})();
