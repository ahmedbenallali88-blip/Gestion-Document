document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "Ahmed1509" && password === "12345") {
    document.querySelector(".login-box").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
  } else {
    alert("Nom d'utilisateur ou mot de passe incorrect.");
  }
});

function motDePasseOublie() {
  alert("Mot de passe oublié ? Veuillez contacter l'administrateur ou utiliser la récupération.");
}
