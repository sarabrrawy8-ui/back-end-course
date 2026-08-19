function toggleLogin(button) {
    if (button.innerText === "Login") {
        button.innerText = "Logout";
    } else {
        button.innerText = "Login";
    }
}

function showAlert() {
    alert("this button was clicked");
}

function removeButton(button) {
    button.remove();
}

let likesCount = 3; 
function increaseLike() {
    likesCount++;
    document.getElementById("like-counter").innerText = likesCount;
}
