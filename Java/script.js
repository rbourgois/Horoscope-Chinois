function calculerSigne() {
    // On récupère la date du formulaire
    var saisie = document.getElementById("birthdate").value;

    if (!saisie) {
        alert("N'oublie pas de choisir une date !");
        return;
    }

    //  On sépare le jour, le mois et l'année
    var dateNais = new Date(saisie);
    var jour = dateNais.getDate();
    var mois = dateNais.getMonth() + 1; 
    var annee = dateNais.getFullYear();

    // table des dates précises (MMDD)
    var cnyDates = "013102190208012902160204012502130202012202100130021802060126021402030123021102010220020801280216020501240213020201230210013002170206012602140204012402110131021902080127021502050125021302020122021001290217020601270214020301240212013102180208012802150205012502130202012102090130021702060127021502030123021101310218020701280216020501250213020202200209012902170206012702150204012302100131021902070128021602050124021202010122020901290218020701260214020301230210013102190208012802160205012502120201012202100129021702060126021302030123021101310219020801280215020401240212020101220210013002170206012602140202012302110201";

    //  On cherche la date du Nouvel An pour l'année choisie
    if (annee >= 1900 && annee <= 2052) {
        var place = (annee - 1900) * 4;
        var moisNY = parseInt(cnyDates.substr(place, 2));
        var jourNY = parseInt(cnyDates.substr(place + 2, 2));

        //  SI tu es né AVANT le Nouvel An de ton année...
        // ...alors tu es du signe de l'année précédente !
        if (mois < moisNY || (mois == moisNY && jour < jourNY)) {
            annee = annee - 1;
        }
    }

    //  On définit les listes (Signes et Éléments)
    var listSignes = ["Rat 🐀", "Bœuf 🐂", "Tigre 🐅", "Lapin 🐇", "Dragon 🐉", "Serpent 🐍", "Cheval 🐎", "Chèvre 🐐", "Singe 🐒", "Coq 🐓", "Chien 🐕", "Cochon 🐖"];
    var listElements = ["Métal ⚪", "Métal ⚪", "Eau 💧", "Eau 💧", "Bois 🌿", "Bois 🌿", "Feu 🔥", "Feu 🔥", "Terre 🌍", "Terre 🌍"];

    //  Calculs finaux avec le modulo (%)
    var monSigne = listSignes[(annee - 1900) % 12];
    var monElement = listElements[annee % 10];

    //  On affiche le tout dans la boîte blanche
    var divResultat = document.getElementById("resultat");
    divResultat.style.display = "block";
    divResultat.innerHTML = "Tu es : <b>" + monSigne + "</b><br>Élément : <b>" + monElement + "</b>";
}

// Pour que ça marche quand on appuie sur la touche Entrée
document.addEventListener("keypress", function(e) {
    if (e.key === "Enter") calculerSigne();
});