# Life Radar (version allégée)

Life Radar repère les soirées libres dans un agenda, propose des sorties culturelles, des séances de sport et des adresses selon les centres d'intérêt, les objectifs et une bucket list, puis bloque les créneaux choisis, budget compris.

Ce dépôt est une **version allégée** de l'appli : elle tourne uniquement en mode démo (agenda fictif, données gardées sur l'appareil) et son moteur de recommandation est simplifié (tri par note et par distance).

La version complète (connexion Google Agenda, base de données, moteur de recommandation par similarité et popularité, recherche de lieux réels) est privée. Elle peut être présentée sur demande via mon portfolio : https://v0-portfolio-hortensedpr.vercel.app

## Lancer la démo

Site statique, sans build : ouvrir `index.html` via un petit serveur local (par exemple `python3 -m http.server`), ou déployer le dossier sur Vercel.

- `index.html` : l'appli (HTML, CSS, JS, sans framework).
- `reco.js` : moteur « Explorer » simplifié.
- `i18n.js` : textes français et anglais.
