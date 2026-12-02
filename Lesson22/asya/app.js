/* 
CRUD - set of basic operations or functions that are commonly used in the context of database management and web applications to manage and manipulate data.
C - create - POST method (has request body to transfer data)
R - read - GET method (cannot have request body to send data to the server)
U - update - PUT / PATCH method (have request body to transfer data)
D - delete - DELETE method
Status codes
HTTP status codes are three-digit numbers that the server sends in response to a client's request made to a web server. They provide information about the outcome of the request, whether it was successful, encountered an error, or requires further action. HTTP status codes are grouped into several ranges, each indicating a different category of response. 
100... - Informational Responses
200... - Successful Responses (200 OK, 201 Created, 204 No content)
300.. - redirection (301 Moved Permanently, Found (or 307 Temporary Redirect))
400... - Errors (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found)
500... - Server errors (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable)
*/

const fetchButton = document.getElementById('fetchUsersButton');
const usersContainer = document.getElementById('container');

fetchButton.addEventListener('click', fetchUsers);

function fetchUsers() {
  fetch('https://dummyjson.com/users')
    console.log(window);

const searchUrl = window.location.search;
const searchParams = new URLSearchParams(searchUrl);
const userId = searchParams.get('userId');

if (!userId) {
  console.log('Not sure what user to update!!!');
}

const updateUserForm = document.getElementById('updateUserForm');
const firstNameInput = document.getElementById('firstName');
const statusMessage = document.getElementById('statusMessage');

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
  });

updateUserForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const firstName = firstNameInput.value.trim();

  if (!firstName) {
    statusMessage.textContent = 'Please fill in the field.';
    statusMessage.classList.remove('hidden');
    return;
  }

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