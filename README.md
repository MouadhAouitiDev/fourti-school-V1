# Landing page – centre de formation

Page de présentation du centre (React + Vite), avec un lien vers la plateforme d'éducation en ligne.

## Personnaliser

Tous les textes se modifient dans **`src/config.js`** :

- `centre` : nom, coordonnées, horaires et **`platformUrl`** (le lien vers la plateforme en ligne)
- `sessions` : les prochaines sessions affichées en haut de la page (exemples à remplacer)
- `domains` : les domaines de formation et leurs formats (`centre` et/ou `en-ligne`)
- `faq` : les questions fréquentes

Le titre de l'onglet et la description Google sont dans `index.html`.

Formulaire de contact : par défaut, il ouvre l'application e-mail du visiteur. Pour recevoir les messages directement, créez un formulaire gratuit sur un service comme Formspree et collez son URL dans `formEndpoint`.

## Lancer en local

```bash
npm install
npm run dev
```

## Déployer sur Vercel

1. Mettez le projet sur GitHub.
2. Sur vercel.com : **Add New → Project**, importez le dépôt.
3. Vercel détecte Vite tout seul (build : `npm run build`, dossier : `dist`). Cliquez sur **Deploy**.
4. Dans **Settings → Domains**, ajoutez le nom de domaine du centre.

Vous pouvez aussi déployer sans GitHub : `npm i -g vercel` puis `vercel` dans ce dossier.
