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
    .then((res) => res.json())
    .then((data) => {
      usersContainer.innerHTML = '';

      for (const user of data.users) {
        const li = document.createElement('li');
        li.textContent = `${user.firstName} ${user.lastName} `;

        const updateLink = document.createElement('a');
        updateLink.href = `./pages/update.html?userId=${user.id}`;
        updateLink.textContent = 'Güncelle';

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = 'Sil';
        deleteButton.addEventListener('click', () => {
          deleteUser(user.id, li);
        });

        li.appendChild(updateLink);
        li.appendChild(deleteButton);
        usersContainer.appendChild(li);
      }
    })
    .catch((error) => {
      console.error('Error fetching users:', error);
    });
}

function deleteUser(id, liElement) {
  fetch(`https://dummyjson.com/users/${id}`, {
    method: 'DELETE',
  })
    .then((res) => res.json())
    .then((data) => {
      console.log('Deleted user:', data);
      if (liElement) {
        liElement.remove();
      }
    })
    .catch((error) => {
      console.error('Error deleting user:', error);
    });
}