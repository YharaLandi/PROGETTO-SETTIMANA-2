/*
REGOLE
- Le risposte vanno scritte in JavaScript sotto questo blocco.
- Puoi testare aprendo index.html nel browser e guardando la console (DevTools).
- Workflow consigliato: prima costruisci la Versione Base in HTML/CSS,
  poi torna qui per la Versione Intermedia (generazione griglia da array di prodotti)
  e per la Versione Avanzata (filtri, ordinamento, carrello dinamico, localStorage).
- Cerca solo cose non viste a lezione. Tutto il necessario è già stato spiegato in settimana.
*/


/* VERSIONE INTERMEDIA — array prodotti
   Crea l'array "prodotti" con almeno 12 oggetti.
   Ogni oggetto: nome, categoria, prezzo, rating (1-5), immagine, disponibile.
*/

/*
  ANALISI:
  - Devo creare un array di oggetti, uno per prodotto
  - Ogni oggetto deve avere 6 proprietà: nome, categoria, prezzo, rating, immagine, disponibile
  - Il rating va da 1 a 5
  - L'immagine può essere un URL placeholder
  - disponibile è un booleano: true o false
  - Almeno 2 prodotti devono avere disponibile: false
*/

const prodotti = [
  {
    nome: "Cuffie wireless con cancellazione del rumore",
    categoria: "Elettronica",
    prezzo: 89.99,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Cuffie",
    disponibile: true
  },
  {
    nome: "Tablet 10 pollici 64GB",
    categoria: "Elettronica",
    prezzo: 199.00,
    rating: 5,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Talbet",
    disponibile: true
  },
  {
    nome: "Il romanzo dell'anno",
    categoria: "Libri",
    prezzo: 14.90,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Libro",
    disponibile: true
  },
  {
    nome: "Zaino da viaggio 30L impermeabile",
    categoria: "Abbigliamento",
    prezzo: 49.99,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Zaino",
    disponibile: true
  },
  {
    nome: "Lampada LED da scrivania orientabile",
    categoria: "Casa",
    prezzo: 29.50,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Lampada",
    disponibile: true
  },
  {
    nome: "Smartwatch fitness con GPS",
    categoria: "Elettronica",
    prezzo: 119.00,
    rating: 3,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Smartwatch",
    disponibile: false
  },
  {
    nome: "Mouse ergonomico wireless",
    categoria: "Elettronica",
    prezzo: 24.90,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Mouse",
    disponibile: true
  },
  {
    nome: "Caffettiera moka 6 tazze",
    categoria: "Casa",
    prezzo: 22.00,
    rating: 5,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Caffettiera",
    disponibile: true
  },
  {
    nome: "Romanzo storico bestseller",
    categoria: "Libri",
    prezzo: 18.50,
    rating: 5,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Romanzo",
    disponibile: true
  },
  {
    nome: "Giacca softshell da trekking",
    categoria: "Abbigliamento",
    prezzo: 79.90,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Giacca",
    disponibile: false
  },
  {
    nome: "Set di coltelli da cucina 6 pezzi",
    categoria: "Casa",
    prezzo: 45.00,
    rating: 4,
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Coltelli",
    disponibile: true
  },
  { nome: "Auricolari Bluetooth TWS", 
    categoria: "Elettronica", 
    prezzo: 39.99, 
    rating: 3, 
    immagine: "https://placehold.co/300x200/f3f3f3/111111?text=Auricolari", 
    disponibile: true 
  }
];




/* VERSIONE INTERMEDIA — formattaPrezzo(prezzo)
   Funzione che ritorna una stringa tipo "€ 19,99".
   Esempio in console.log: Monitor: € 150,00
*/

/*
  ANALISI:
  - Ricevo un numero (es. 19.99)
  - Devo aggiungere il simbolo € davanti
  - Ritorno una stringa, non un numero
*/

function formattaPrezzo(prezzo) {
  return "€ " + prezzo;
}

for (let i = 0; i < prodotti.length; i++) {
  console.log( formattaPrezzo(prodotti[i].prezzo));
}


console.log(formattaPrezzo(19.99));







/* VERSIONE INTERMEDIA — stelline(rating)
   Funzione che ritorna una stringa di stelline piene/vuote.
   Esempio: rating 3 → "★★★☆☆"
   Esempio in console.log: Monitor: rating 3 → "★★★☆☆"
*/

/*
  ANALISI:
-Creo una funzione che si chiama stelline che riceve il parametro rating.
Apro la funzione e dichiaro una variabile con una stringa vuota.
-Il for parte da i = 1 e gira finché i non supera 5, ogni volta aumenta i di 1. Quindi fa questo:
-Ogni giro aggiunge una stellina a risultato. se i <= rating la stellina sarà piena, altrimenti sarà vuota. massimo 5
*/

function stelline(rating) {
  let risultato = "";//creiamo una stringa vuota dove "entreranno" le stelline
  for (let i = 1; i <= 5; i++) {//gira sempre 5 volte con <=5
    if (i <= rating) {//se i è minore uguale al valore di rating, agiungi stella piena
      risultato += '★';
    } else {//altrimenti, agiungi stella vuota
      risultato += '☆';
    }
  }
  return risultato;
}

console.log(stelline(3));






/* VERSIONE INTERMEDIA — Filtro per categoria
   Funzione che riceve il parametro categoria e filtra l'array prodotti mostrando solo i prodotti della categoria ricevuta
*/

//similmente alla precedente 

/*
ANALISI:
-Creo una funzione che si chiama filtraPerCategoria che riceve il parametro categoria.
-Apro la funzione e creo un array vuoto dove metterò i prodotti che corrispondono alla categoria.
-Il for scorre l'array prodotti 
-Ogni volta che la condizione di if è vera, push aggiunge quel prodotto dentro l'array risultato.
  - Ritorno l'array filtrato
*/
function filtraPerCategoria(categoria) {
  const risultato = [];
  for (let i = 0; i < prodotti.length; i++) {
    if (prodotti[i].categoria === categoria) {
      risultato.push(prodotti[i]);
    }
  }
  return risultato;
}
console.log(filtraPerCategoria('Elettronica'));
console.log(filtraPerCategoria('Casa'));













/* VERSIONE INTERMEDIA — Filtro disponibilità e rating
   Funzione che genera un array filtrato dall'array prodotti, mostrando soltanto i prodotti disponibili con rating >= 3
*/
//similmente alla precedente 

/*
ANALISI:
-Creo una funzione che si chiama filtraDisponibiliERating che non riceve nessun parametro.
-faccio un array vuoto che accoglierà i prodotti che rispettano la condizione (li aggiungeremo con push)
-il for cicla sulla lunghezza dell'array
-devono essere sia disponiili e sia con >= 3 stelline
*/

function filtraDisponibiliERating() {
  const risultato = [];
  for (let i = 0; i < prodotti.length; i++) {
    if (prodotti[i].disponibile === true && prodotti[i].rating >= 3) {
      risultato.push(prodotti[i]);
    }
  }
  return risultato;
}
console.log(filtraDisponibiliERating());













/* VERSIONE AVANZATA — renderProdotti(lista)
   Funzione che, dato un array di prodotti, genera la griglia nel DOM.
   Niente HTML hard-coded per i prodotti: tutto generato dal JavaScript.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
/*
  ANALISI:
-Vado a prendere il contenitore #prodotti nella pagina con querySelector che è il div vuoto nell'HTML
-Creo una variabile che chiamo html che essendo una stringa vuota si riempirà man mano che viene eseguito il for 
-Ogni giro prendo l'elemento in posizione i con lista[i] e costruisco la sua card. 
-poi se lista[i].disponibile è true metto aggiungi al carrello", altrimenti metto il bottone disabilitato con "Esaurito"(come me).
-Poi aggiungo alla stringa di "let html" l'HTML della card — immagine, nome, stelline, prezzo e bottone. Uso i template literals con ${} per infilare i valori reali di lista[i] dentro la stringa
- Alla fine del ciclo html contiene tutte le card costruite una dopo l'altra. uso innerHTML che permette di mettere roba dentro il div selezionato con il query selector 
- renderProdotti(prodotti); chiamo la funzione passandogli l'array prodotti originale del 1 eser così la griglia 
*/
function renderProdotti(lista) {
  const container = document.querySelector("#prodotti");
  let html = "";
 
  for (let i = 0; i < lista.length; i++) {
    let bottone;
    if (lista[i].disponibile === true) {
      bottone = `<button class="btnAggiungi">Aggiungi al carrello</button>`;
    } else {
      bottone = `<button class="btnAggiungi" disabled>Esaurito</button>`;
    }
 
    html += `
      <div class="cardProdotto">
        <img class="cardProdottoImmagine" src="${lista[i].immagine}" alt="${lista[i].nome}">
        <div class="cardProdottoBody">
          <div class="cardProdottoNome">${lista[i].nome}</div>
          <div class="cardProdottoStelle">${stelline(lista[i].rating)} <span>(${lista[i].rating}.0)</span></div>
          <div class="cardProdottoPrezzo">${formattaPrezzo(lista[i].prezzo)}</div>
        </div>
        ${bottone}
      </div>
    `;
  }
 
  container.innerHTML = html;
}
renderProdotti(prodotti);





















/* VERSIONE AVANZATA — Aggiungi al carrello
   Quando si clicca il bottone "Aggiungi al carrello", incrementa il contatore
   nell'header (Carrello (0) → Carrello (1) → ...).
   Per i prodotti esauriti: bottone disabilitato e testo "Esaurito".
   Suggerimento: usa una closure come visto in aula
*/

/* SCRIVI QUI LA TUA RISPOSTA */


/* VERSIONE AVANZATA — Ordinamento
   Menu a tendina con: Nome prodotto, Prezzo crescente, Prezzo decrescente, Rating.
   Suggerimento: per rendere più leggibile la select puoi usare optgroup
*/

/* SCRIVI QUI LA TUA RISPOSTA */


/* VERSIONE AVANZATA — Riepilogo carrello
   Pagina carrello con elenco prodotti aggiunti, totale, bottone "Svuota".
   Concetto da scoprire: localStorage.setItem / localStorage.getItem.
*/

/* SCRIVI QUI LA TUA RISPOSTA */


/* VERSIONE AVANZATA — localStorage
   Il carrello sopravvive al refresh della pagina.
   Concetto da scoprire: localStorage.setItem / localStorage.getItem.
*/

/* SCRIVI QUI LA TUA RISPOSTA */