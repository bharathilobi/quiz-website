



function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Please fill all fields");

    } else {

        alert("Login Successful");

        window.location.href = "home.html";
    }
} 


function signup() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (email === "" || password === "" || confirmPassword === "") {

        alert("Please enter all fields");

    } else if (password !== confirmPassword) {

        alert("Mismatch Password and Confirm Password");

    } else {

        alert("Login Successful");

    }
}
// quiz page
function checkScore() {

    let score = 0;

    let answers = document.querySelectorAll('input[value="correct"]:checked');

    score = answers.length;

    document.getElementById("result").innerHTML =
        "Your Score: " + score + " / 5";
}
// about page
function showMore(){

    document.getElementById("about-text").innerHTML =
    "Welcome to Quiz Application. This project is developed using HTML, CSS, and JavaScript. Users can register, log in, answer quiz questions, and view their scores instantly. The application is responsive and user-friendly.";

}
// contact page

function sendMessage(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){

        alert("Please fill all fields");

    }else{

        alert("Message Sent Successfully");

        document.getElementById("contactForm").reset();
    }
}


































