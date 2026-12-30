/**
 *
 * 1. Date input - date
 * 2. Buttons with class slot - time
 * 3. Date Span
 * 4. Time Span
 * 5. Confirm booking button
 * 6. Form element
 */

const dateInput = document.getElementById('date');
const nameInput = document.getElementById('name');
const contactInput = document.getElementById('contact');
const timeButtons = document.querySelectorAll('.slot');

const dateSpan = document.getElementById('selected-date');
const timeSpan = document.getElementById('selected-time');
const nameSpan = document.getElementById('selected-name');
const contactSpan = document.getElementById('selected-contact');

const confirmButton = document.getElementById('confirm');
const formElement = document.getElementById('booking-form');

const confirmation = document.getElementById('confirmation-msg');
const error = document.getElementById('error-msg');

const data = {
  date: null,
  time: null,
  name: null,
  contact: null,
};

dateInput.addEventListener('change', function () {
  const selectedDate = new Date(dateInput.value).toLocaleDateString('tr-TR');

  if (!selectedDate || selectedDate === 'Invalid Date') {
    dateSpan.textContent = '-';
    data.date = null;
  } else {
    dateSpan.textContent = selectedDate;
    data.date = selectedDate;
  }

  allowSubmit();
});

timeButtons.forEach((button) => {
  button.addEventListener('click', function () {
    if (button.textContent) {
      timeSpan.textContent = button.textContent;
      data.time = button.textContent;
    } else {
      timeSpan.textContent = '-';
      data.time = null;
    }

    allowSubmit();
  });
});

nameInput.addEventListener('input', function () {
  const value = nameInput.value.trim();

  if (!value) {
    nameSpan.textContent = '-';
    data.name = null;
  } else {
    nameSpan.textContent = value;
    data.name = value;
  }

  allowSubmit();
});

contactInput.addEventListener('input', function () {
  const value = contactInput.value.trim();

  if (!value) {
    contactSpan.textContent = '-';
    data.contact = null;
  } else {
    contactSpan.textContent = value;
    data.contact = value;
  }

  allowSubmit();
});

function isFormComplete() {
  return Boolean(data.date && data.time && data.name && data.contact);
}

function allowSubmit() {
  if (isFormComplete()) {
    confirmButton.removeAttribute('disabled');
  } else {
    confirmButton.setAttribute('disabled', true);
  }
}

formElement.addEventListener('submit', function (event) {
  event.preventDefault();
  console.log(event);

  if (isFormComplete()) {
    formElement.classList.add('hidden');
    error.classList.add('hidden');
    confirmation.classList.remove('hidden');
  } else {
    error.classList.remove('hidden');
    confirmation.classList.add('hidden');
  }
});

allowSubmit();
