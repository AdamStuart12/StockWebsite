async function registerUser() {
    const username = document.getElementById('id_username').value;
    const password = document.getElementById('id_password').value;
    const passwordConfirm = document.getElementById('id_password_confirm').value;

    if (username == "") {
        alert("Username cannot be empty");
        return;
    }
    if (password == "") {
        alert("Password cannot be empty");
        return;
    }
    if (passwordConfirm == "") {
        alert("Please confirm your password");
        return;
    }
    if (password !== passwordConfirm) {
        alert("Passwords do not match");
        return;
    }

    const response = await fetch(window.location.origin + "/registerUser", {
        method: "POST",
        headers: { "X-CSRFToken": csrftoken,
                   'Accept': 'application/json, text/plain, */*',
                   'Content-Type': 'application/json'
                },
        body: JSON.stringify({
            username: username,
            password: password,
        }),
    });

    const code = await response.json();
    console.log(code);

    if (code.status === "success") {
        window.location.href = window.location.origin + "/login?new_reg=true";
    } else if (code.status === "user_taken") {
        alert("Username is already taken");
    }
}