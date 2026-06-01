const userList = document.getElementById("userList");
const addBtn = document.getElementById("addBtn");
const username = document.getElementById("username");

//get all users
async function loadUsers() {
    const response = await fetch("http://localhost:2500/users")
    
    const users = await response.json();

    userList.inneHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');

        li.innerHTML = `
${user.id} - ${user.name}

<button
onclick="editUser(${user.id})">
Edit
</button>

<button
onclick="deleteUser(${user.id})">
Delete
</button>
`;

        userList.appendChild(li);
    });
}


//create a user
addBtn.addEventListener(
    "click",
    async () => {
        if (username.value != "") {
            const name = username.value;

            await fetch("http://localhost:2500/users", {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify({
                name
            })
        });
        };
        
        username.value = "";
        
        loadUsers();
    }
);


async function deleteUser(id) {

    await fetch(`http://localhost:2500/users/${id}`, {
        method: "DELETE"
    });

    loadUsers();
}


async function editUser(id) {

    const name =
        prompt("New name:");

    if (!name) return;

    await fetch(`http://localhost:2500/users/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type":
                "application/json"
        },
        body: JSON.stringify({
            name
        })
    });

    loadUsers();
}