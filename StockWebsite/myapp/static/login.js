async function loginUser() {
    const username = document.getElementById('id_username').value;
    const password = document.getElementById('id_password').value;


    if (username == "") {
        alert("Username cannot be empty");
        return;
    }
    if (password == "") {
        alert("Password cannot be empty");
        return;
    }

    const response = await fetch(window.location.origin + "/loginUser", {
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
        localStorage.setItem("logged_user", username);
        window.location.href = window.location.origin + "/portfolio";
    } else if (code.status === "user_not_exist") {
        alert("An account with this username does not exist");
    } else if (code.status === "wrong_password") {
        alert("Incorrect password");
    }
}