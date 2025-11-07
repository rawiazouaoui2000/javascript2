let n1 = parseFloat(prompt("Entrez la note 1 :"));
let n2 = parseFloat(prompt("Entrez la note 2 :"));
let n3 = parseFloat(prompt("Entrez la note 3 :"));
let n4 = parseFloat(prompt("Entrez la note 4 :"));
let n5 = parseFloat(prompt("Entrez la note 5 :"));
let n6 = parseFloat(prompt("Entrez la note 6 :"));

let moyenne = (n1 + n2 + n3 + n4 + n5 + n6) / 6;

let resultat = "";
let mention = "";

if (moyenne < 10) {
  resultat = "Échoué ";
} else {
  resultat = "Réussi ";

  switch (true) {
    case moyenne >= 10 && moyenne < 12:
      mention = "Passable ";
      break;
    case moyenne >= 12 && moyenne < 14:
      mention = "Assez bien ";
      break;
    case moyenne >= 14 && moyenne < 16:
      mention = "Bien ";
      break;
    case moyenne >= 16:
      mention = "Très bien ";
      break;
    default:
      mention = "";
  }
}

if (resultat === "Échoué ") {
  alert(
    "Votre moyenne est : " + moyenne.toFixed(2) + "\nRésultat : " + resultat
  );
} else {
  alert(
    "Votre moyenne est : " +
      moyenne.toFixed(2) +
      "\nRésultat : " +
      resultat +
      "\nMention : " +
      mention
  );
}
