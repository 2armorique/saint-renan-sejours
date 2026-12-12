// Modifiez ce fichier pour changer le nom du site, le contact et les tarifs.
window.SITE = {
  accessKey: "cf1b40df-2950-4f51-941c-0774ec81df9b",                       // clé publique Web3Forms (vide = envoi non activé)
  formEndpoint: "",                    // adresse du service de formulaire (vide = envoi non activé)
  nom: "Saint-Renan Séjours",          // nom provisoire
  ville: "Saint-Renan, Finistère"
};
window.TARIF_NOTE = "Selon la période et le nombre de voyageurs. Frais de ménage : de 30 à 35 € selon le logement. Taxe de séjour : celle appliquée localement.";
window.LOGEMENTS = [
  { id:"rdc", airbnb:"https://www.airbnb.fr/rooms/1136624713241639598", nom:"Studio centre-ville", court:"Studio 25 m² pour 2 voyageurs", voyageurs:2, chambres:1, lits:"1 lit double", surface:25, nbPhotos:5,
    note:"4,69", avis:90, prix:"De 35 à 68 € par nuit",
    resume:"Studio lumineux au rez-de-chaussée, à 150 m du centre de Saint-Renan. Accès autonome à toute heure.",
    description:["Studio de 25 m² rénové et décoré avec goût. Une pièce principale avec coin nuit et placard, une cuisine ouverte équipée et une salle d'eau avec douche, WC et sèche-serviettes.","Trois grandes fenêtres avec stores électriques. Lit double préparé avant votre arrivée, draps et serviettes fournis."],
    equipements:["Wi-Fi gratuit","Smart TV","Plaque à induction","Micro-ondes et réfrigérateur","Machine à café à capsules","Linge de lit et serviettes","Accès autonome par code","Non-fumeur"] },
  { id:"e1g", airbnb:"https://www.airbnb.fr/rooms/1136631502388037693", nom:"Appartement 1er étage gauche", court:"Appartement pour 2 voyageurs", voyageurs:2, chambres:1, lits:"1 lit double", surface:30, nbPhotos:7,
    note:"4,77", avis:131, prix:"De 35 à 68 € par nuit",
    resume:"Appartement avec chambre indépendante, à quelques pas du centre médiéval. Parking gratuit devant l'immeuble.",
    description:["Appartement charmant au 1er étage sans ascenseur d'une petite copropriété paisible, récemment remis à neuf, décoré dans des tons apaisants.","Cuisine ouverte équipée, table à manger, coin salon avec canapé, chambre lumineuse avec volets électriques et literie de qualité, salle de bain avec douche."],
    equipements:["Wi-Fi gratuit","Parking gratuit devant l'immeuble","Cuisine ouverte équipée","Four, micro-ondes, réfrigérateur","Machine à café à capsules","Linge de lit et serviettes","Accès autonome par code","Non-fumeur"] },
  { id:"e1d", airbnb:"https://www.airbnb.fr/rooms/1365735405933923828", nom:"2 pièces 55 m², 1er étage droite", court:"2 pièces pour 4 voyageurs", voyageurs:4, chambres:1, lits:"1 lit double + canapé convertible", surface:55, nbPhotos:8,
    note:"4,93", avis:45, prix:"De 35 à 68 € par nuit",
    resume:"Appartement refait à neuf avec chambre séparée et salon à canapé convertible. Coup de cœur voyageurs sur Airbnb.",
    description:["2 pièces de 55 m² entièrement refait à neuf, au 1er étage sans ascenseur d'une petite copropriété calme. Idéal pour 4 personnes dans 2 couchages séparés.","Salon avec canapé convertible ferme 140 x 200 (3e personne ou couple, supplément de 10 € par nuit, non préparé avant l'arrivée), chambre avec lit double, salle de bain avec baignoire, petite machine à laver et WC séparés."],
    equipements:["Wi-Fi gratuit","Télé connectée","Parking gratuit devant l'immeuble","Cuisine ouverte équipée","Machine à laver","Baignoire et sèche-serviettes","Linge de lit et serviettes","Accès autonome par code","Non-fumeur"] },
  { id:"e2", airbnb:"https://www.airbnb.fr/rooms/1833854515537132592", nom:"3 pièces 60 m², 2e étage", court:"3 pièces pour 4 voyageurs", voyageurs:4, chambres:2, lits:"2 lits doubles + canapé-lit", surface:60, nbPhotos:7,
    note:null, avis:0, prix:"De 35 à 68 € par nuit",
    resume:"Grand appartement de deux chambres au centre-ville, avec stationnement gratuit devant l'immeuble.",
    description:["Appartement de 60 m² rénové, au 2e étage sans ascenseur d'une petite résidence du centre-ville. Deux chambres avec lit double, salon-salle à manger, cuisine ouverte, WC séparés et salle d'eau.","Lit préparé avant votre arrivée, linge de lit et de toilette fournis."],
    equipements:["Wi-Fi gratuit","Télévision","Parking gratuit devant l'immeuble","Cuisine ouverte équipée","Machine à café à capsules","Sèche-cheveux","Linge de lit et serviettes","Accès autonome par code","Non-fumeur"] }
];
window.INFOS = ["Arrivée autonome à toute heure, y compris la nuit, grâce à un code sécurisé envoyé par Airbnb avant le séjour. Arrivée à partir de 15 h, départ avant 10 h.", "Logements non-fumeurs, cigarettes électroniques comprises. Les enterrements de vie de célibataire et les autres fêtes ne sont pas autorisés.", "Situation : à 150 m du centre-ville de Saint-Renan, à proximité immédiate des commerces et à quelques pas de la ville médiévale. Parking gratuit devant l'immeuble.", "Marché du samedi : le deuxième plus grand du Finistère, avec ses produits locaux.", "À moins de 30 minutes : les sites touristiques du Pays d'Iroise, les îles d'Ouessant et de Molène au départ du port du Conquet, et les paysages des trois Abers.", "Sports et loisirs à proximité : cyclisme et jogging dans la campagne, kitesurf, planche à voile, paddle et surf.", "Lac de Saint-Renan : station de téléski nautique. Golf : parcours des environs, notamment celui des Abers."];
