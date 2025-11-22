document.getElementById("whatsappForm").addEventListener("submit", function (e){
    e.preventDefault();
    let nom = document.getElementById("nom").value;
    let mail = document.getElementById("email").value;
    let telephone = document.getElementById("telephone").value;
    let message = document.getElementById("message").value;

    let text =
        "Nom : " + nom + "\n" +
        "Email : " + mail + "\n" +
        "Téléphone : " + telephone + "\n" +
        "Message : " + message;

    let tel = "221771258744";
    let lien = "https://wa.me/" + tel + "?text=" + encodeURIComponent(text);
    window.open(lien, "_blank");
});