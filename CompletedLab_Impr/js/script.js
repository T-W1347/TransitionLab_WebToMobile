function handleLogin(event){
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("error-message");
    const spinner = document.getElementById("spinner");

    spinner.style.display = "block";

    setTimeout(()=> {
      spinner.style.display = "none";

      if (username === "Mobile Computing" && password === "cse410"){
      window.location.href = "home.html";
    } else {
      errorMessage.textContent = "Invalid username or password";
      errorMessage.style.display = "block";
    }
    }, 1500);
};

document.getElementById("loginForm").addEventListener("submit", handleLogin);