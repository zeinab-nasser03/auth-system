function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.className = "";

    toast.classList.add(type);

    toast.classList.add("show");

    toast.innerText = message;

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

const API_URL = "http://localhost:5000/api";

// ELEMENTS

const container = document.querySelector(".container");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");


if (showRegister && showLogin && container) {

    showRegister.addEventListener("click", () => {
        container.classList.add("active");
    });

    showLogin.addEventListener("click", () => {
        container.classList.remove("active");
    });

}

// REGISTER

if(registerForm){
registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        showToast("Passwords do not match.","error");
        return;
    }

    try {

        const res = await fetch(API_URL + "/auth/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await res.json();

        if (res.ok) {

            showToast("Registration successful!");

            registerForm.reset();

            container.classList.remove("active");

        } else {

            showToast(data.message,"error");

        }

    } catch (err) {

        showToast("Cannot connect to server.","error");

    }

});
}

// LOGIN

if(loginForm){
loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {

        const res = await fetch(API_URL + "/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await res.json();

        if (res.ok) {

            localStorage.setItem("token", data.token);

            localStorage.setItem("user", JSON.stringify(data.user));

            localStorage.setItem("loginDate", new Date().toLocaleString());

            window.location.href = "dashboard.html";

        } else {

            alert(data.message);

        }

    } catch (err) {

        alert("Cannot connect to server.");

    }

});
}

// DASHBOARD

if (window.location.pathname.includes("dashboard.html")) {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        window.location.href = "index.html";
    } else {

        document.getElementById("welcome").textContent =
            user.name;

        document.getElementById("name").textContent =
            user.name;

        document.getElementById("email").textContent =
            user.email;

        document.getElementById("role").textContent =
            user.role;

        document.getElementById("loginDate").textContent =
            localStorage.getItem("loginDate");

        document.getElementById("logoutBtn")
            .addEventListener("click", () => {

                localStorage.clear();

                window.location.href = "index.html";

            });

    }

}

// SHOW / HIDE PASSWORD

const passwordIcons = document.querySelectorAll(".toggle-password");

passwordIcons.forEach(icon => {

    icon.addEventListener("click", () => {

        const input = document.getElementById(
            icon.dataset.target
        );

        const eye = icon.querySelector("i");

        if (input.type === "password") {

            input.type = "text";

            eye.classList.remove("fa-eye");

            eye.classList.add("fa-eye-slash");

        } else {

            input.type = "password";

            eye.classList.remove("fa-eye-slash");

            eye.classList.add("fa-eye");

        }

    });

});
