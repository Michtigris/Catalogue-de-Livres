# TP-2 : Création d'un Catalogue de Livres avec Modale

## Objectif
Créer dynamiquement un catalogue de livres avec une modale d'information pour chaque livre en utilisant uniquement JavaScript pour manipuler le DOM.

## Consignes

### Partie 1 : Préparation
1. Créez un fichier HTML avec une structure de base
2. Ajoutez une div avec l'id "catalogue" qui contiendra vos cartes de livres
3. Ajoutez un titre h1 "Ma Bibliothèque"
4. Ajoutez un paragraphe avec l'id "total-livres" pour afficher le nombre total
5. Liez votre fichier JavaScript

### Partie 2 : Données
Vous allez travailler avec 5 livres ayant chacun :
- Un titre
- Un auteur
- Une catégorie (Roman, Science-Fiction, Policier, Fantastique)
- Un nombre de pages
- Une année de publication
- Un statut de disponibilité (disponible ou emprunté)

### Partie 3 : Création des cartes de livres
Pour chaque livre, créez une carte qui contient :
- Une image de couverture (utilisez une URL d'image générique)
- Le titre du livre (dans un h3)
- Le nom de l'auteur
- Un badge affichant la catégorie
- Le nombre de pages
- L'année de publication

### Partie 4 : Structure d'une carte
Chaque carte doit avoir :
- Une div principale avec la classe "carte-livre"
- Un attribut data-categorie contenant la catégorie
- Un attribut data-statut contenant "disponible" ou "emprunté"
- Une image avec la classe "livre-image"
- Une div "livre-info" contenant les informations textuelles
- Un badge avec une classe correspondant à la catégorie
- Un paragraphe pour le statut avec un attribut data-disponibilite

### Partie 5 : Affichage du statut
- Si le livre est disponible : affichez "Disponible" avec la classe "statut-disponible"
- Si le livre est emprunté : affichez "Emprunté" avec la classe "statut-emprunte"

### Partie 6 : Création d'une modale d'information
Pour CHAQUE livre, vous devez créer une modale DIRECTEMENT dans le HTML (pas au clic) qui contient :
- Une div avec la classe "modale" et l'id "modale-X" (X = numéro du livre)
- Un attribut data-livre-id correspondant à l'ID du livre
- La structure complète de la modale avec :
  - Une div "modale-contenu"
  - Un titre h2 avec le titre du livre
  - Tous les détails du livre (auteur, catégorie, pages, année, statut)
  - Un bouton "Fermer" avec la classe "btn-fermer"
- Ajoutez la classe CSS "cache" pour masquer la modale (display: none)

### Partie 7 : Insertion dans le DOM
- Utilisez une boucle pour créer toutes les cartes de livres
- Pour chaque livre, créez aussi sa modale correspondante
- Insérez chaque carte dans le catalogue
- Insérez chaque modale dans un conteneur avec l'id "conteneur-modales"
- Affichez le nombre total de livres

## Concepts à utiliser

- `createElement()` pour créer les éléments
- `appendChild()` pour assembler et insérer
- `textContent` pour le texte
- `classList.add()` pour ajouter des classes
- `setAttribute()` pour les attributs
- `dataset` pour manipuler les data-*
- `querySelector()` et `getElementById()` pour sélectionner
- Boucle `for` pour parcourir les livres
- Conditions `if/else` pour gérer le statut de disponibilité

---

## Bonus (facultatif)

1. Ajoutez un compteur qui affiche le nombre de livres par catégorie
2. Ajoutez une bordure colorée différente selon la catégorie
3. Créez une fonction qui peut modifier le statut d'un livre
4. Ajoutez des informations supplémentaires (résumé, note, etc.)
5. Utilisez des images différentes selon la catégorie
