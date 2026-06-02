# Mistou — Landing page

Landing page mono-produit (tapis rafraîchissant pour chien & chat), DA "DTC pet premium".
Site statique HTML/CSS/JS, zéro build. La vente se finalise sur Amazon.

## Lancer en local
```bash
python3 -m http.server 8080
```

## À compléter avant prod
- `landing.js` → remplacer `AMAZON_STORE` et les `ASIN_*` par les vraies fiches Amazon.
- `/img/` → ajouter les vraies photos (les blocs `.ph` sont des emplacements).
- Domaine → brancher `mistou.fr` (mettre à jour `canonical`, `og:url`, `robots.txt`, `sitemap.xml`) + ajouter un fichier `CNAME`.
- `og:image` → fournir `img/og-cover.jpg` (1200×630).
