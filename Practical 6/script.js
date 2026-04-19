// Store users in localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// SIGNUP FUNCTION
function registerUser(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let msg = document.getElementById("message");

    if (password !== confirm) {
        msg.innerText = "❌ Passwords do not match!";
        msg.style.color = "red";
        return;
    }

    let users = getUsers();

    // Check if email already exists
    let exists = users.find(user => user.email === email);
    if (exists) {
        msg.innerText = "⚠️ Email already registered!";
        msg.style.color = "orange";
        return;
    }

    users.push({ username, email, password });
    saveUsers(users);

    msg.innerText = "✅ Registration successful!";
    msg.style.color = "green";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}

// LOGIN FUNCTION
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let msg = document.getElementById("message");

    let users = getUsers();

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        msg.innerText = "✅ Login successful!";
        msg.style.color = "green";

        setTimeout(() => {
            alert("Welcome " + user.username);
        }, 1000);
    } else {
        msg.innerText = "❌ Invalid email or password!";
        msg.style.color = "red";
    }
}