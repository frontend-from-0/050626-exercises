// Update user page: ./pages/update.html?userId=1
// 1. Read userId from the URL (URLSearchParams).
// 2. GET https://dummyjson.com/users/{userId} and pre-fill the form.
// 3. On submit: send a PUT (or PATCH) request with the new data and show the result in #statusMessage.

const searchParams = new URLSearchParams(window.location.search);
const userId = searchParams.get('userId');

const updateUserForm = document.getElementById('updateUserForm');
const firstNameInput = document.getElementById('firstName');
const statusMessage = document.getElementById('statusMessage');

if (!userId) {
  console.log('Not sure what user to update!!!');
  statusMessage.textContent = 'Not sure what user to update!!!';
  statusMessage.classList.remove('hidden');
} else {
  fetch(`https://dummyjson.com/users/${userId}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch user, status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      firstNameInput.value = data.firstName;
    })
    .catch((error) => {
      console.error('Error fetching user:', error);
      statusMessage.textContent = error.message;
      statusMessage.classList.remove('hidden');
    });
}

updateUserForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!userId) {
    statusMessage.textContent = 'Not sure what user to update!!!';
    statusMessage.classList.remove('hidden');
    return;
  }

  const firstName = firstNameInput.value.trim();

  if (!firstName) {
    statusMessage.textContent = 'Please fill in the field.';
    statusMessage.classList.remove('hidden');
    return;
  }

  statusMessage.textContent = '';

  fetch(`https://dummyjson.com/users/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName }),
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed updating user, status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      statusMessage.textContent = `User successfully updated! First name: ${data.firstName}; id: ${data.id}`;
      statusMessage.classList.remove('hidden');
    })
    .catch((error) => {
      statusMessage.textContent = error.message;
      statusMessage.classList.remove('hidden');
      console.error(error);
    });
});
