const catalogue = [
  { id: 1, titre: "Bague argent", prix: 350, statut: "disponible" },
  { id: 2, titre: "Collier perles", prix: 1850, statut: "vendu" },
  { id: 3, titre: "Bracelet cuir", prix: 120, statut: "disponible" },
  { id: 4, titre: "Boucles d'oreilles or", prix: 2400, statut: "disponible" },
  { id: 5, titre: "Pendentif main de Fatma", prix: 180, statut: "réservé" },
  { id: 6, titre: "Montre dorée", prix: 950, statut: "vendu" }
];
function afficher(){
const liste = document.querySelector("#liste")
let total = document.querySelector("#total")

catalogue.forEach((produit)=>{
      let article = document.createElement("li")
      article.textContent = 
`${produit.titre}`+
`-${produit.prix} DH`
liste.append(article)
})
let prix = catalogue.map((number)=>{
        return number.prix
})
let tout = prix.reduce((acc, number)=>{
return acc + number
},0)
total.textContent = "Total: "+tout
}
afficher()
