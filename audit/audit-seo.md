# Audit SEO

## Constats à traiter en premier - priorité haute

### Tout le site - exploration bloquée

Le fichier `robots.txt` demande à tous les robots de ne pas explorer le site

Preuve relevée dans `robots.txt` aux lignes 2 et 3

```text
User-agent: *
Disallow: /
```

### Accueil - exclusion des résultats de recherche

La page d’accueil contient une directive `noindex` qui demande aux moteurs de recherche de l’exclure de leurs résultats et une directive `nofollow` qui leur demande de ne pas suivre ses liens

Si le robot ne peut pas explorer l’accueil, il ne peut pas lire cette balise

Preuve relevée dans `index.html` à la ligne 8

```html
<meta name="robots" content="noindex, nofollow">
```

## Sitemap

Sitemap absent à l’adresse `/sitemap.xml` avant correction

La capture Chrome affiche `HTTP ERROR 404` pour `http://10.111.88.58:8080/sitemap.xml`

![Capture Chrome de l’erreur HTTP 404 sur le sitemap](sitemap-avant-404.png)

## Affichage avec JavaScript désactivé

- **Accueil, Livraison, Ateliers, Contact et Mentions légales** - aucun changement visible constaté après rechargement avec JavaScript désactivé
- **Bouquets** - les 12 fiches disparaissent avec leurs images, leurs noms, leurs prix et leurs liens « Commander » - les boutons de filtre disparaissent aussi, tandis que le libellé « Filtrer par occasion » reste visible avec le titre, le texte d’introduction, la navigation et le pied de page

Le catalogue et ses filtres dépendent de JavaScript pour s’afficher - le script `js/catalogue.js` remplit les zones de filtres et de fiches laissées vides dans `bouquets.html`

![Page Bouquets après rechargement avec JavaScript désactivé](bouquets-sans-javascript.png)

## Titres et méta-descriptions

### Accueil

- **Titre** - « Accueil » indique le rôle de la page sans préciser le nom de la boutique, son activité de fleuriste ou sa ville
- **Méta-description** - elle cite Fleurs Roussel sans préciser son activité de fleuriste ni sa localisation à Blois - elle renseigne donc peu une personne qui recherche « Fleuriste Blois »

Balises relevées dans `index.html` aux lignes 6 et 7

```html
<title>Accueil</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

### Bouquets

Balises relevées dans `bouquets.html` aux lignes 6 et 7

```html
<title>Fleurs Roussel</title>
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

Scores Lighthouse sur 100 - mode ordinateur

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

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 98 |  |
| SEO | 66 |  |

## [Ateliers](ateliers-avant.html)

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |

## [Contact](contact-avant.html)

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |

## [Mentions légales](mentions-avant.html)

| Catégorie | Avant | Après |
| --- | ---: | ---: |
| Performance | 100 |  |
| Accessibilité | 100 |  |
| SEO | 66 |  |
