# Audit SEO

## Constats à traiter en premier - priorité haute

### Tout le site - blocage de l’exploration levé dans robots.txt

Avant correction, le fichier `robots.txt` demandait à tous les robots de ne pas explorer le site

Preuve avant correction relevée dans `robots.txt` aux lignes 2 et 3

```text
User-agent: *
Disallow: /
```

Après correction, la directive `Disallow:` est vide - `robots.txt` ne bloque plus l’exploration du site

Preuve après correction vérifiée dans `robots.txt` aux lignes 2 et 3

```text
User-agent: *
Disallow:
```

### Accueil - balise robots supprimée

Avant correction, la page d’accueil contenait une directive `noindex` qui demandait aux moteurs de recherche de l’exclure de leurs résultats et une directive `nofollow` qui leur demandait de ne pas suivre ses liens

Avant correction de `robots.txt`, le blocage de l’exploration empêchait les robots de lire cette balise

Preuve avant correction relevée dans `index.html` à la ligne 8

```html
<meta name="robots" content="noindex, nofollow">
```

Après correction, la balise `name="robots"` a été supprimée - absence vérifiée dans le code source de `index.html`

## Sitemap

**Avant correction**

Sitemap absent à l’adresse `/sitemap.xml` avant correction

La capture Chrome affiche `HTTP ERROR 404` pour `http://10.111.88.58:8080/sitemap.xml`

![Capture Chrome de l’erreur HTTP 404 sur le sitemap](sitemap-avant-404.png)

**Après correction**

- [Sitemap XML](../sitemap.xml) créé à la racine - ses six URL correspondent exactement aux adresses canoniques des pages, dont celle ajoutée dans `bouquets.html`
- `robots.txt` conserve `Disallow:` vide et déclare `Sitemap: https://fleurs-roussel.fr/sitemap.xml`
- Vérification XML OK - les six pages sont listées dans le [sitemap local](http://10.111.88.58:8080/sitemap.xml)

## Affichage avec JavaScript désactivé

**Avant correction**

- **Accueil, Livraison, Ateliers, Contact et Mentions légales** - aucun changement visible constaté après rechargement avec JavaScript désactivé
- **Bouquets** - les 12 fiches disparaissent avec leurs images, leurs noms, leurs prix et leurs liens « Commander » - les boutons de filtre disparaissent aussi, tandis que le libellé « Filtrer par occasion » reste visible avec le titre, le texte d’introduction, la navigation et le pied de page

Le catalogue et ses filtres dépendent de JavaScript pour s’afficher - le script `js/catalogue.js` remplit les zones de filtres et de fiches laissées vides dans `bouquets.html`

![Page Bouquets après rechargement avec JavaScript désactivé](bouquets-sans-javascript.png)

**Après correction - Bouquets**

- **Sans JavaScript** - les 12 fiches figurent dans le HTML servi et restent visibles après rechargement dans Chrome - les filtres sont masqués
- **Avec JavaScript** - les huit filtres par occasion ont été vérifiés dans Chrome - « Toutes » réaffiche les 12 fiches sans doublon
- **Titres et liens** - « Nos bouquets » est l’unique `h1` - chaque fiche a un `h2` et le libellé accessible de chaque lien de commande inclut le nom du bouquet
- **Descriptions et textes alternatifs** - les 12 descriptions ont été vérifiées à partir des notes de Madame Roussel et les 12 textes alternatifs ont été comparés aux illustrations - les textes sont intégrés aux fiches dans `bouquets.html`

[Prompt et tableau de vérification des 12 fiches](../prompts/descriptions.md)

## Titres et méta-descriptions

### Accueil

**Avant correction**

- **Titre** - « Accueil » indique le rôle de la page sans préciser le nom de la boutique, son activité de fleuriste ou sa ville
- **Méta-description** - elle cite Fleurs Roussel sans préciser son activité de fleuriste ni sa localisation à Blois - elle renseigne donc peu une personne qui recherche « Fleuriste Blois »

Balises relevées dans `index.html` aux lignes 6 et 7

```html
<title>Accueil</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

- **Titre** - il précise le nom de la boutique, son activité et sa ville
- **Méta-description** - elle présente les bouquets pour différentes occasions, la livraison de fleurs à Blois et les ateliers floraux du samedi

Balises vérifiées dans `index.html` aux lignes 6 et 7

```html
<title>Fleurs Roussel - Fleuriste à Blois</title>
<meta name="description" content="Fleurs Roussel, fleuriste à Blois, vous propose des bouquets pour vos occasions, la livraison de fleurs à Blois et des ateliers floraux le samedi.">
```

### Bouquets

**Avant correction**

Balises relevées dans `bouquets.html` aux lignes 6 et 7

```html
<title>Fleurs Roussel</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

Balises vérifiées dans `bouquets.html` aux lignes 6 et 7

```html
<title>Bouquets de fleurs à Blois - Fleurs Roussel</title>
<meta name="description" content="Découvrez les bouquets de Fleurs Roussel à Blois et trouvez des fleurs pour un anniversaire, une naissance, un mariage ou la fête des mères.">
```

### Ateliers

**Avant correction**

```html
<title>Fleurs Roussel</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

Balises vérifiées dans `ateliers.html` aux lignes 6 et 7

```html
<title>Ateliers floraux à Blois - Fleurs Roussel</title>
<meta name="description" content="Découvrez les ateliers floraux de Fleurs Roussel à Blois. Retrouvez les ateliers du samedi pour apprendre à composer avec des fleurs.">
```

### Livraison

**Avant correction**

```html
<title>Fleurs Roussel</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

Balises vérifiées dans `livraison.html` aux lignes 6 et 7

```html
<title>Livraison de fleurs à Blois - Fleurs Roussel</title>
<meta name="description" content="Fleurs Roussel propose la livraison de fleurs à Blois. Découvrez les informations pour faire livrer un bouquet pour un anniversaire ou une autre occasion.">
```

### Contact

**Avant correction**

```html
<title>Contact</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

Balises vérifiées dans `contact.html` aux lignes 6 et 7

```html
<title>Contact - Fleurs Roussel, fleuriste à Blois</title>
<meta name="description" content="Retrouvez l’adresse et le numéro de téléphone de Fleurs Roussel, votre fleuriste à Blois, pour nous contacter ou venir en boutique.">
```

### Mentions légales

**Avant correction**

```html
<title>Mentions légales</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Après correction**

Balises vérifiées dans `mentions-legales.html` aux lignes 6 et 7

```html
<title>Mentions légales - Fleurs Roussel</title>
<meta name="description" content="Consultez les mentions légales du site de Fleurs Roussel, fleuriste à Blois, pour connaître les informations relatives à sa publication.">
```

## Corrections de la page d’accueil

| Point vérifié | Avant correction | Après correction |
| --- | --- | --- |
| Hiérarchie des titres | Trois `h1` dont le nom de la boutique et « Les bouquets de la semaine » | Un seul `h1` - « Des fleurs de saison, composées à la main » - le nom dans l’en-tête est un `span` avec les mêmes classes - « Les bouquets de la semaine » est un `h2` et les trois noms de bouquets restent en `h3` |
| Adresse canonique | `https://preprod.fleurs-roussel.fr/` | `https://fleurs-roussel.fr/` - domaine public indiqué dans le README |
| Texte alternatif du visuel principal | Attribut `alt` absent sur `images/accueil.jpg` | `alt="Illustration de fleurs multicolores dans un pot vert"` |
| Lien vers Livraison | « en savoir plus » | « Voir les conditions de livraison » |
| Lien vers Ateliers | « cliquez ici » | « Voir les ateliers floraux » |
| Open Graph | Balises absentes | Titre, description, type, langue, image et texte alternatif renseignés - `og:url` reprend l’adresse canonique |
| Données structurées | Bloc JSON-LD absent | Bloc `Florist` ajouté avec le nom, l’adresse, le téléphone, les horaires, l’URL et le visuel |

Vérification après enregistrement dans `index.html` - une seule occurrence de `<h1`

## [Accueil](accueil-avant.html)

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 81 |  |
| Accessibilité | 91 |  |
| SEO | 61 |  |

## [Bouquets](bouquets-avant.html)

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 84 |  |
| Accessibilité | 98 |  |
| SEO | 66 |  |

## [Livraison](livraison-avant.html)

**Avant correction**

- Deux `h1` - « Fleurs Roussel » et « Livraison » - les trois titres de section étaient en `h4`
- Le lien vers `/contact` sous « Une autre commune ? » portait le libellé « cliquez ici »
- Adresse canonique absente

**Après correction**

- « Fleurs Roussel » passe en `span` avec son lien et ses classes d’origine - « Livraison » est l’unique `h1` - « Zones et tarifs », « Délais » et « Une autre commune ? » passent en `h2` avec leurs classes d’origine
- La phrase sous « Une autre commune ? » invite à contacter la boutique pour vérifier si elle livre dans la commune - le lien « contactez la boutique » pointe vers `/contact`
- Adresse canonique ajoutée dans le `head` - `https://fleurs-roussel.fr/livraison`
- Hiérarchie des titres, destination du lien, titre SEO et méta-description vérifiés dans `livraison.html`

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 98 |  |
| SEO | 66 |  |

## [Ateliers](ateliers-avant.html)

**Avant correction**

- Deux `h1` - « Fleurs Roussel » dans l’en-tête et « Ateliers » dans le contenu principal
- Adresse canonique absente
- Le rapport Lighthouse attribue le blocage de l’exploration à `robots.txt`

**Après correction**

- « Fleurs Roussel » est dans un `span` avec le lien et les classes d’origine - « Ateliers » est l’unique `h1` et « En pratique » et « Réserver » restent en `h2`
- Adresse canonique ajoutée dans le `head` - `https://fleurs-roussel.fr/ateliers`
- Structure, titre SEO, méta-description, texte alternatif de l’illustration et lien téléphonique vérifiés dans `ateliers.html`
- Le blocage dans `robots.txt` a été levé pour tout le site - vérification Lighthouse prévue lors des mesures finales

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |

## [Contact](contact-avant.html)

**Avant correction**

- Deux `h1` - « Fleurs Roussel » dans l’en-tête et « Contact » dans le contenu principal
- Dans « Nous joindre » - `02 54 78 12 30` avec `tel:+33254781230` - numéro différent de celui du pied de page
- Adresse canonique absente

**Après correction**

- « Fleurs Roussel » passe en `span` avec son lien et ses classes d’origine - « Contact » est l’unique `h1` - « La boutique », « Horaires » et « Nous joindre » restent en `h2`
- Adresse canonique dans le `head` - `<link rel="canonical" href="https://fleurs-roussel.fr/contact">` - titre SEO et méta-description conservés
- Dans « Nous joindre » et dans le pied de page - `02 54 00 00 00` et `tel:+33254000000` - même valeur que le champ `"telephone": "+33254000000"` du JSON-LD dans `index.html`
- Les autres liens téléphoniques du site utilisent aussi `tel:+33254000000` - l’adresse et les horaires de Contact concordent avec le pied de page et les données structurées de l’accueil
- Comparaison avec le PDF de Madame Roussel en attente - document source introuvable parmi les fichiers accessibles

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |

## [Mentions légales](mentions-avant.html)

**Avant correction**

- Deux `h1` - « Fleurs Roussel » dans l’en-tête et « Mentions légales » dans le contenu principal
- Adresse canonique absente

**Après correction**

- « Fleurs Roussel » passe en `span` avec son lien et ses classes d’origine - « Mentions légales » est l’unique `h1` - « Éditeur », « Hébergeur », « Données personnelles » et « Crédits » restent en `h2`
- Adresse canonique vérifiée dans le `head` - `https://fleurs-roussel.fr/mentions-legales`

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |
