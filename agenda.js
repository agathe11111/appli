// Récupération des pièces depuis le fichier JSON
const reponse = await fetch("agenda.json");
const agenda = await reponse.json();