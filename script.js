const TAUX = 2300;
const NUMERO = "243837119942";
let panier = [];
let couleurChoisie = [];
let commandes = JSON.parse(localStorage.getItem("commandesAdolphe")) || [];

const imagesParMarque = {
  samsung: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=300&h=300&auto=format&fit=crop",
  iphone: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=300&h=300&auto=format&fit=crop",
  tecno: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=300&h=300&auto=format&fit=crop",
  infinix: "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=300&h=300&auto=format&fit=crop",
  redmi: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&h=300&auto=format&fit=crop",
  google: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=300&h=300&auto=format&fit=crop",
  nokia: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=300&h=300&auto=format&fit=crop",
  hp: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=300&h=300&auto=format&fit=crop",
  lenovo: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=300&h=300&auto=format&fit=crop",
  macbook: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&h=300&auto=format&fit=crop",
  jbl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=300&h=300&auto=format&fit=crop",
  airpods: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300&h=300&auto=format&fit=crop",
  powerbank: "https://images.unsplash.com/photo-1609096721847-6c5a3d5c7b5e?q=80&w=300&h=300&auto=format&fit=crop",
  tplink: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=300&h=300&auto=format&fit=crop",
  switch: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=300&h=300&auto=format&fit=crop",
  cable: "https://images.unsplash.com/photo-1554344661-2f1fe6f1b7e3?q=80&w=300&h=300&auto=format&fit=crop",
  modem: "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=300&h=300&auto=format&fit=crop",
  connecteur: "https://images.unsplash.com/photo-1625842268584-8f3296236761?q=80&w=300&h=300&auto=format&fit=crop",
  default: "https://via.placeholder.com/300x300/eeeeee/0d47a1?text=Produit"
};

function getImageProduit(nom) {
  const n = nom.toLowerCase();
  if(n.includes("samsung")) return imagesParMarque.samsung;
  if(n.includes("iphone") || n.includes("apple")) return imagesParMarque.iphone;
  if(n.includes("tecno")) return imagesParMarque.tecno;
  if(n.includes("infinix")) return imagesParMarque.infinix;
  if(n.includes("redmi") || n.includes("xiaomi")) return imagesParMarque.redmi;
  if(n.includes("google") || n.includes("pixel")) return imagesParMarque.google;
  if(n.includes("airpods")) return imagesParMarque.airpods;
  if(n.includes("jbl")) return imagesParMarque.jbl;
  if(n.includes("power bank")) return imagesParMarque.powerbank;
  if(n.includes("hp")) return imagesParMarque.hp;
  if(n.includes("lenovo")) return imagesParMarque.lenovo;
  if(n.includes("macbook")) return imagesParMarque.macbook;
  if(n.includes("switch")) return imagesParMarque.switch;
  if(n.includes("câble") || n.includes("rj45")) return imagesParMarque.cable;
  if(n.includes("modem")) return imagesParMarque.modem;
  if(n.includes("connecteur")) return imagesParMarque.connecteur;
  if(n.includes("routeur") || n.includes("tp-link")) return imagesParMarque.tplink;
  return imagesParMarque.default;
}

const smartphones = [
{nom:"Samsung Galaxy A05 64GB", prix:150}, {nom:"Samsung Galaxy A15 128GB", prix:220}, {nom:"iPhone 13 128GB", prix:700},
{nom:"iPhone 15 Pro 256GB", prix:1400}, {nom:"Tecno Spark 20 256GB", prix:180}, {nom:"Infinix Note 40 256GB", prix:230},
{nom:"Redmi Note 13 Pro 256GB", prix:320}, {nom:"Google Pixel 7 128GB", prix:600}
];

const ordinateurs = [
{nom:"HP i5 8GB 512GB SSD", prix:650}, {nom:"Lenovo i5 16GB 512GB", prix:700}, {nom:"MacBook Air M1 256GB", prix:1000},
{nom:"Dell i5 8GB 512GB", prix:680}, {nom:"Asus i7 16GB 1TB", prix:1050}
];
for(let i=1; i<=10; i++) ordinateurs.push({nom:`PC Bureau i5 ${i}`, prix:350+i*10});

const accessoires = [
  {nom:"AirPods 2", prix:120}, {nom:"AirPods Pro", prix:220}, {nom:"Casque JBL Tune 510", prix:60},
  {nom:"Power Bank 20000mAh", prix:40}, {nom:"Power Bank 10000mAh", prix:25},
  {nom:"Câble USB-C 2m", prix:8}, {nom:"Clé USB 64GB", prix:12},
  {nom:"Souris Logitech M185 Sans Fil", prix:20}, {nom:"Souris Razer DeathAdder", prix:50},
  {nom:"Clavier Mécanique Redragon K552 RGB", prix:65}, {nom:"Clavier Logitech K120", prix:25},
  {nom:"Webcam HD 1080p", prix:45}, {nom:"Montre Connectée Samsung", prix:250}
];

const reseau = [
{nom:"TP-Link Routeur 300Mbps TL-WR840N", prix:35}, {nom:"TP-Link Routeur 1200Mbps Archer C6", prix:65},
{nom:"Routeur 4G Huawei B315", prix:90}, {nom:"Modem USB 4G Huawei E3372", prix:45},
{nom:"Switch 8 Ports Gigabit", prix:40}, {nom:"Switch 24 Ports Géré", prix:150},
{nom:"Câble RJ45 5m Cat6", prix:8}, {nom:"Câble RJ45 20m Cat6", prix:18},
{nom:"Connecteur RJ45 x10", prix:3}, {nom:"Pince à Sertir RJ45", prix:20},
{nom:"Répéteur Wifi TP-Link", prix:30}
];

const maison = [
{nom:"TV Samsung 43 Pouces Smart", prix:450}, {nom:"TV LG 55 Pouces 4K", prix:750}, {nom:"Frigo 350L Double Porte", prix:650},
{nom:"Micro-ondes LG", prix:120}, {nom:"Climatiseur 1CV", prix:400}
];
for(let i=1; i<=10; i++) maison.push({nom:`Ventilateur ${i}`, prix:50+i*2});

const produits = [];
function chargerCategorie(liste, cat) {
  liste.forEach((p, i)=>{
    produits.push({
      id: produits.length + 1,
      nom: p.nom,
      cat: cat,
      promo: i < 5,
      img: getImageProduit(p.nom),
      variantes: [{
        id: produits.length + 1000,
        nom: p.nom,
        prix: p.prix,
        couleurs:["Noir","Blanc","Bleu"]
      }]
    })
  })
}

chargerCategorie(smartphones, "Smartphone");
chargerCategorie(ordinateurs, "Ordinateur");
chargerCategorie(accessoires, "Accessoire");
chargerCategorie(reseau, "Réseau");
chargerCategorie(maison, "Maison");

function formatFC(p) { return (p * TAUX).toLocaleString(); }

function filtrer(cat, e) {
  document.getElementById("page-produits").style.display = "grid";
  document.getElementById("page-static").style.display = "none";
  document.querySelectorAll('.btn-filtre').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  let res = cat === 'Promotion'? produits.filter(p => p.promo) : produits.filter(p => p.cat === cat);
  afficherProduits(res);
}

function afficherProduits(liste) {
  let html = "";
  liste.forEach(p=>{
    let v = p.variantes[0];
    html += `
    <div class="carte">
      <img src="${p.img}" loading="lazy" onerror="this.src='${imagesParMarque.default}'" onclick="zoomImage('${p.img}')" alt="${p.nom}">
      <h3 onclick="voirVariantes(${p.id})">${p.nom}</h3>
      <p class="prix">${formatFC(v.prix)} FC</p>
      <button class="btn-ajout-carte" onclick="ajouterRapide(${v.id},'${v.nom}',${v.prix})">
        <i class="fa-solid fa-cart-plus"></i> Ajouter
      </button>
    </div>`;
  });
  document.getElementById("page-produits").innerHTML = html || "<p style='text-align:center; grid-column:1/-1;'>Aucun produit</p>";
}

function voirVariantes(id){
  let p = produits.find(x=>x.id===id);
  document.getElementById("titreProduit").innerText = p.nom;
  let html = "";
  p.variantes.forEach(v=>{
    let itemPanier = panier.find(x=>x.id===v.id);
    let qte = itemPanier?itemPanier.qte:0;
    let coul = itemPanier?itemPanier.coul:"Par défaut";
    html += `
    <div class="variante">
      <div>
        <b>${v.nom}</b><br>${formatFC(v.prix)} FC<br>
        <small><b>Couleurs:</b></small><br>
        ${v.couleurs.map(c=>`<span class="couleur ${coul===c?'active':''}" style="background:${c.toLowerCase()}" onclick="choisirCouleur(${v.id}, '${c}', this)"></span>`).join('')}
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <button onclick="ajouter(${v.id},'${v.nom}',${v.prix})">+</button>
        <span id="qte-${v.id}">${qte}</span>
        <button onclick="retirer(${v.id})">-</button>
      </div>
    </div>`;
  });
  document.getElementById("variantesProduit").innerHTML = html;
  document.getElementById("popupProduit").style.display="block";
}

function choisirCouleur(id,couleur,element){
  couleurChoisie[id]=couleur;
  element.parentElement.querySelectorAll('.couleur').forEach(c=>c.classList.remove('active'));
  element.classList.add('active');
}

function ajouter(id,nom,prix){
  let coul=couleurChoisie[id]||"Par défaut";
  let key=id+"-"+coul;
  let exist=panier.find(x=>x.key===key);
  if(exist) exist.qte++; else panier.push({key,id,nom,prix,coul,qte:1});
  mettreAJourQte(id);
  document.getElementById("nombrePanier").innerText=panier.reduce((a,b)=>a+b.qte,0);
}

function retirer(id){
  let coul=couleurChoisie[id]||"Par défaut";
  let key=id+"-"+coul;
  let exist=panier.find(x=>x.key===key);
  if(exist){ exist.qte--; if(exist.qte<=0){ panier=panier.filter(x=>x.key!==key); } }
  mettreAJourQte(id);
  document.getElementById("nombrePanier").innerText=panier.reduce((a,b)=>a+b.qte,0);
}

function mettreAJourQte(id){
  let coul=couleurChoisie[id]||"Par défaut";
  let key=id+"-"+coul;
  let exist=panier.find(x=>x.key===key);
  let qte=exist?exist.qte:0;
  let span=document.getElementById(`qte-${id}`);
  if(span) span.innerText=qte;
}

function ouvrirPanier(){
  let html=""; let total=0;
  panier.forEach(p=>{
    total += p.prix * p.qte * TAUX;
    html += `
    <div class="item-panier">
      <div>${p.nom}<br><small>${p.coul}</small></div>
      <div><button onclick="changer('${p.key}',-1)">-</button> ${p.qte} <button onclick="changer('${p.key}',1)">+</button></div>
    </div>`;
  });
  document.getElementById("listePanier").innerHTML=html||"Panier vide";
  document.getElementById("totalPanier").innerText=total.toLocaleString();
  document.getElementById("popupPanier").style.display="block";
}

function fermerPanier(){ document.getElementById("popupPanier").style.display="none"; }
function fermerProduit(){ document.getElementById("popupProduit").style.display="none"; }
function zoomImage(src){ document.getElementById("imgZoom").src=src; document.getElementById("popupImage").style.display="block"; }
function fermerImage(){ document.getElementById("popupImage").style.display="none"; }

function changer(key,d){
  let p=panier.find(x=>x.key===key);
  p.qte+=d;
  if(p.qte<=0) panier=panier.filter(x=>x.key!==key);
  ouvrirPanier();
}

function rechercher(){
  let val=document.getElementById("search").value.toLowerCase();
  document.getElementById("page-produits").style.display="grid";
  document.getElementById("page-static").style.display="none";
  let res=produits.filter(p=>p.nom.toLowerCase().includes(val)||p.cat.toLowerCase().includes(val));
  afficherProduits(res);
}

function ajouterRapide(id,nom,prix){
  let coul="Par défaut"; let key=id+"-"+coul;
  let exist=panier.find(x=>x.key===key);
  if(exist) exist.qte++; else panier.push({key,id,nom,prix,coul,qte:1});
  document.getElementById("nombrePanier").innerText=panier.reduce((a,b)=>a+b.qte,0);
  alert(nom+" ajouté au panier");
}

function afficherPage(page, e){
  document.getElementById("page-produits").style.display = "none";
  document.getElementById("page-static").style.display = "block";
  document.querySelectorAll('.btn-filtre').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');

  let html = "";
  if(page === 'apropos'){
    html = `<h2 class="page-titre">À propos de Adolphe Électro-Shop</h2>
    <p class="page-texte">Bienvenue chez Adolphe Électro-Shop, votre partenaire de confiance en RDC.<br><br>
    ✅ Garantie sur tous nos produits<br>✅ Livraison rapide<br>✅ Paiement: M-Pesa, Airtel Money, Orange Money OU à domicile.</p>`;
  }
  if(page === 'contact'){
    html = `<h2 class="page-titre">Contactez-nous</h2>
    <div class="contact-item"><i class="fa-brands fa-whatsapp"></i> <b>WhatsApp:</b> +243 837 119 942</div>
    <div class="contact-item"><i class="fa-solid fa-location-dot"></i> <b>Adresse:</b> Av. Lumumba, Kamina <br><b>email: adolphekasongo92@gmail.com</b></div>`;
  }
  if(page === 'historique'){
    if(commandes.length === 0) html = "<p>Aucune commande passée.</p>";
    else commandes.slice().reverse().forEach(c=>{
      html += `<div class="commande-histo"><b>Date:</b> ${c.date}<br><b>Total:</b> ${c.total} FC<br><b>Statut:</b> En attente</div>`;
    })
  }
  document.getElementById("page-static").innerHTML = html;
}

function envoyerCommande(e){
  e.preventDefault();
  if(panier.length===0) return alert("Votre panier est vide");
  const nom=document.getElementById("nomClient").value;
  let telClient=document.getElementById("telClient").value;
  const adresse=document.getElementById("adresseClient").value;
  const paiement=document.getElementById("paiement").value;
  const total=document.getElementById("totalPanier").innerText;

  commandes.push({date: new Date().toLocaleString(), total: total});
  localStorage.setItem("commandesAdolphe", JSON.stringify(commandes));

  telClient=telClient.replace(/[^0-9]/g,'');
  if(telClient.startsWith('0')) telClient='243'+telClient.substring(1);
  if(!telClient.startsWith('243')) telClient='243'+telClient;

  let msg=`*BONJOUR ADOLPHEELECTRO-SHOP*\n Nouvelle commande:\n\n*Nom:* ${nom}\n*Tel:* ${telClient}\n*Adresse:* ${adresse}\n*Paiement:* ${paiement}\n\n*Produits:*\n`;
  panier.forEach(p=>{ msg += `- ${p.nom} | Couleur: ${p.coul} | Qté: ${p.qte} | ${formatFC(p.prix*p.qte)} FC\n`; });
  msg += `\n* TOTAL: ${total} FC*`;
  window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`,'_blank');

  panier=[]; document.getElementById("nombrePanier").innerText=0; fermerPanier();
}

filtrer('Promotion', {target: document.querySelector('.btn-filtre.active')});