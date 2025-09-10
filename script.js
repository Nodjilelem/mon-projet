document.getElementById("btnMessage").addEventListener("click", function() {
  alert("Merci de visiter notre boutique !");
});

document.getElementById("formContact").addEventListener("submit", function(e) {
  e.preventDefault();
  const bouton = document.getElementById("btnContact");
  bouton.style.background = "green";
  bouton.textContent = "Message envoyé ✅";
});
