# Life Radar (version allégée)

Life Radar repère les soirées libres dans un agenda, propose des sorties culturelles, des séances de sport et des adresses selon les centres d'intérêt, les objectifs et une bucket list, puis bloque les créneaux choisis, budget compris.

Ce dépôt est une **version allégée** de l'appli : elle tourne uniquement en mode démo (agenda fictif, données gardées sur l'appareil) et son moteur de recommandation est simplifié (tri par note et par distance).

La version complète (connexion Google Agenda, base de données, moteur de recommandation par similarité et popularité, recherche de lieux réels) est privée. Elle peut être présentée sur demande via mon portfolio : https://www.hortenseduperray.com

## Lancer la démo

Site statique, sans build : ouvrir `index.html` via un petit serveur local (par exemple `python3 -m http.server`), ou déployer le dossier sur Vercel.

- `index.html` : l'appli (HTML, CSS, JS, sans framework).
- `reco.js` : moteur « Explorer » simplifié.
- `i18n.js`, `i18n-de.js`, `i18n-es.js`, `i18n-it.js`, `i18n-pl.js` : textes en 6 langues (français, anglais, allemand, espagnol, italien, polonais).
- `aide*.html`, `conditions*.html`, `confidentialite*.html` : mode d'emploi, conditions et confidentialité.

La démo reprend l'interface de décembre 2026 : Radar des bons plans avec filtres, Explorer (agenda de la ville jour par jour, sorties près d'un lieu, favoris), sports, objectifs et bucket list. Sans base de données, la connexion et les alertes sont désactivées.
