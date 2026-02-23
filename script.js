const container = document.getElementById("userContainer");
const statusText = document.getElementById("status");
const reloadBtn = document.getElementById("reloadBtn");

// List of APIs
const apis = [
    {
        url: "https://jsonplaceholder.typicode.com/users",
        type: "users"
    },
    {
        url: "https://jsonplaceholder.typicode.com/posts",
        type: "posts"
    },
    {
        url: "https://jsonplaceholder.typicode.com/todos",
        type: "todos"
    }
];

// Function to get random API
function getRandomAPI() {
    return apis[Math.floor(Math.random() * apis.length)];
}

async function fetchData() {
    
    container.innerHTML = "";
    statusText.textContent = "Loading...";

    const api = getRandomAPI();

    try {
        const response = await fetch(api.url);

        if (!response.ok) {
            throw new Error("API failed");
        }

        const data = await response.json();

        statusText.textContent = `Loaded: ${api.type.toUpperCase()} API`;

        // Display Users
        if (api.type === "users") {
            data.forEach(user => {
                const div = document.createElement("div");
                div.classList.add("userCard");

                div.innerHTML = `
                    <h3>${user.name}</h3>
                    <p>Email: ${user.email}</p>
                    <p>City: ${user.address.city}</p>
                `;

                container.appendChild(div);
            });
        }

        // Display Posts
        else if (api.type === "posts") {
            data.slice(0, 10).forEach(post => {
                const div = document.createElement("div");
                div.classList.add("userCard");

                div.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                `;

                container.appendChild(div);
            });
        }

        // Display Todos
        else if (api.type === "todos") {
            data.slice(0, 10).forEach(todo => {
                const div = document.createElement("div");
                div.classList.add("userCard");

                div.innerHTML = `
                    <h3>${todo.title}</h3>
                    <p>Status: ${todo.completed ? "Completed" : "Pending"}</p>
                `;

                container.appendChild(div);
            });
        }

    } catch (error) {
        statusText.textContent = "Error loading API data.";
        console.error(error);
    }
}

// Reload button
reloadBtn.addEventListener("click", fetchData);

// Initial load
fetchData();