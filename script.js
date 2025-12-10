// À compléter par l'étudiant

// Exemple de structure de données pour les livres
const livres = [
    {
        id: 1,
        titre: "Le Seigneur des Anneaux",
        auteur: "J.R.R. Tolkien",
        categorie: "Fantastique",
        pages: 1178,
        annee: 1954,
        statut: "disponible",
        stock: 3,
        image: "https://cdn.pixabay.com/photo/2019/11/04/10/15/book-4600757_1280.jpg"
    },
    {
        id: 2,
        titre: "1984",
        auteur: "George Orwell",
        categorie: "Science-Fiction",
        pages: 368,
        annee: 1949,
        statut: "emprunté",
        stock: 0,
        image: "https://cdn.pixabay.com/photo/2019/11/04/10/15/book-4600757_1280.jpg"
    },
    {
        id: 3,
        titre: "Le Crime de l'Orient-Express",
        auteur: "Agatha Christie",
        categorie: "Policier",
        pages: 256,
        annee: 1934,
        statut: "disponible",
        stock: 5,
        image: "https://cdn.pixabay.com/photo/2019/11/04/10/15/book-4600757_1280.jpg"
    },
    {
        id: 4,
        titre: "Harry Potter à l'école des sorciers",
        auteur: "J.K. Rowling",
        categorie: "Fantastique",
        pages: 320,
        annee: 1997,
        statut: "disponible",
        stock: 8,
        image: "https://cdn.pixabay.com/photo/2019/11/04/10/15/book-4600757_1280.jpg"
    },
    {
        id: 5,
        titre: "Les Misérables",
        auteur: "Victor Hugo",
        categorie: "Roman",
        pages: 1462,
        annee: 1862,
        statut: "emprunté",
        stock: 0,
        image: "https://cdn.pixabay.com/photo/2019/11/04/10/15/book-4600757_1280.jpg"
    }
];


// Initialisation au chargement de la page
// Applique tous les styles via JavaScript pur
function applyGlobalStyles() {
    // Reset global
    document.documentElement.style.margin = '0';
    document.documentElement.style.padding = '0';
    document.documentElement.style.boxSizing = 'border-box';

    // Body styles
    document.body.style.margin = '0';
    document.body.style.padding = '20px';
    document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    document.body.style.minHeight = '100vh';
    document.body.style.backgroundColor = '#f5f5f5';

    // Container
    const container = document.querySelector('.container');
    if (container) {
        container.style.maxWidth = '1200px';
        container.style.margin = '0 auto';
    }

    // H1
    const h1 = document.querySelector('h1');
    if (h1) {
        h1.style.textAlign = 'center';
        h1.style.color = '#1f0c73';
        h1.style.marginBottom = '20px';
        h1.style.fontSize = '2.5rem';
        h1.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.2)';
    }

    // Stats
    const stats = document.querySelector('.stats');
    if (stats) {
        stats.style.textAlign = 'center';
        stats.style.background = 'white';
        stats.style.padding = '15px';
        stats.style.borderRadius = '10px';
        stats.style.marginBottom = '30px';
        stats.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        stats.style.fontSize = '1.1rem';
        stats.style.fontWeight = 'bold';

        const span = stats.querySelector('span');
        if (span) {
            span.style.color = '#667eea';
            span.style.fontSize = '1.3rem';
        }
    }

    // Catalogue grid
    const catalogue = document.getElementById('catalogue');
    if (catalogue) {
        catalogue.style.display = 'grid';
        catalogue.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
        catalogue.style.gap = '25px';
        catalogue.style.marginBottom = '30px';
    }
}

window.onload = function () {
    afficherCatalogue();
    applyGlobalStyles();
};

function creerCarteLivre(livre) {
    const carte = document.createElement("div");
    carte.classList.add("carte-livre");
    carte.dataset.categorie = livre.categorie;
    carte.dataset.statut = livre.statut;
    // Carte styles
    carte.style.background = 'white';
    carte.style.borderRadius = '10px';
    carte.style.overflow = 'hidden';
    carte.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    carte.style.transition = 'transform 0.3s, box-shadow 0.3s';
    carte.addEventListener('mouseenter', function () {
        carte.style.transform = 'translateY(-5px)';
        carte.style.boxShadow = '0 8px 15px rgba(0, 0, 0, 0.2)';
    });
    carte.addEventListener('mouseleave', function () {
        carte.style.transform = '';
        carte.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });

    const img = document.createElement("img");
    img.classList.add("livre-image");
    img.src = livre.image;
    img.alt = "Couverture de " + livre.titre;
    // Image styles
    img.style.width = '100%';
    img.style.height = '300px';
    img.style.objectFit = 'cover';

    const info = document.createElement("div");
    info.classList.add("livre-info");
    // Info styles
    info.style.padding = '20px';

    const titre = document.createElement("h3");
    titre.textContent = livre.titre;
    // Title styles
    titre.style.color = '#333';
    titre.style.marginBottom = '10px';
    titre.style.fontSize = '1.3rem';

    const auteur = document.createElement("p");
    auteur.textContent = "Auteur : " + livre.auteur;
    // Auteur styles
    auteur.style.color = '#666';
    auteur.style.margin = '5px 0';
    auteur.style.fontSize = '0.95rem';

    const badge = document.createElement("span");
    badge.classList.add("badge");
    const slugCategorie = livre.categorie.toLowerCase().replace(/\s+/g, "-");
    badge.classList.add("categorie-" + slugCategorie);
    badge.textContent = livre.categorie;
    // Badge base styles
    badge.style.display = 'inline-block';
    badge.style.padding = '5px 12px';
    badge.style.borderRadius = '20px';
    badge.style.fontSize = '0.85rem';
    badge.style.fontWeight = 'bold';
    badge.style.margin = '10px 0';
    badge.style.textTransform = 'uppercase';
    // Badge category colors
    const categoryStyles = {
        'roman': { bg: '#e3f2fd', color: '#1976d2' },
        'science-fiction': { bg: '#f3e5f5', color: '#7b1fa2' },
        'policier': { bg: '#ffebee', color: '#c62828' },
        'fantastique': { bg: '#e8f5e9', color: '#2e7d32' }
    };
    const styles = categoryStyles[slugCategorie] || { bg: '#e0e0e0', color: '#333' };
    badge.style.backgroundColor = styles.bg;
    badge.style.color = styles.color;

    const pages = document.createElement("p");
    pages.textContent = "Pages : " + livre.pages;
    // Pages styles
    pages.style.color = '#666';
    pages.style.margin = '5px 0';
    pages.style.fontSize = '0.95rem';

    const annee = document.createElement("p");
    annee.textContent = "Année : " + livre.annee;
    // Annee styles
    annee.style.color = '#666';
    annee.style.margin = '5px 0';
    annee.style.fontSize = '0.95rem';

    const statut = document.createElement("p");
    statut.setAttribute("data-disponibilite", livre.statut);
    // Statut base styles
    statut.style.margin = '5px 0';
    statut.style.fontSize = '0.95rem';
    statut.style.padding = '6px 8px';
    statut.style.borderRadius = '8px';
    statut.style.display = 'inline-block';
    statut.style.fontWeight = 'bold';
    if (livre.statut === "disponible") {
        statut.classList.add("statut-disponible");
        statut.textContent = "Disponible";
        statut.style.background = 'rgba(34,197,94,0.06)';
        statut.style.border = '1px solid rgba(34,197,94,0.12)';
        statut.style.color = '#86efac';
    } else {
        statut.classList.add("statut-emprunte");
        statut.textContent = "Emprunté";
        statut.style.background = 'rgba(220,38,38,0.08)';
        statut.style.border = '1px solid rgba(220,38,38,0.22)';
        statut.style.color = '#ff6b6b';
    }

    // Stock display + controls (+ / -)
    const stockP = document.createElement("p");
    stockP.classList.add("stock-p");
    // ensure stock property exists
    if (typeof livre.stock !== 'number') livre.stock = (livre.statut === 'disponible') ? 1 : 0;
    stockP.textContent = "Stock : " + livre.stock;
    // Stock styles
    stockP.style.marginTop = '8px';
    stockP.style.fontWeight = '600';
    stockP.style.color = '#d1d5db';

    const controls = document.createElement('div');
    controls.classList.add('stock-controls');
    // Controls styles
    controls.style.display = 'flex';
    controls.style.gap = '8px';
    controls.style.marginTop = '8px';

    const btnMinus = document.createElement('button');
    btnMinus.textContent = '-';
    btnMinus.classList.add('btn-stock');
    // Button base styles
    const applyBtnStyles = (btn) => {
        btn.style.width = '44px';
        btn.style.height = '36px';
        btn.style.borderRadius = '8px';
        btn.style.border = '1px solid rgba(255,255,255,0.12)';
        btn.style.background = 'rgba(255,255,255,0.08)';
        btn.style.color = '#07101a';
        btn.style.cursor = 'pointer';
        btn.style.fontWeight = '800';
        btn.style.fontSize = '1rem';
        btn.style.display = 'inline-flex';
        btn.style.alignItems = 'center';
        btn.style.justifyContent = 'center';
        btn.style.boxShadow = '0 2px 6px rgba(2,6,23,0.35)';
        btn.style.transition = 'background 0.2s, transform 0.2s';
    };
    applyBtnStyles(btnMinus);
    btnMinus.addEventListener('mouseenter', () => {
        btnMinus.style.background = 'rgba(255,255,255,0.14)';
        btnMinus.style.transform = 'translateY(-1px)';
    });
    btnMinus.addEventListener('mouseleave', () => {
        btnMinus.style.background = 'rgba(255,255,255,0.08)';
        btnMinus.style.transform = '';
    });

    const btnPlus = document.createElement('button');
    btnPlus.textContent = '+';
    btnPlus.classList.add('btn-stock');
    applyBtnStyles(btnPlus);
    btnPlus.addEventListener('mouseenter', () => {
        btnPlus.style.background = 'rgba(255,255,255,0.14)';
        btnPlus.style.transform = 'translateY(-1px)';
    });
    btnPlus.addEventListener('mouseleave', () => {
        btnPlus.style.background = 'rgba(255,255,255,0.08)';
        btnPlus.style.transform = '';
    });

    // Update function to refresh UI and modale
    function updateStockDisplay() {
        stockP.textContent = "Stock : " + livre.stock;
        const modale = document.getElementById("modale-" + livre.id);
        // update statut based on stock
        if (livre.stock > 0) {
            statut.classList.remove('statut-emprunte');
            statut.classList.add('statut-disponible');
            statut.textContent = 'Disponible';
            statut.setAttribute('data-disponibilite', 'disponible');
            statut.style.background = 'rgba(34,197,94,0.06)';
            statut.style.border = '1px solid rgba(34,197,94,0.12)';
            statut.style.color = '#86efac';
        } else {
            statut.classList.remove('statut-disponible');
            statut.classList.add('statut-emprunte');
            statut.textContent = 'Emprunté';
            statut.setAttribute('data-disponibilite', 'emprunté');
            statut.style.background = 'rgba(220,38,38,0.08)';
            statut.style.border = '1px solid rgba(220,38,38,0.22)';
            statut.style.color = '#ff6b6b';
        }
        // Update modale details if present
        if (modale) {
            const details = modale.querySelector('.modale-contenu p');
            if (details) {
                details.innerHTML =
                    "<strong>Auteur :</strong> " + livre.auteur + "<br>" +
                    "<strong>Catégorie :</strong> " + livre.categorie + "<br>" +
                    "<strong>Pages :</strong> " + livre.pages + "<br>" +
                    "<strong>Année :</strong> " + livre.annee + "<br>" +
                    "<strong>Statut :</strong> " + (livre.stock > 0 ? "Disponible" : "Emprunté") + "<br>" +
                    "<strong>Stock :</strong> " + livre.stock;
            }
        }
    }

    btnMinus.addEventListener('click', function (e) {
        e.stopPropagation();
        if (livre.stock > 0) {
            livre.stock--;
            updateStockDisplay();
        }
    });

    btnPlus.addEventListener('click', function (e) {
        e.stopPropagation();
        livre.stock++;
        updateStockDisplay();
    });

    const bouton = document.createElement("button");
    bouton.textContent = "Voir les détails";
    // Button "Voir détails" styles
    bouton.style.padding = '10px 20px';
    bouton.style.background = '#667eea';
    bouton.style.color = 'white';
    bouton.style.border = 'none';
    bouton.style.borderRadius = '5px';
    bouton.style.cursor = 'pointer';
    bouton.style.fontSize = '1rem';
    bouton.style.transition = 'background 0.2s';
    bouton.style.marginTop = '10px';
    bouton.style.width = '100%';
    bouton.addEventListener('mouseenter', () => {
        bouton.style.background = '#5a67d8';
    });
    bouton.addEventListener('mouseleave', () => {
        bouton.style.background = '#667eea';
    });
    bouton.onclick = function () {
        const modale = document.getElementById("modale-" + livre.id);
        if (modale) {
            modale.style.display = 'flex';
            modale.classList.remove("cache");
        }
    };

    info.appendChild(titre);
    info.appendChild(auteur);
    info.appendChild(badge);
    info.appendChild(pages);
    info.appendChild(annee);
    info.appendChild(statut);
    info.appendChild(stockP);
    controls.appendChild(btnMinus);
    controls.appendChild(btnPlus);
    info.appendChild(controls);
    info.appendChild(bouton);

    carte.appendChild(img);
    carte.appendChild(info);

    return carte;
}

function creerModale(livre) {
    const modale = document.createElement("div");
    modale.classList.add("modale", "cache");
    modale.id = "modale-" + livre.id;
    modale.setAttribute("data-livre-id", livre.id);
    // Modale styles
    modale.style.position = 'fixed';
    modale.style.top = '0';
    modale.style.left = '0';
    modale.style.width = '100%';
    modale.style.height = '100%';
    modale.style.background = 'rgba(0, 0, 0, 0.5)';
    modale.style.display = 'none';
    modale.style.justifyContent = 'center';
    modale.style.alignItems = 'center';
    modale.style.zIndex = '1000';

    const contenu = document.createElement("div");
    contenu.classList.add("modale-contenu");
    // Contenu styles
    contenu.style.background = 'white';
    contenu.style.padding = '30px';
    contenu.style.borderRadius = '10px';
    contenu.style.width = '90%';
    contenu.style.maxWidth = '500px';
    contenu.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    contenu.style.textAlign = 'center';

    const titre = document.createElement("h2");
    titre.textContent = livre.titre;
    // H2 styles
    titre.style.marginBottom = '20px';
    titre.style.color = '#333';

    const details = document.createElement("p");
    details.innerHTML =
        "<strong>Auteur :</strong> " + livre.auteur + "<br>" +
        "<strong>Catégorie :</strong> " + livre.categorie + "<br>" +
        "<strong>Pages :</strong> " + livre.pages + "<br>" +
        "<strong>Année :</strong> " + livre.annee + "<br>" +
        "<strong>Statut :</strong> " + (livre.stock > 0 ? "Disponible" : "Emprunté") + "<br>" +
        "<strong>Stock :</strong> " + (typeof livre.stock === 'number' ? livre.stock : 0);
    // Details styles
    details.style.marginBottom = '30px';
    details.style.color = '#555';

    const boutonFermer = document.createElement("button");
    boutonFermer.textContent = "Fermer";
    boutonFermer.classList.add("btn-fermer");
    // Button fermer styles
    boutonFermer.style.padding = '10px 20px';
    boutonFermer.style.background = '#667eea';
    boutonFermer.style.color = 'white';
    boutonFermer.style.border = 'none';
    boutonFermer.style.borderRadius = '5px';
    boutonFermer.style.cursor = 'pointer';
    boutonFermer.style.fontSize = '1rem';
    boutonFermer.style.transition = 'background 0.2s';
    boutonFermer.addEventListener('mouseenter', () => {
        boutonFermer.style.background = '#5a67d8';
    });
    boutonFermer.addEventListener('mouseleave', () => {
        boutonFermer.style.background = '#667eea';
    });
    boutonFermer.onclick = function (event) {
        event.stopPropagation();
        modale.style.display = 'none';
        modale.classList.add("cache");
    };

    modale.onclick = function (event) {
        if (event.target === modale) {
            modale.style.display = 'none';
            modale.classList.add("cache");
        }
    };

    contenu.appendChild(titre);
    contenu.appendChild(details);
    contenu.appendChild(boutonFermer);
    modale.appendChild(contenu);

    return modale;
}

function afficherTotal() {
    const span = document.getElementById("total-livres");
    span.textContent = livres.length;
}

function afficherCatalogue() {
    const catalogue = document.getElementById("catalogue");
    const conteneurModales = document.getElementById("conteneur-modales");

    catalogue.innerHTML = "";
    conteneurModales.innerHTML = "";

    for (let i = 0; i < livres.length; i++) {
        const livre = livres[i];
        const carte = creerCarteLivre(livre);
        const modale = creerModale(livre);
        catalogue.appendChild(carte);
        conteneurModales.appendChild(modale);
    }

    afficherTotal();
}
