// Life Radar — langues de l’interface : français (langue d’écriture), anglais, allemand, espagnol, italien, polonais.
// L’appli est écrite en français ; ce module traduit le texte affiché (textes, boutons, placeholders,
// messages) au fil des rendus. L’anglais est ici ; les autres langues viennent d’un fichier i18n-xx.js
// chargé juste avant. Les contenus des lieux et événements (noms, avis, descriptions) restent dans leur langue.
(function (root) {
  const KEY = 'liferadar.lang';
  // Langues proposées. Le français est la langue d'écriture ; l'anglais est ici, les autres
  // arrivent par un fichier i18n-xx.js chargé juste avant (window.I18N_PACK).
  const LANGS = [['fr', '🇫🇷 Français'], ['en', '🇬🇧 English'], ['de', '🇩🇪 Deutsch'], ['es', '🇪🇸 Español'], ['it', '🇮🇹 Italiano'], ['pl', '🇵🇱 Polski']];
  let lang = 'fr';
  try { lang = localStorage.getItem(KEY) || 'fr'; } catch (e) {}
  if (!LANGS.some(([c]) => c === lang)) lang = 'fr';
  const PK = lang !== 'fr' && lang !== 'en' && root.I18N_PACK && root.I18N_PACK.lang === lang ? root.I18N_PACK : null;
  if (lang !== 'fr' && lang !== 'en' && !PK) lang = 'en'; // fichier de langue introuvable : anglais plutôt que rien

  const D = {
    'Près de': 'Near', 'Un lieu, une adresse, un métro…': 'A place, an address, a metro…', 'Voir autour': 'Show nearby', 'Autour de moi': 'Around me', 'Partout': 'Everywhere', 'Rayon': 'Radius',
    '♡ Favori': '♡ Favourite', '♥ Favori': '♥ Favourite', 'Séances': 'Showtimes', 'Retiré de tes favoris': 'Removed from your favourites', 'Ajouté à tes favoris : filtre « ♥ Mes favoris » dans Explorer': 'Added to favourites: “♥ My favourites” filter in Explore',
    'Aucun favori pour l’instant : touche « ♡ Favori » sur une sortie pour la retrouver ici.': 'No favourites yet: tap “♡ Favourite” on an outing to find it here.',
    'Déjà vu': 'Seen it', 'Déjà fait': 'Done it', 'Déjà testé': 'Been there', 'Déjà vu, déjà fait': 'Seen & done', 'Remettre': 'Restore', 'À l’affiche': 'Now showing', 'Au cinéma': 'In cinemas',
    'Touche « Déjà vu » ou « Déjà fait » sur une sortie ou une adresse : elle s’archive ici et ne t’est plus proposée.': 'Tap “Seen it” or “Done it” on an outing or a place: it’s archived here and won’t be suggested again.',
    'Film archivé : retrouve-le dans Moi › Objectifs et bucket list': 'Film archived: find it in Me › Goals & bucket list', 'Archivé : retrouve-le dans Moi › Objectifs et bucket list': 'Archived: find it in Me › Goals & bucket list',
    // Navigation et en-tête
    'Ton profil est vide': 'Your profile is empty', 'Réponds à 10 questions pour que Life Radar apprenne tes goûts.': 'Answer 10 questions so Life Radar learns your tastes.', 'Répondre au questionnaire': 'Take the quiz', 'Rien encore.': 'Nothing yet.', 'Rien de marqué.': 'Nothing marked.', 'Pas de réponse': 'No answer',
    'Rechercher': 'Search', 'Gratuit seulement': 'Free only',
    'Connecte-toi': 'Sign in', 'Choisis ta ville et ton adresse': 'Choose your city and address', 'Dis ce que tu aimes': 'Tell us what you like', 'Utilise le Radar': 'Use the Radar', 'Reçois les alertes': 'Get alerts', 'Facultatif : connecte ton agenda Google pour que les propositions tombent quand tu es libre.': 'Optional: connect your Google Calendar so suggestions land when you’re free.', 'Installe l’appli sur ton téléphone (iPhone : Safari → Partager → « Sur l’écran d’accueil »), ouvre-la depuis l’icône, puis touche « Activer les alertes » : 3 par jour maximum, jamais la nuit.': 'Install the app on your phone (iPhone: Safari → Share → “Add to Home Screen”), open it from the icon, then tap “Enable alerts”: 3 a day at most, never at night.', 'La ville décide des bons plans, de la devise et de l’heure des alertes. L’adresse sert seulement aux distances. Tu peux changer les deux dans Moi → Réglages.': 'Your city decides which deals you get, the currency and the time of alerts. Your address is only used for distances. You can change both in Me → Settings.', 'Les agendas de la ville sont en cours de branchement. En attendant, tu retrouves ici les recos des créateurs que tu suis et celles que tu ajoutes dans « Mes recos ».': 'The city’s listings are being connected. Meanwhile, you’ll find here the picks of the creators you follow and the ones you add in “My picks”.', 'L’accueil montre les bons plans du moment, triés pour toi. Fais défiler chaque rangée vers la gauche.': 'The home screen shows current deals, sorted for you. Swipe each row to the left.', 'Plus tard, coche les jours où tu es dispo dans Moi → Réglages → Rythme. L’appli apprend aussi de tes choix.': 'Later, tick the days you’re free in Me → Settings → Pace. The app also learns from your choices.', 'Précédent': 'Previous', 'Réponds aux 10 questions (2 minutes) : tes sorties préférées, ton budget, tes soirs libres.': 'Answer the 10 questions (2 minutes): your favourite outings, your budget, your free evenings.', 'Sans connexion, tu vois une démo avec des exemples.': 'Without signing in, you see a demo with examples.', 'Ta ville': 'Your city', 'Ta ville choisit les bons plans que tu reçois. Ton adresse sert seulement à calculer les distances. Les deux restent dans ton compte.': 'Your city decides which deals you get. Your address is only used to work out distances. Both stay in your account.', 'Ton adresse ou ton quartier': 'Your address or neighbourhood', 'Touche « Se connecter » en haut de l’écran. Pas de mot de passe à créer : ton compte se crée tout seul la première fois.': 'Tap “Sign in” at the top of the screen. No password to create: your account is created automatically the first time.', 'Ville': 'City', '« J’y vais » trouve un créneau libre et l’ajoute à ton agenda.': '“I’m going” finds a free slot and adds it to your calendar.', '« Mes recos » : ajoute une sortie vue sur Instagram ou TikTok.': '“My picks”: add an outing you saw on Instagram or TikTok.', '« Pas pour moi » l’écarte et affine tes suggestions.': '“Not for me” hides it and refines your suggestions.', '« Filtres » : ce soir, ce week-end, prix, distance…': '“Filters”: tonight, this weekend, price, distance…', 'Budget loisirs / mois (': 'Leisure budget / month (', 'économisés par rapport au prix normal': 'saved compared with the normal price', 'Mode d’emploi complet': 'Full user guide', 'C’est fait ✓': 'Done ✓', 'Tes réglages sont enregistrés dans ton compte et te suivent sur tous tes appareils.': 'Your settings are saved in your account and follow you on all your devices.', 'Dans l’ordre où l’appli te les propose :': 'In the order the app offers them:',
    'Mes recos': 'My picks', '＋ Ajouter': '＋ Add', 'Gérer': 'Manage', 'Ajouter une reco': 'Add a pick', 'Une pièce, un film, une expo vue sur Instagram, TikTok ou ailleurs : elle rejoint ton Radar jusqu’à sa date de fin.': 'A play, film or exhibition spotted on Instagram, TikTok or elsewhere: it joins your Radar until its end date.', 'Lien de la publication (facultatif)': 'Post link (optional)', 'Titre': 'Title', 'Type': 'Type', 'Jusqu’au (facultatif)': 'Until (optional)', 'Prix en € (facultatif)': 'Price in € (optional)', 'Repéré chez (facultatif)': 'Spotted on (optional)', 'Théâtre, humour, danse': 'Theatre, comedy, dance', 'Musée': 'Museum', 'Resto, bar': 'Restaurant, bar', 'Atelier, cours': 'Workshop, class', 'Cette date de fin est déjà passée': 'This end date has already passed', 'Aucune reco pour l’instant.': 'No picks yet.', 'Ajouté par toi': 'Added by you', 'Mes recos enregistrées': 'My saved picks', 'Repéré une pièce ou une expo sur Instagram ou TikTok ? Ajoute-la ici, ou partage la publication vers Life Radar depuis ton téléphone (Android).': 'Spotted a play or an exhibition on Instagram or TikTok? Add it here, or share the post to Life Radar from your phone (Android).', 'Source : Mes recos': 'Source: My picks',
    'Radar': 'Radar', 'Agenda': 'Calendar', 'Explorer': 'Explore', 'Ton radar': 'Your radar', 'Ce soir': 'Tonight', 'après 17 h': 'after 5 pm',
    'Pour toi cette semaine': 'For you this week', 'Vu chez les créateurs que tu suis': 'From the creators you follow', 'Ça se termine bientôt': 'Ending soon',
    'Pour tes objectifs': 'For your goals', 'Mes alertes': 'My alerts', 'J’y vais': 'I’m going', 'Partager': 'Share', 'Tout voir': 'See all',
    'Voir tous les bons plans': 'See all deals', 'Activer les alertes': 'Turn on alerts', 'Ne rate plus un bon plan': 'Never miss a deal',
    'Gratuit': 'Free', 'Tarif jeunes': 'Youth price', 'Dernières dates': 'Last dates', 'Avant-première': 'Preview', 'Petit prix': 'Low price',
    'Dernière minute': 'Last minute', 'Coup de cœur': 'Staff pick', 'Réduction': 'Discount', 'Gratuit seulement': 'Free only', 'Retour': 'Back', 'Ajouter': 'Add',
    'Passer': 'Skip', 'Suivant': 'Next',
    'Se connecter': 'Sign in', 'Pas de mot de passe : ton compte se crée à la première connexion.': 'No password: your account is created the first time you sign in.', 'Continuer avec Google': 'Continue with Google', 'ou reçois un code par e-mail': 'or get a code by email', 'Ton adresse e-mail': 'Your email address', 'Recevoir un code': 'Get a code', 'Vérifie ta boîte mail': 'Check your inbox', 'Code envoyé à': 'Code sent to', '. Tape-le ci-dessous, ou touche le lien de l’e-mail sur cet appareil. Pense à regarder dans les spams.': '. Type it below, or tap the link in the email on this device. Check your spam folder too.', 'Code reçu': 'Code received', 'Valider': 'Confirm', 'Renvoyer le code': 'Resend the code', 'Changer d’adresse': 'Change address', 'Nouveau code envoyé.': 'New code sent.', 'Cette adresse e-mail ne semble pas valide.': 'This email address doesn’t look valid.', 'Trop de demandes d’affilée : réessaie dans quelques minutes.': 'Too many requests in a row: try again in a few minutes.', 'Code incorrect ou expiré : vérifie-le ou demande-en un nouveau.': 'Wrong or expired code: check it or ask for a new one.', 'Ça n’a pas marché : réessaie dans un instant.': 'That didn’t work: try again in a moment.', 'Connexion réussie': 'Signed in', 'Connexion indisponible pour le moment : réessaie plus tard.': 'Sign-in is unavailable right now: try again later.', 'Connexion de l’agenda impossible pour le moment : réessaie plus tard': 'Can’t connect the calendar right now: try again later', 'Connecte-toi': 'Sign in', '(bouton en haut) avec Google ou un code reçu par e-mail : pas de mot de passe, tes réglages te suivent partout.': '(button at the top) with Google or a code sent by email: no password, your settings follow you everywhere.',
    'Ce week-end': 'This weekend', 'En journée': 'Daytime', 'En soirée': 'Evening', 'Mes soirs dispo': 'My free evenings', 'Type de sortie': 'Type of outing', 'Moment': 'Time of day', 'Prix': 'Price', 'Tout effacer': 'Clear all', 'Filtres effacés': 'Filters cleared', '20 € max': '€20 max', '35 € max': '€35 max', '3 km': '3 km', 'Aucune catégorie pour l’instant.': 'No categories yet.', 'Les jours où tu es dispo pour sortir': 'The days you’re free to go out', 'Soirs de semaine jusqu’à': 'Weeknights until', 'Week-end jusqu’à': 'Weekends until', 'Garde au moins un jour de dispo': 'Keep at least one free day', 'Lun.': 'Mon', 'Mar.': 'Tue', 'Mer.': 'Wed', 'Jeu.': 'Thu', 'Ven.': 'Fri', 'Sam.': 'Sat', 'Dim.': 'Sun', 'Retirer de mes studios': 'Remove from my studios', 'Les réafficher': 'Show them again', 'Studios réaffichés': 'Studios shown again', '＋ Autre sport': '＋ Other sport', 'Mes sports': 'My sports', 'Nouveau sport': 'New sport', 'Décoche pour retirer': 'Untick to remove', 'Ajoute un sport qui n’est pas dans la liste : il apparaît en pastille et tu peux chercher des cours autour de n’importe quel lieu.': 'Add a sport that isn’t on the list: it shows up as a chip and you can look for classes around any place.', 'Escalade': 'Climbing', 'Natation': 'Swimming', 'Mode d’emploi': 'User guide', 'Revoir la fenêtre de bienvenue': 'Show the welcome window again', 'Ton radar de sorties : bons plans, agenda et envies au même endroit.': 'Your outings radar: deals, calendar and wishes in one place.', 'Connecte-toi avec Google': 'Sign in with Google', '(bouton en haut) : pas de mot de passe, tes réglages te suivent partout.': '(button at the top): no password, your settings follow you everywhere.', 'Connecte ton agenda': 'Connect your calendar', 'si tu veux : je ne propose que des sorties quand tu es libre et j’ajoute tes choix à ton agenda.': 'if you like: I only suggest outings when you’re free and add your picks to your calendar.', 'Réponds aux 10 questions': 'Answer the 10 questions', 'et choisis tes soirs dispo (Moi → Réglages → Rythme).': 'and pick your free evenings (Me → Settings → Pace).', 'Sur le Radar': 'On the Radar', ', fais défiler les bons plans, filtre-les et touche « J’y vais ».': ', scroll through the deals, filter them and tap “I’m going”.', 'Installe l’appli': 'Install the app', 'sur ton téléphone pour recevoir les alertes.': 'on your phone to get alerts.', 'Lire le mode d’emploi complet': 'Read the full user guide', '· toujours disponible dans Moi → Réglages.': '· always available in Me → Settings.', 'Ne plus afficher ce message': 'Don’t show this message again', 'C’est parti': 'Let’s go',
    'Planning': 'Plan', 'Découvrir': 'Discover', 'Sport': 'Sport', 'Moi': 'Me', 'Réglages': 'Settings', 'Aller au contenu': 'Skip to content', 'Sections': 'Sections',
    'Ta semaine, en mieux': 'Your week, upgraded',
    'Life Radar repère tes soirées libres, choisit ce qui compte pour toi et le pose dans ton agenda, budget compris.': 'Life Radar spots your free evenings, picks what matters to you and puts it in your calendar, budget included.',
    'Agenda : mode démo': 'Calendar: demo mode', 'En ligne': 'Online', 'Hors ligne': 'Offline', 'Données : sur cet appareil': 'Data: on this device',
    'Données : privées, synchronisées': 'Data: private, synced', 'Agenda : Google connecté': 'Calendar: Google connected', 'Agenda : connecté': 'Calendar: connected',
    'Se connecter avec Google': 'Sign in with Google', 'Reconnecter l’agenda (accès expiré)': 'Reconnect calendar (access expired)', 'Se déconnecter': 'Sign out',
    // Planning
    'Planning proposé': 'Suggested plan', 'Proposer mon planning': 'Plan my week', 'Apprends-moi tes goûts en 2 minutes': 'Teach me your tastes in 2 minutes',
    '10 questions rapides pour des propositions vraiment pour toi. Tu pourras tout modifier ou désactiver.': '10 quick questions for suggestions that really fit you. You can change or turn off everything later.',
    'Commencer': 'Start', 'Réserver le créneau': 'Book the slot', 'Réserver le cours': 'Book the class', 'J’aime': 'Like', "J'aime": 'Like', 'Pas pour moi': 'Not for me',
    'Pas pour ce soir': 'Not tonight', 'estimé': 'estimated', 'Gratuit': 'Free', 'gratuit': 'free', 'Libre dans ton agenda': 'Free in your calendar',
    'Réservé dans ton agenda': 'Booked in your calendar', 'En conflit avec ton agenda': 'Clashes with your calendar', 'Aperçu des 14 prochains jours': 'Next 14 days',
    'Arbitrages faits pour toi': 'Trade-offs made for you', 'Budget du mois': 'Monthly budget', 'Objectif de la semaine': 'Goal this week',
    'Pour inverser un choix, clique « Pas pour moi » sur l\'activité retenue puis relance le planning.': 'To reverse a choice, click “Not for me” on the selected activity, then re-run the plan.',
    'Pourquoi pas pour toi ?': 'Why not for you?', 'Trop cher': 'Too expensive', 'Trop loin': 'Too far', 'Pas le bon moment': 'Wrong time', 'Pas mon style': 'Not my style',
    'Déjà fait': 'Already done', 'Sans raison particulière': 'No particular reason', 'Ta réponse apprend à l’appli ce qu’il faut éviter, sans rien deviner d’autre.': 'Your answer teaches the app what to avoid, without guessing anything else.',
    'soirée déjà prise': 'evening already taken', 'activité proposée ou réservée': 'suggested or booked activity', 'Pas de réservation : juste un créneau bloqué.': 'No booking: just a blocked slot.',
    'Date unique : ne revient pas': 'One-off date: won’t come back', 'Dates à vérifier': 'Dates to check', 'prix à vérifier': 'price to check', 'Billets / infos': 'Tickets / info',
    'Sans réservation': 'No booking needed', 'Plus tard': 'Later', 'Rappel avant chaque activité': 'Reminder before each activity', 'Ton avis sur le prototype': 'Your feedback on the prototype',
    'Utiliserais-tu l\'appli chaque semaine ?': 'Would you use the app every week?', 'Oui': 'Yes', 'Non': 'No', 'Peut-être': 'Maybe', 'Facilité d\'usage (1 à 5)': 'Ease of use (1 to 5)',
    'Ce qui t\'a bloquée ou manqué': 'What blocked you or was missing', 'Envoyer': 'Send', 'Facultatif.': 'Optional.', 'Merci pour ton retour !': 'Thanks for your feedback!',
    'Un événement « journée entière » de 1 à 3 jours bloque la soirée': 'An all-day event of 1 to 3 days blocks the evening',
    // Découvrir
    'Agenda culturel': 'Culture', 'Bons plans': 'Deals', 'Adresses': 'Places', 'Tout': 'All', 'Concerts': 'Concerts', 'Expositions': 'Exhibitions', 'Musées': 'Museums',
    'Cinéma': 'Cinema', 'Ateliers et cours': 'Workshops & classes', 'Fêtes et soirées': 'Parties & nights out', 'Théâtre et stand-up': 'Theatre & stand-up',
    'Soirées et lives électro': 'Electronic nights & live sets', 'Restos et nouvelles adresses': 'Restaurants & new spots', 'Sport et sorties en plein air': 'Sport & outdoors',
    'Cours de sport': 'Sports classes', 'Concert': 'Concert', 'Expo': 'Exhibition', 'Fête': 'Party', 'Visite': 'Visit', 'Trouver un créneau': 'Find a slot', 'Ouvrir': 'Open',
    'Dans mon budget': 'Within my budget', 'Ce soir': 'Tonight', 'Dernière minute': 'Last minute', 'Aucun bon plan avec ces filtres.': 'No deals match these filters.',
    'Rien ne correspond. Retire un filtre.': 'Nothing matches. Remove a filter.', 'Catégorie': 'Category', 'Quand': 'When', 'Prix max': 'Max price',
    'M’alerter des nouveaux bons plans': 'Alert me about new deals', 'Partenariat à signer': 'Partnership to sign', 'Prêt : jeton organisateur à connecter': 'Ready: organiser token to connect',
    'Liens vers ugc.fr en attendant': 'Links to ugc.fr for now', 'Veille hebdo : pièces et films ajoutés à la bucket list': 'Weekly watch: plays and films added to the bucket list', 'Exemple : réservation possible une fois le flux partenaire ouvert': 'Example: booking possible once the partner feed is open',
    'Les flux réels arriveront avec les partenariats. Les offres ci-dessous sont des exemples fictifs pour tester les filtres et l’apprentissage.': 'Real feeds will come with partnerships. The offers below are fictional examples to test filters and learning.',
    'Sélection vérifiée de décembre 2026, triée selon tes centres d\'intérêt. Prix marqués « estimé » : à confirmer sur la billetterie.': 'Checked selection for December 2026, sorted by your interests. Prices marked “estimated”: confirm on the ticketing site.',
    'Sources': 'Sources', 'Plus que 2 places': 'Only 2 spots left', 'Plus que 3 places': 'Only 3 spots left', 'Plus que 4 places': 'Only 4 spots left', '−40 % et plus': '−40% and more',
    // Adresses — ma carte
    'Ma carte': 'My map', 'Explorer des lieux similaires': 'Explore similar places', 'Vue des adresses': 'Places view', 'Ta carte Mapstr': 'Your Mapstr map',
    'Aucune adresse': 'No places', 'Importer mon export Mapstr': 'Import my Mapstr export', 'Essayer avec des exemples': 'Try with examples',
    'Supprimer les adresses importées': 'Delete imported places',
    'Dans Mapstr, exporte ta carte en CSV, puis importe le fichier ici. Il est lu sur ton appareil : rien n’est envoyé ailleurs.': 'In Mapstr, export your map as CSV, then import the file here. It is read on your device: nothing is sent anywhere.',
    'Formats acceptés : CSV (export Mapstr), KML, GeoJSON. Synchronisation automatique possible seulement avec un partenariat Mapstr.': 'Accepted formats: CSV (Mapstr export), KML, GeoJSON. Automatic sync only possible with a Mapstr partnership.',
    'Ton contexte': 'Your context', 'Avec qui': 'With whom', 'Envie': 'Mood', 'Maintenant': 'Now', 'Déjeuner': 'Lunch', 'Afterwork': 'After work', 'Dîner': 'Dinner',
    'Après une sortie': 'After an outing', 'Seule': 'Alone', 'En date': 'On a date', 'Entre amis': 'With friends', 'En famille': 'With family', 'Pro': 'Work',
    'Peu importe': 'Any', 'À tester': 'To try', 'Valeur sûre': 'Safe bet', 'Autour de': 'Around', 'Budget': 'Budget', 'Tous': 'All', '€€ max': '€€ max', '€€€ max': '€€€ max',
    'Itinéraire': 'Directions', 'Dans tes « à tester »': 'In your “to try” list', 'Position inconnue': 'Unknown location', 'Paris centre': 'Central Paris',
    'Aucune adresse ne correspond à ce contexte.': 'No place matches this context.', 'Exemple': 'Example', 'Bar': 'Bar', 'Café': 'Café', 'Restaurant': 'Restaurant', 'Lieu': 'Place',
    // Explorer
    'Dis-moi ce que tu cherches': 'Tell me what you’re looking for', 'Ta recherche': 'Your search', 'Chercher': 'Search', 'Recherche…': 'Searching…', 'Effacer': 'Clear',
    'Ex. : rooftop pas cher pour un anniv vers Pigalle': 'E.g. cheap rooftop for a birthday near Pigalle', 'J’ai compris :': 'I understood:', 'Idées': 'Ideas',
    'Anniv à 10, pas cher, ouvert tard': 'Birthday for 10, cheap, open late', 'Date cosy dans un bar à cocktails': 'Cosy date in a cocktail bar',
    'Danser jusqu’au bout entre copines': 'Dance till late with the girls', 'Afterwork en terrasse': 'After work on a terrace', 'Karaoké pour un EVJF': 'Karaoke for a hen party',
    'Brunch végé le week-end': 'Veggie brunch at the weekend', 'Bar pour voir le match avec des potes': 'Bar to watch the game with friends', 'Guinguette au bord de l’eau': 'Riverside guinguette',
    'Vu sur TikTok ou Instagram ?': 'Seen on TikTok or Instagram?', 'Lien de la publication': 'Post link', 'Nom du lieu': 'Place name', 'Ex. : nom du bar': 'E.g. bar name', 'Ajouter': 'Add',
    'Colle le lien d’une vidéo ou d’un post : je repère le lieu, je le retrouve avec ses horaires, prix et avis, et je l’ajoute à ta liste.': 'Paste a video or post link: I spot the place, find its hours, prices and reviews, and add it to your list.',
    'Seuls les liens que tu partages sont lus, via les outils officiels de TikTok et Instagram. Le lien est enregistré de façon privée ; les autres ne voient qu’un compteur.': 'Only links you share are read, through TikTok and Instagram’s official tools. The link is stored privately; others only see a counter.',
    'Trouver des lieux dans ton style': 'Find places in your style', 'Tu aimes': 'You like', 'Type de lieu': 'Type of place', 'Pour toi': 'For you',
    'Ambiance (plusieurs choix possibles)': 'Vibe (pick several)', 'Pour quelle occasion': 'What’s the occasion', 'Plus de critères': 'More filters', 'Ou ailleurs': 'Or elsewhere',
    'Ville, quartier, métro…': 'City, area, metro…', '📍 Ma position actuelle': '📍 My current location', 'Ouvert maintenant': 'Open now', 'Chercher des lieux': 'Search places',
    'Les filtres s’appliquent aussi aux résultats déjà trouvés.': 'Filters also apply to results already found.', 'Voir plus de lieux': 'See more places', 'Chargement…': 'Loading…',
    'Choisis un type de lieu ou une ambiance, puis lance la recherche. Sans filtre, je pars des adresses de ta carte.': 'Pick a type of place or a vibe, then search. With no filter, I start from the places on your map.',
    'Aucun lieu ne coche ces filtres. Retire une ambiance ou élargis le budget.': 'No place matches these filters. Remove a vibe or widen the budget.',
    'Aucun lieu ne coche tout, voici les plus proches de ta demande': 'Nothing ticks every box; here are the closest matches',
    'Ils cochent une partie de ta demande': 'They match part of your request', 'Données lieux :': 'Place data:',
    'Horaires et avis': 'Hours and reviews', 'Menu et site': 'Menu & website', 'Google Maps': 'Google Maps', 'Garder': 'Keep', 'Dans ma liste': 'In my list', 'Noter': 'Rate',
    'Ouvert': 'Open', 'Fermé': 'Closed', 'Ouvert 24 h/24': 'Open 24/7', 'Horaires non communiqués': 'Hours not available', 'Pas encore noté sur Google': 'Not yet rated on Google',
    'Proche des adresses de ta carte': 'Similar to places on your map', 'Coche toutes tes envies': 'Ticks all your boxes', 'Proposé par Google pour ta recherche': 'Suggested by Google for your search',
    'Ta note': 'Your rating', 'L’ambiance, selon toi': 'The vibe, in your view', 'Ta note est privée ; seule la moyenne anonyme est affichée aux autres utilisateurs.': 'Your rating is private; only the anonymous average is shown to other users.',
    'Ces suggestions te ressemblent ?': 'Do these suggestions feel like you?', 'Oui, plutôt': 'Yes, mostly', 'Pas vraiment': 'Not really', 'Un mot sur ce qui manque (facultatif)': 'What’s missing? (optional)',
    'Paris (adresse d’exemple)': 'Paris (example address)', '— Avis d’exemple': '— Example review', 'Avis d’exemple': 'Example review', 'Sur Privateaser ?': 'On Privateaser?',
    // Catégories, ambiances, occasions, critères
    'Boîte de nuit': 'Nightclub', 'Soirée à thème': 'Theme night', 'Bar dansant': 'Dance bar', 'Bar à cocktails': 'Cocktail bar', 'Bar à vins': 'Wine bar', 'Bar à bières': 'Beer bar',
    'Rooftop': 'Rooftop', 'Karaoké': 'Karaoke', 'Concerts et live': 'Gigs & live music', 'Guinguette': 'Guinguette', 'Brunch et café': 'Brunch & café',
    'Avant (apéro, pré-soirée)': 'Pre-drinks', 'Boîte': 'Club', 'Ferme tard': 'Open late', 'Musique forte': 'Loud music', 'Ambiance chill': 'Chill vibe', 'Bon vivant': 'Good times', 'Pas cher': 'Cheap',
    'Anniversaire': 'Birthday', 'Entre filles / EVJF': 'Girls’ night / hen party', 'Grand groupe': 'Big group', 'Terrasse': 'Terrace', 'Options végé': 'Veggie options',
    'Réservable': 'Bookable', 'Chiens acceptés': 'Dogs allowed', 'Pour voir un match': 'To watch a game', 'Musique live': 'Live music',
    // Privateaser
    'Réserver pour un groupe': 'Book for a group', 'avec Privateaser': 'with Privateaser', 'Combien de personnes': 'How many people', 'Occasion': 'Occasion', 'Autre': 'Other',
    'Afterwork / pot': 'After work / leaving drinks', 'EVJF / entre filles': 'Hen party / girls’ night', 'Soirée entre amis': 'Night out with friends', 'Salle à louer': 'Venue hire',
    'Voir les lieux sur Privateaser': 'See places on Privateaser', 'Me rappeler de réserver': 'Remind me to book',
    'Anniv, afterwork, EVJF : trouve un bar, un resto ou une salle qui accepte ton groupe, avec réservation et annulation gratuites.': 'Birthday, after work, hen party: find a bar, restaurant or venue that takes your group, with free booking and cancellation.',
    'Privateaser s’ouvre dans un nouvel onglet avec l’occasion et le type de lieu déjà choisis ; il te restera la date et le nombre de personnes à indiquer là-bas. Sur chaque lieu ci-dessous, « Sur Privateaser ? » vérifie s’il y est.': 'Privateaser opens in a new tab with the occasion and type of place already set; you’ll enter the date and group size there. On each place below, “On Privateaser?” checks whether it’s listed.',
    // Sport
    'Discipline': 'Discipline', 'Boxe': 'Boxing', 'Yoga': 'Yoga', 'Pilates': 'Pilates', 'Fitness': 'Fitness', 'Running': 'Running',
    'Créneaux types relevés pour le prototype : confirme toujours l\'horaire sur le lien de réservation du studio.': 'Typical slots noted for the prototype: always confirm the time on the studio’s booking link.',
    'Réservation dans l’appli Urban Sports Club.': 'Booking in the Urban Sports Club app.', 'Réservation par téléphone ou en ligne.': 'Booking by phone or online.',
    // Moi / objectifs
    'Objectifs de vie': 'Life goals', 'Objectifs et bucket list': 'Goals & bucket list', 'Mon profil de goûts': 'My taste profile', 'Bucket list': 'Bucket list', '+ Bucket list': '+ Bucket list',
    'Modifier': 'Edit', 'Progression': 'Progress', 'Budget à définir': 'Budget to be set', 'budget à définir': 'budget to be set', 'Dans ta bucket list': 'In your bucket list',
    'Ce que Life Radar a compris de toi': 'What Life Radar has learned about you', 'Tes affinités par type de sortie': 'Your affinity by type of outing',
    'Selon tes réponses': 'From your answers', 'Aujourd’hui, avec tes réactions': 'Today, with your reactions', '↑ = appris de tes réactions récentes, pas seulement de tes réponses.': '↑ = learned from your recent reactions, not just your answers.',
    'Tendances du mois': 'Trends this month', 'Elles apparaîtront après quelques semaines de retours.': 'They will appear after a few weeks of feedback.', 'Tu évites': 'You avoid',
    'Rien pour l’instant.': 'Nothing yet.', 'Mes réponses': 'My answers', 'Refaire le questionnaire': 'Redo the questionnaire', 'Personnalisation': 'Personalisation',
    'Apprendre de mes réactions': 'Learn from my reactions', 'Mode découverte': 'Discovery mode', 'Une proposition hors de tes habitudes de temps en temps.': 'A suggestion outside your habits now and then.',
    'Désactivée : classement neutre par date, prix et urgence.': 'Off: neutral ranking by date, price and urgency.', 'En pause : tes réponses comptent, tes clics non.': 'Paused: your answers count, your clicks don’t.',
    'Effacer ce que l’appli a appris': 'Erase what the app has learned', 'Supprimer mes réponses': 'Delete my answers', 'Suivi de la bêta': 'Beta tracking',
    'Comment les propositions te conviennent, d’après tes retours.': 'How well suggestions fit you, based on your feedback.', 'propositions acceptées': 'suggestions accepted',
    'note moyenne après sortie': 'average rating after outing', 'Alertes bons plans': 'Deal alerts', 'Tes données': 'Your data', 'Copier mes données (JSON)': 'Copy my data (JSON)',
    'Réponses et apprentissages sont stockés dans ton espace privé, jamais partagés ni envoyés aux plateformes partenaires.': 'Answers and learning are stored in your private space, never shared or sent to partner platforms.',
    'Nouvelle envie': 'New wish', 'Priorité (1 à 5)': 'Priority (1 to 5)', 'Budget (€, vide = à définir)': 'Budget (€, empty = to be set)', 'Quand ?': 'When?', 'Un week-end': 'A weekend',
    'Un soir de semaine': 'A weeknight', 'Pas de créneau auto': 'No automatic slot', 'Durée (min)': 'Duration (min)', 'Mots-clés (relie l’envie à tes objectifs)': 'Keywords (link the wish to your goals)',
    'Supprimer cette envie': 'Delete this wish', 'Nouvel objectif': 'New goal', 'Modifier l’objectif': 'Edit goal', 'Objectif': 'Goal', 'Combien de fois': 'How many times', 'Par': 'Per',
    'semaine': 'week', 'mois': 'month', 'Mots-clés des activités qui comptent': 'Keywords of activities that count', 'Enregistrer': 'Save', 'Annuler': 'Cancel',
    // Questionnaire
    'Quelles sorties te donnent envie ?': 'Which outings appeal to you?', 'Choisis-en autant que tu veux.': 'Pick as many as you like.', 'Qu’est-ce que tu cherches surtout dans une sortie ?': 'What do you mostly look for in an outing?',
    'Deux réponses maximum.': 'Two answers max.', 'Découvrir quelque chose de nouveau': 'Discover something new', 'Me dépenser': 'Burn off energy', 'Voir du monde': 'See people',
    'Me détendre': 'Relax', 'Apprendre': 'Learn', 'Tes passions et hobbies ?': 'Your passions and hobbies?', 'Tape-les ou choisis : ils deviennent des mots-clés suivis.': 'Type or pick them: they become tracked keywords.',
    'Autre (séparé par des virgules)': 'Other (comma-separated)', 'Tu sors plutôt…': 'You usually go out…', 'Seul·e, ça ne me dérange pas': 'Alone, I don’t mind', 'À deux': 'As a pair',
    'En groupe': 'In a group', 'Quand es-tu disponible ?': 'When are you free?', 'Soirs de semaine': 'Weeknights', 'Week-end en journée': 'Weekend daytime', 'Week-end en soirée': 'Weekend evenings',
    'Pause déjeuner': 'Lunch break', 'Combien de sorties par semaine, idéalement ?': 'How many outings per week, ideally?', '1 ou 2': '1 or 2', '3 ou 4': '3 or 4', '5 et plus': '5 or more',
    'Ton budget habituel pour une sortie ?': 'Your usual budget per outing?', 'Gratuit avant tout': 'Free first', 'Moins de 15 €': 'Under €15', 'Moins de 35 €': 'Under €35', 'Moins de 70 €': 'Under €70',
    'Ça dépend, pas de limite fixe': 'It depends, no fixed limit', 'Jusqu’où es-tu prêt·e à aller ?': 'How far are you willing to go?', 'Près de chez moi (5 km)': 'Near home (5 km)',
    'Jusqu’à 15 km': 'Up to 15 km', 'Tout Paris et la proche banlieue': 'All of Paris and inner suburbs', 'Plutôt dernière minute ou réservé à l’avance ?': 'Last minute or booked ahead?',
    'À l’avance': 'Ahead', 'Quelque chose à éviter ?': 'Anything to avoid?', 'foule': 'crowds', 'très tard': 'very late', 'longs trajets': 'long journeys', 'Suivant': 'Next', 'Retour': 'Back',
    'Plus tard ': 'Later ', 'Tes réponses restent dans ton espace privé. Tu peux les modifier ou les effacer à tout moment dans Moi.': 'Your answers stay in your private space. You can edit or delete them any time in Me.',
    // Réglages
    'Tes disponibilités': 'Your availability', 'Soirs de semaine dès': 'Weeknights from', 'Week-end dès': 'Weekends from', 'Activités max / semaine': 'Max activities / week',
    'Séances de sport / semaine': 'Workouts / week', 'Budget loisirs / mois (€)': 'Leisure budget / month (€)', 'Max par sortie culture (€)': 'Max per cultural outing (€)',
    'Max par cours de sport (€)': 'Max per sports class (€)', 'Max par envie bucket list (€)': 'Max per bucket-list wish (€)', 'Lieu et distance': 'Location and distance',
    'Point de départ': 'Starting point', 'Distance max (km)': 'Max distance (km)', 'Horizon de planification': 'Planning horizon', 'Notifications': 'Notifications',
    'Activer les notifications': 'Enable notifications', 'La veille': 'The day before', '3 par jour max, jamais entre 22 h et 9 h.': '3 a day max, never between 10 pm and 9 am.',
    'Réinitialiser la démo': 'Reset demo', 'Contrôles': 'Controls', 'Rythme': 'Pace', 'Centres d\'intérêt (séparés par des virgules)': 'Interests (comma-separated)', 'Bloquer': 'Block',
    'Objectifs, bucket list et réservations sont enregistrés dans ton espace privé Claude (lisible par toi seule), avec une copie sur cet appareil pour le mode hors ligne. Ton agenda est lu directement chez Google avec ton autorisation : aucun mot de passe n\'est stocké, et l\'accès à l\'agenda expire au bout d\'une heure (il suffit de se reconnecter).': 'Goals, bucket list and bookings are saved in your private space (readable only by you), with a copy on this device for offline use. Your calendar is read directly from Google with your permission: no password is stored, and calendar access expires after an hour (just sign in again).',
    // Messages (toasts)
    '10 adresses d’exemple ajoutées': '10 example places added', 'Adresses importées supprimées de Life Radar': 'Imported places deleted from Life Radar',
    'Agenda injoignable : réservation gardée, synchro dès que possible': 'Calendar unreachable: booking kept, will sync when possible', 'Ajouté à ta bucket list': 'Added to your bucket list',
    'Bucket list mise à jour': 'Bucket list updated', 'Choisis d’abord la date de ta soirée': 'Pick the date of your evening first', 'Colle un lien https TikTok ou Instagram': 'Paste an https TikTok or Instagram link',
    'Connecte-toi avec Google pour importer un lien': 'Sign in with Google to import a link', 'Copie refusée par le navigateur': 'Copy blocked by the browser', 'Données copiées': 'Data copied',
    'Démo réinitialisée': 'Demo reset', 'Envie supprimée': 'Wish deleted', 'Hors ligne : ajout à l’agenda dès le retour du réseau': 'Offline: will add to calendar when back online',
    'Je cherche ta position…': 'Finding your location…', 'Je lis la publication…': 'Reading the post…', 'Masqué : je retiens que ce style te plaît moins': 'Hidden: I’ll remember you like this style less',
    'Merci, ta note affine tes prochaines propositions': 'Thanks, your rating refines future suggestions', 'Merci, ta note est prise en compte': 'Thanks, your rating has been saved',
    'Merci, ça m’aide à mieux viser': 'Thanks, that helps me aim better', 'Notifications indisponibles ici : les rappels Google Agenda restent actifs': 'Notifications unavailable here: Google Calendar reminders still work',
    'Noté : je t’en proposerai plus comme ça': 'Noted: I’ll suggest more like this', 'Objectif enregistré': 'Goal saved', 'Position refusée : choisis un lieu ou tape une ville': 'Location denied: choose a place or type a city',
    'Position trouvée : je cherche autour de toi': 'Location found: searching around you', 'Réglages enregistrés, planning recalculé': 'Settings saved, plan recalculated',
    'Réponses et apprentissage supprimés': 'Answers and learning deleted', 'Ta position n’est pas disponible sur cet appareil': 'Location isn’t available on this device',
    'Tout ce que l’appli avait appris est effacé': 'Everything the app had learned is erased', 'Gardé dans ta liste': 'Kept in your list', 'Retiré de ta liste': 'Removed from your list',
    'Retiré de Life Radar (pense à le supprimer de ton agenda Google)': 'Removed from Life Radar (remember to delete it from Google Calendar)',
    'Noté (apprentissage désactivé)': 'Noted (learning off)', 'Personnalisation activée': 'Personalisation on', 'Personnalisation désactivée : classement neutre': 'Personalisation off: neutral ranking',
    'Apprentissage activé': 'Learning on', 'Apprentissage en pause : rien de nouveau n’est retenu': 'Learning paused: nothing new is kept', 'Mode découverte activé': 'Discovery mode on',
    'Mode découverte désactivé': 'Discovery mode off', 'Alertes bons plans activées': 'Deal alerts on', 'Alertes bons plans coupées': 'Deal alerts off',
    'Écarté : je propose autre chose': 'Dismissed: suggesting something else', 'Noté, déjà fait : masqué': 'Noted, already done: hidden', 'Aucun créneau compatible': 'No compatible slot',
    'La recherche Google n’est pas encore activée': 'Google search isn’t enabled yet', 'Impossible de lire ce lien': 'Couldn’t read this link',
    'Limite de recherches atteinte (gratuité préservée)': 'Search limit reached (keeping it free)', 'La légende ne cite pas le lieu : tape son nom': 'The caption doesn’t name the place: type its name',
    'Mode hors connexion : voici des exemples.': 'Offline mode: here are examples.', 'Connecte-toi avec Google pour chercher de vrais lieux : voici des exemples.': 'Sign in with Google to search real places: here are examples.',
    'Recherche indisponible : voici des exemples.': 'Search unavailable: here are examples.', 'Recherche indisponible pour le moment : voici des exemples.': 'Search unavailable for now: here are examples.',
    'La recherche Google n’est pas encore activée : voici des exemples.': 'Google search isn’t enabled yet: here are examples.',
    'Limite de recherches atteinte (40 par jour, 900 par mois pour rester gratuit) : voici des exemples en attendant.': 'Search limit reached (40 a day, 900 a month to stay free): here are examples meanwhile.',
    'Budget loisirs utilisé': 'Leisure budget used', 'Cinéma proche de chez toi': 'Cinema near you', 'Découvrir autour de toi': 'Discover around you',
    'Expo, électro, Orsay, cinéma…': 'Exhibitions, electronic, Orsay, cinema…', 'Réserver': 'Book', 'Type d\'activité': 'Activity type', 'À deux pas de chez toi.': 'Close to home.',
    'À préciser': 'To be confirmed', 'lié à une activité du catalogue': 'linked to a catalogue activity', 'à caser un week-end': 'to fit in at a weekend', 'à caser un soir': 'to fit in on an evening',
    'Exemple — ': 'Example — ',
    'Merci pour l’accueil': 'Thanks', 'Profil enregistré.': 'Profile saved.',
    // Personnaliser, Explorer (Sorties) et Radar, version décembre 2026
    'Personnaliser': 'Customise', 'Tout ce qui règle ce que tu vois et ce que tu reçois, au même endroit. Les changements s’appliquent tout de suite.': 'Everything that shapes what you see and what you receive, in one place. Changes apply right away.',
    'Mon apparence': 'My look', 'Thème': 'Theme', 'Auto': 'Auto', 'Clair': 'Light', 'Sombre': 'Dark', 'Couleur': 'Colour', 'Taille du texte': 'Text size',
    'Petite': 'Small', 'Normale': 'Normal', 'Grande': 'Large', 'Très grande': 'Extra large', 'Affichage des cartes': 'Card layout', 'Confort': 'Comfortable', 'Compact': 'Compact',
    'À l’ouverture': 'On opening', 'Mon accueil': 'My home screen', 'Coche les rangées à afficher et range-les dans l’ordre qui te convient.': 'Tick the rows to show and put them in the order you like.',
    'Mes sources': 'My sources', 'Connecte-toi pour voir tes sources.': 'Sign in to see your sources.', 'Créateurs suivis (Instagram, TikTok) : leurs recos arrivent le dimanche.': 'Creators you follow (Instagram, TikTok): their picks arrive on Sundays.',
    'Suivre': 'Follow', 'Mes thèmes': 'My themes', 'Dose chaque type de sortie. S’ajoute à ce que l’appli a appris de toi, et compte aussi pour les alertes.': 'Dial each type of outing up or down. Adds to what the app has learned about you, and also counts for alerts.',
    'Beaucoup moins': 'Much less', 'Moins': 'Less', 'Normal': 'Normal', 'Plus': 'More', 'Beaucoup plus': 'Much more',
    'Ne jamais me montrer (mots dans le titre ou le type)': 'Never show me (words in the title or type)', 'Bannir': 'Hide', 'Aucune': 'None',
    'Nombre maximum par jour': 'Maximum per day', 'Silence à partir de': 'Quiet from', 'jusqu’à': 'until', 'Ce que je veux recevoir': 'What I want to receive',
    'Les alertes « pour toi » suivent toujours tes goûts ; ces cases ajoutent ou retirent des familles d’alertes.': '“For you” alerts always follow your tastes; these boxes add or remove types of alerts.',
    'Recos des créateurs suivis': 'Picks from creators I follow', 'Mes mots-clés': 'My keywords', 'Gratuit près de chez moi': 'Free near me', 'Récap du dimanche soir': 'Sunday evening recap',
    'Vu chez les créateurs': 'From creators', 'Mes alertes (mots-clés)': 'My alerts (keywords)', 'Ton bilan du mois': 'Your month in review',
    'Normal ': 'Normal', 'Petit budget': 'Small budget', 'À deux': 'For two', 'Semaine chargée': 'Busy week', 'Découverte': 'Discovery',
    'Gratuit ou 10 € maximum': 'Free or €10 max', 'Spectacles, concerts, soirées, tables': 'Shows, concerts, nights out, restaurants', 'Près de chez toi, sans engagement': 'Close to home, no commitment', 'Ce que tu ne vois jamais d’habitude': 'What you never usually see',
    'Mode de sortie': 'Outing mode', 'Outremer': 'Ultramarine', 'Mandarine': 'Tangerine', 'Vert': 'Green', 'Framboise': 'Raspberry', 'Violet': 'Violet', 'Encre': 'Ink',
    'Sorties': 'Outings', 'Rechercher une sortie': 'Search for an outing', 'Expo, électro, Orsay, un artiste, une salle…': 'Exhibition, electro, Orsay, an artist, a venue…',
    'Tout ce qui se passe, à chercher et filtrer. Ta sélection personnelle est sur le Radar.': 'Everything that’s on, to search and filter. Your personal picks are on the Radar.',
    '7 prochains jours': 'Next 7 days', '10 € max': '€10 max', 'Recos des créateurs': 'Creators’ picks', 'Se termine bientôt': 'Ending soon', 'Toutes les sorties': 'All outings',
    'Effacer les filtres': 'Clear filters', 'Aucune sortie avec ces filtres.': 'No outings match these filters.', 'Filtres': 'Filters', 'Vue': 'View', 'Voir tout': 'See all',
    'Chercher une autre sortie': 'Find another outing', 'Connecte-toi pour voir les vrais bons plans. En attendant, une partie des sorties ci-dessous sont des exemples fictifs.': 'Sign in to see real deals. Until then, some of the outings below are fictional examples.',
    'Sélection Life Radar': 'Life Radar picks', 'Aucune alerte pour l’instant.': 'No alerts yet.', 'Un artiste, une salle, un genre : je te préviens dès qu’un bon plan les mentionne.': 'An artist, a venue, a genre: I’ll tell you as soon as a deal mentions them.',
    'Ex. Anyma, Comédie-Française, techno': 'E.g. Anyma, Comédie-Française, techno', 'Ex. conférence, brocante, opéra': 'E.g. talk, flea market, opera', 'Nom du compte, ex. theacultureparis': 'Account name, e.g. theacultureparis',
    'Life Radar repère les bons plans qui te ressemblent, au bon moment, et les pose dans ton agenda, budget compris.': 'Life Radar spots the deals that suit you, at the right time, and puts them in your calendar, budget included.',
    'Passer l’interface en français': 'Passer l’interface en français', 'Vivre un live électro par mois': 'See a live electro set every month', 'Voir une expo par mois': 'See an exhibition every month',
    'Que Faire à Paris': 'Que Faire à Paris', 'Prix à vérifier': 'Price to check', 'En ce moment': 'On now', 'Réserver': 'Book',
    'En savoir +': 'Learn more', 'Moins de détails': 'Less detail', 'Supprimer': 'Delete', 'Aujourd’hui': 'Today', 'Demain': 'Tomorrow', 'En ce moment : expos, lieux, festivals': 'On now: exhibitions, venues, festivals', 'Infos': 'Info', 'jusqu’au': 'until', 'en ce moment': 'on now',
    'L’agenda de la ville, jour par jour : tout ce qui se passe, à chercher et filtrer. Ta sélection personnelle est sur le Radar.': 'The city’s calendar, day by day: everything that’s on, to search and filter. Your personal picks are on the Radar.',
    'Mes objectifs': 'My goals', 'Le Radar te propose des sorties qui les font avancer, et le planning les cale dans ton agenda.': 'The Radar suggests outings that move them forward, and the planner fits them into your calendar.',
    'Aucun objectif pour l’instant.': 'No goals yet.', 'Idées': 'Ideas', 'Nouvel objectif': 'New goal', 'Modifier l’objectif': 'Edit goal', 'Objectif': 'Goal', 'Ex. Voir une expo par mois': 'E.g. See an exhibition every month',
    'Combien de fois': 'How many times', 'Par': 'Per', 'semaine': 'week', 'mois': 'month', 'Importance': 'Importance', 'Essentiel': 'Essential', 'Important': 'Important', 'Si j’ai le temps': 'If I have time', 'Bonus': 'Bonus',
    'Ce qui compte pour cet objectif': 'What counts towards this goal', 'Expos et musées': 'Exhibitions and museums', 'Théâtre et humour': 'Theatre and comedy', 'Électro': 'Electro', 'Restos et bars': 'Restaurants and bars', 'Soirées': 'Nights out', 'Ateliers': 'Workshops',
    'Autres mots-clés (facultatif)': 'Other keywords (optional)', 'Ex. jazz, Comédie-Française': 'E.g. jazz, Comédie-Française', 'Choisis au moins un type de sortie': 'Pick at least one type of outing', 'Objectif enregistré': 'Goal saved',
    'Une pièce de théâtre par mois': 'A play every month', 'Un concert par mois': 'A concert every month', 'Du sport 2 fois par semaine': 'Exercise twice a week', 'Tester un nouveau resto par mois': 'Try a new restaurant every month',
    'Une sortie gratuite par semaine': 'A free outing every week', 'Aller au cinéma 2 fois par mois': 'Go to the cinema twice a month', 'Enregistrer': 'Save', 'Annuler': 'Cancel', 'Modifier': 'Edit',
    'Théâtre': 'Theatre', 'Rencontre': 'Talk', 'Soirée': 'Night out', 'Sortie': 'Outing', 'Humour': 'Comedy', 'Danse': 'Dance', 'Spectacle': 'Show', 'Cinéma': 'Cinema', 'Fête': 'Party', 'Balade': 'Walk', 'Gourmand': 'Food', 'Visite': 'Visit', 'Atelier': 'Workshop', 'Marché': 'Market', 'Expo': 'Exhibition',
    'Où veux-tu faire du sport ?': 'Where do you want to exercise?', 'Lieu': 'Place', 'Adresse, quartier, ville, métro…': 'Address, neighbourhood, town, metro…', 'Chercher des cours': 'Find classes', 'Recherche…': 'Searching…',
    'Autour de moi': 'Around me', 'Près de chez moi': 'Near home', 'Horaires': 'Timetable', 'Ajouté': 'Added', 'Mes lieux de sport': 'My sports places', 'Studios près de chez toi': 'Studios near you', 'Mes studios habituels, près de chez moi': 'My usual studios, near home',
    'Tape ton quartier, ta ville ou l’adresse du bureau, ou touche « Autour de moi », pour trouver des cours.': 'Type your neighbourhood, your town or your work address, or tap “Around me”, to find classes.',
    'Par défaut, les studios proposés sont près de chez toi. Tape un autre lieu (le bureau, un quartier, une ville) pour chercher des cours ailleurs.': 'By default, suggested studios are near home. Type another place (work, a neighbourhood, a town) to find classes elsewhere.',
    'Aucun cours trouvé ici : essaie un lieu plus large ou une autre discipline.': 'No classes found here: try a wider area or another discipline.', 'Tape un lieu : adresse, quartier, ville ou métro': 'Type a place: address, neighbourhood, town or metro',
    'Connecte-toi avec Google pour chercher de vrais cours autour de ce lieu.': 'Sign in with Google to find real classes around this place.', 'Recherche indisponible pour le moment.': 'Search unavailable right now.', 'Limite de recherches du jour atteinte : réessaie demain.': 'Daily search limit reached: try again tomorrow.',
    'Localisation refusée : tape un lieu': 'Location denied: type a place', 'Localisation indisponible sur cet appareil': 'Location unavailable on this device',
    'Bienvenue sur Life Radar': 'Welcome to Life Radar', 'Ton adresse sert seulement à calculer les distances et à choisir les bons plans près de chez toi. Elle reste dans ton compte.': 'Your address is only used to work out distances and pick deals near you. It stays in your account.',
    'Ton adresse ou ta ville': 'Your address or town', 'Ex. 12 rue de la Paix, Paris ou Lyon 3e': 'E.g. 12 rue de la Paix, Paris or Lyon 3e',
    'Ensuite, choisis tes objectifs dans Moi → Personnaliser, et les créateurs dont tu veux les recos.': 'Next, pick your goals in Me → Customise, and the creators whose picks you want.',
    'Connecter mon agenda (facultatif)': 'Connect my calendar (optional)', 'Reconnecter l’agenda (accès expiré)': 'Reconnect calendar (access expired)', 'Agenda : non connecté': 'Calendar: not connected',
    'Déconnecter mon agenda': 'Disconnect my calendar', 'Agenda déconnecté : Life Radar ne le lira plus': 'Calendar disconnected: Life Radar will no longer read it', 'Supprimer mon compte': 'Delete my account',
    'Politique de confidentialité': 'Privacy policy', 'Conditions d’utilisation': 'Terms of use', 'conditions d’utilisation': 'terms of use', 'politique de confidentialité': 'privacy policy',
    'Tes réglages, objectifs, envies et réservations sont enregistrés dans ton compte Life Radar (serveurs en Europe, lisibles par toi seule), avec une copie sur cet appareil pour le mode hors ligne. Si tu connectes ton agenda Google, il est lu directement chez Google depuis ton appareil et n’est jamais copié sur nos serveurs.': 'Your settings, goals, wishes and bookings are stored in your Life Radar account (servers in Europe, readable only by you), with a copy on this device for offline use. If you connect your Google Calendar, it is read directly from Google on your device and never copied to our servers.',
    'Pour confirmer, écris SUPPRIMER': 'To confirm, type SUPPRIMER', 'Écris SUPPRIMER pour confirmer': 'Type SUPPRIMER to confirm', 'Connecte-toi pour supprimer ton compte': 'Sign in to delete your account',
    'Ton compte et toutes tes données Life Radar (réglages, objectifs, envies, réservations, alertes, statistiques) seront effacés définitivement. Les événements déjà ajoutés à ton agenda Google y restent.': 'Your account and all your Life Radar data (settings, goals, wishes, bookings, alerts, stats) will be permanently deleted. Events already added to your Google Calendar stay there.',
    'Suppression impossible pour le moment : réessaie plus tard': 'Deletion not possible right now: try again later', 'Ton compte et tes données ont été supprimés': 'Your account and data have been deleted',
    'En continuant, tu acceptes les': 'By continuing, you accept the', '. Tes données :': '. Your data:', 'Tes données :': 'Your data:', 'Tes données': 'Your data', 'Se déconnecter': 'Sign out',
    "Exemples fictifs : connecte-toi pour voir les vrais bons plans du moment.": "Fictional examples: sign in to see the real deals right now.",
    "semaine déjà pleine": "week already full",
    "une activité déjà prévue ce jour-là": "an activity is already planned that day",
    "objectif sport de la semaine atteint": "weekly sport goal reached",
    "budget du mois dépassé": "monthly budget exceeded",
    "créneau déjà pris dans ton agenda": "slot already taken in your calendar",
    "pas de créneau libre aux heures d’ouverture": "no free slot during opening hours",
    "Où es-tu ?": "Where are you?",
    "Tes bons plans dépendent de ta ville, et les distances de ta position. Ta position reste dans ton compte.": "Your deals depend on your city, and distances on your location. Your location stays in your account.",
    "📍 Utiliser ma position": "📍 Use my location",
    "Changer de ville": "Change city",
    "OK": "OK",
    "Ma position": "My location",
    "Recherche de ta position…": "Finding your location…",
    "Pas encore de bons plans près de toi : choisis la ville la plus proche": "No deals near you yet: pick the closest city",
    "Position refusée : choisis ta ville dans la liste": "Location denied: pick your city from the list",
    "Localisation indisponible sur cet appareil": "Location unavailable on this device",
    "Humour, stand-up": "Comedy, stand-up",
    "Galerie, expo": "Gallery, exhibition",
    "Opéra, salle de concert": "Opera, concert hall",
  };

  const DAYS = {'lun.': 'Mon', 'mar.': 'Tue', 'mer.': 'Wed', 'jeu.': 'Thu', 'ven.': 'Fri', 'sam.': 'Sat', 'dim.': 'Sun'};
  const DAYS_L = {lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday'};
  const MON = {'janv.': 'Jan', 'févr.': 'Feb', 'mars': 'Mar', 'avr.': 'Apr', 'mai': 'May', 'juin': 'Jun', 'juil.': 'Jul', 'août': 'Aug', 'sept.': 'Sep', 'oct.': 'Oct', 'nov.': 'Nov', 'déc.': 'Dec',
    janvier: 'January', février: 'February', avril: 'April', juillet: 'July', septembre: 'September', octobre: 'October', novembre: 'November', décembre: 'December'};
  const tr = s => D[s] ?? null;
  const HAB = {'la pause déjeuner': 'lunch breaks', 'le week-end en journée': 'weekend daytime', 'le week-end en soirée': 'weekend evenings', 'les soirs de semaine': 'weeknights',
    'les longs trajets': 'long journeys', 'les prix moyens (15 à 35 €)': 'mid prices (€15 to €35)', 'les sorties à 35-70 €': 'outings at €35–70', 'les sorties à plus de 70 €': 'outings over €70',
    'ce qui est près de chez toi': 'things near home', 'les plans de dernière minute': 'last-minute plans', 'les sorties gratuites': 'free outings', 'les sorties à petit prix': 'cheap outings',
    'les plans réservés à l’avance': 'plans booked ahead', 'la foule': 'crowds', 'les sorties très tard': 'very late outings'};
  const hab = x => HAB[x] || tr(x) || x;

  const num = s => s.replace(/(\d),(\d)/g, '$1.$2');
  // Phrases avec des parties variables
  const P = [
    [/^♥ Mes favoris(?: \((\d+)\))?$/, m => `♥ My favourites${m[1] ? ' (' + m[1] + ')' : ''}`], [/^Rien à moins de (\d+) km : élargis le rayon\.$/, m => `Nothing within ${m[1]} km: widen the radius.`],
    [/^(\d+) sorties? à moins de (\d+) km de (.+), par date$/, m => `${m[1]} outing${m[1] > 1 ? 's' : ''} within ${m[2]} km of ${m[3]}, by date`], [/^à ([\d,]+ (?:m|km)) de (.+)$/, m => `${m[1].replace(',', '.')} from ${m[2]}`],
    [/^« (.+) » revient dans tes propositions$/, m => `“${m[1]}” is back in your suggestions`], [/^Remettre (.+)$/, m => `Restore ${m[1]}`],
    [/^Position trouvée : bons plans de (.+)$/, m => `Location found: deals for ${m[1]}`],
    [/^Modifier : (.+)$/, m => `Edit: ${tr(m[1]) ?? m[1]}`],
    [/^(\d+) bons plans$/, m => `${m[1]} deal${m[1] === '1' ? '' : 's'}`],
    [/^sorties choisies sur le Radar, dont (\d+) gratuites$/, m => `outings chosen on the Radar, ${m[1]} of them free`],
    [/^écarté : (.+?)(?: \(en concurrence avec (.+)\))?\.$/, m => `dismissed: ${tr(m[1]) ?? m[1]}${m[2] ? ` (competing with ${m[2]})` : ''}.`],
    [/^\+ @(\S+) \(théâtre, cinéma\)$/, m => `+ @${m[1]} (theatre, cinema)`],
    [/^Distances calculées depuis (.+)$/, m => `Distances worked out from ${m[1]}`],
    [/^jusqu’au (\d{1,2}) (janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)\.?$/, m => `until ${m[1]} ${{janv:'Jan',févr:'Feb',mars:'Mar',avr:'Apr',mai:'May',juin:'Jun',juil:'Jul',août:'Aug',sept:'Sep',oct:'Oct',nov:'Nov',déc:'Dec'}[m[2]]}`],
    [/^Cours de (.+) autour de (.+)\. Choisis une discipline ci-dessus puis lance la recherche\.$/, m => `${m[1] === 'sport' ? 'Classes' : m[1][0].toUpperCase() + m[1].slice(1) + ' classes'} around ${m[2]}. Pick a discipline above, then search.`],
    [/^Ajouté à tes lieux de sport : (.+)$/, m => `Added to your sports places: ${m[1]}`],
    [/^Lieu « (.+) » introuvable : essaie avec la ville ou le code postal\.$/, m => `Place “${m[1]}” not found: try with the town or postcode.`],
    [/^Retirer (.+)$/, m => `Remove ${m[1]}`],
    [/^(\d{1,2})h(\d{2})$/, m => `${m[1].padStart(2, '0')}:${m[2]}`],
    [/^reco (.+)$/, m => `pick by ${m[1]}`],
    [/^(\d+(?:[.,]\d+)?) km$/, m => `${m[1]} km`],
    [/^(\d{1,2}) (janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)\.?$/, m => `${m[1]} ${{janv:'Jan',févr:'Feb',mars:'Mar',avr:'Apr',mai:'May',juin:'Jun',juil:'Jul',août:'Aug',sept:'Sep',oct:'Oct',nov:'Nov',déc:'Dec'}[m[2]]}`],
    [/^(\d+) sorties?, par date$/, m => `${m[1]} outing${m[1] > 1 ? 's' : ''}, by date`],
    [/^(\d+) \/ (\d+) (cette semaine|ce mois-ci)$/, m => `${m[1]} / ${m[2]} ${m[3] === 'cette semaine' ? 'this week' : 'this month'}`],
    [/^\+ (.+)$/, m => tr(m[1]) ? `+ ${tr(m[1])}` : null],
    [/^(Objectif ajouté|Objectif retiré) : (.+)$/, m => `${m[1] === 'Objectif ajouté' ? 'Goal added' : 'Goal removed'}: ${tr(m[2]) ?? m[2]}`],
    [/^(Modifier|Supprimer) (.+)$/, m => `${m[1] === 'Modifier' ? 'Edit' : 'Delete'} ${tr(m[2]) ?? m[2]}`],
    [/^Pas pour moi : (.+)$/, m => `Not for me: ${m[1]}`],
    [/^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche) (\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)$/, m => `${{Lundi:'Monday',Mardi:'Tuesday',Mercredi:'Wednesday',Jeudi:'Thursday',Vendredi:'Friday',Samedi:'Saturday',Dimanche:'Sunday'}[m[1]]} ${m[2]} ${{janvier:'January',février:'February',mars:'March',avril:'April',mai:'May',juin:'June',juillet:'July',août:'August',septembre:'September',octobre:'October',novembre:'November',décembre:'December'}[m[3]]}`],
    [/^Source : (.+?)( · exemple fictif)?$/, m => `Source: ${tr(m[1]) ?? m[1]}${m[2] ? ' · fictional example' : ''}`],
    [/^Jusqu’au (\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)$/, m => `Until ${m[1]} ${{janvier:'January',février:'February',mars:'March',avril:'April',mai:'May',juin:'June',juillet:'July',août:'August',septembre:'September',octobre:'October',novembre:'November',décembre:'December'}[m[2]]}`],
    [/^(\d+) bons plans cette semaine$/, m => `${m[1]} deals this week`],
    [/^(\d+) sorties?, classées selon tes goûts$/, m => `${m[1]} outing${m[1] > 1 ? 's' : ''}, ranked by your tastes`],
    [/^Il te restera (\d+) € de budget ce mois-ci$/, m => `You’ll have €${m[1]} of budget left this month`],
    [/^Dépasse ton budget restant \((\d+) €\)$/, m => `Over your remaining budget (€${m[1]})`],
    [/^Dont (\d+) dans ton rayon de (\d+) km et ton budget\. Fais défiler chaque rangée vers la gauche pour voir la suite\.$/, m => `${m[1]} of them within your ${m[2]} km radius and budget. Swipe each row left to see more.`],
    [/^Une alerte quand un bon plan colle à tes goûts : (\d+) par jour maximum, jamais entre (\d+) h et (\d+) h\.$/, m => `An alert when a deal matches your tastes: ${m[1]} a day at most, never between ${m[2]}:00 and ${m[3]}:00.`],
    [/^Recommandé par (.+)$/, m => `Recommended by ${m[1]}`],
    [/^Afficher (\d+) de plus$/, m => `Show ${m[1]} more`],
    [/^(Afficher|Monter|Descendre) (.+)$/, m => `${{Afficher: 'Show', Monter: 'Move up', Descendre: 'Move down'}[m[1]]} ${tr(m[2]) ?? m[2]}`],
    [/^Source (.+)$/, m => `Source ${m[1]}`],
    [/^Question (\d+) sur (\d+)$/, (m) => `Question ${m[1]} of ${m[2]}`],
    [/^Pertinence (\d+) sur 100$/, m => `Relevance ${m[1]} out of 100`],
    [/^Correspondance (\d+) sur 100$/, m => `Match ${m[1]} out of 100`],
    [/^Pourquoi ce choix \? \((\d+)\/100\)$/, m => `Why this pick? (${m[1]}/100)`],
    [/^(\d+) créneaux? proposés?$/, m => `${m[1]} slot${m[1] > 1 ? 's' : ''} suggested`],
    [/^Tout réserver \((\d+)\)$/, m => `Book all (${m[1]})`],
    [/^(\d+) min de trajet$/, m => `${m[1]} min journey`],
    [/^\(([\d\s ]+) avis Google\)$/, m => `(${m[1].replace(/\s| /g, ',')} Google reviews)`],
    [/^Très bien noté \(([\d,]+) sur (\d+) avis\)$/, m => `Highly rated (${num(m[1])} from ${m[2]} reviews)`],
    [/^Noté ([\d,]+) par (\d+) utilisateurs? Life Radar$/, m => `Rated ${num(m[1])} by ${m[2]} Life Radar user${m[2] > 1 ? 's' : ''}`],
    [/^Vu (\d+) fois sur TikTok ou Instagram par la communauté$/, m => `Seen ${m[1]} times on TikTok or Instagram by the community`],
    [/^Vu (\d+)× sur TikTok\/Insta$/, m => `Seen ${m[1]}× on TikTok/Insta`],
    [/^Coche (\d+) envies? sur (\d+)$/, m => `Ticks ${m[1]} of ${m[2]} boxes`],
    [/^(\d+) lieux? · classés selon tes goûts, leur popularité et la distance$/, m => `${m[1]} place${m[1] > 1 ? 's' : ''} · ranked by your taste, popularity and distance`],
    [/^(\d+) lieux? gardés?$/, m => `${m[1]} saved place${m[1] > 1 ? 's' : ''}`],
    [/^Ferme vers (\d+) h(\d*)$/, m => `Closes around ${m[1].padStart(2, '0')}:${(m[2] || '00').padStart(2, '0')}`],
    [/^Tous les jours : (\d+) h – (\d+) h$/, m => `Every day: ${m[1]}:00 – ${m[2]}:00`],
    [/^À ([\d.,]+ (?:m|km)) de chez toi$/, m => `${num(m[1])} from home`],
    [/^À ([\d.,]+ (?:m|km)) du lieu de ta sortie$/, m => `${num(m[1])} from your outing`],
    [/^À ([\d.,]+ (?:m|km)) de (.+)$/, m => `${num(m[1])} from ${m[2]}`],
    [/^À ([\d.,]+ (?:m|km))$/, m => num(m[1]) + ' away'],
    [/^Ma note : (\d) ★$/, m => `My rating: ${m[1]} ★`],
    [/^Noter (.+)$/, m => `Rate ${m[1]}`],
    [/^Modifier : (.+)$/, m => `Edit: ${translate(m[1])}`],
    [/^Modifier (.+)$/, m => `Edit ${m[1]}`],
    [/^J'aime : plus de propositions comme (.+)$/, m => `Like: more suggestions like ${m[1]}`],
    [/^Fait avancer « (.+) »$/, m => `Moves forward “${tr(m[1]) ?? m[1]}”`],
    [/^Tu aimes « (.+) »$/, m => `You like “${m[1]}”`],
    [/^Tu aimes : (.+)$/, m => `You like: ${m[1].split(', ').map(x => tr(x) || x).join(', ')}`],
    [/^Tu aimes (.+)$/, m => `You like ${hab(m[1])}`],
    [/^Bémol : d’habitude tu évites (.+)$/, m => `Caveat: you usually avoid ${hab(m[1])}`],
    [/^Bien (entre amis|en date|seule|en famille|pro) : (.+)$/, m => `Good ${({'entre amis': 'with friends', 'en date': 'for a date', seule: 'alone', 'en famille': 'with family', pro: 'for work'})[m[1]]}: ${m[2]}`],
    [/^(Bar|Café|Restaurant|Lieu), idéal pour (.+)$/, m => `${tr(m[1])}, ideal for ${({'déjeuner': 'lunch', 'dîner': 'dinner', 'afterwork': 'after work', 'après une sortie': 'after an outing', 'maintenant': 'now'})[m[2]] || m[2]}`],
    [/^(\d+) adresses?( \(dont exemples\))?$/, m => `${m[1]} place${m[1] > 1 ? 's' : ''}${m[2] ? ' (incl. examples)' : ''}`],
    [/^(\d+) adresses de ta carte à deux pas$/, m => `${m[1]} places from your map nearby`],
    [/^(\d+) soirées sans rien de prévu sur les (\d+) prochains jours\.$/, m => `${m[1]} evenings with nothing planned in the next ${m[2]} days.`],
    [/^(\d+) \/ (\d+) (ce mois|cette semaine)$/, m => `${m[1]} / ${m[2]} ${m[3] === 'ce mois' ? 'this month' : 'this week'}`],
    [/^(\d+) \/ (\d+) séances réservées$/, m => `${m[1]} / ${m[2]} workouts booked`],
    [/^(\d+) jours$/, m => `${m[1]} days`], [/^(\d+) h avant$/, m => `${m[1]} h before`],
    [/^Jusqu'au (\d+) (\S+)$/, m => `Until ${MON[m[2]] || m[2]} ${m[1]}`],
    [/^Sortie le (\d+) (\S+)\.$/, m => `Out on ${MON[m[2]] || m[2]} ${m[1]}.`],
    [/^Basé sur un agenda (de démonstration|Google) sur (\d+) jours, (\d+) activités max par semaine, budget (\d+) €\/mois\.$/, m => `Based on ${m[1] === 'Google' ? 'your Google calendar' : 'a demo calendar'} over ${m[2]} days, ${m[3]} activities max per week, budget €${m[4]}/month.`],
    [/^Réservé ce mois : (\d+) €\. Si tu valides tout le planning : \+(\d+) €, il te resterait (-?\d+) €\.$/, m => `Booked this month: €${m[1]}. If you accept the whole plan: +€${m[2]}, you’d have €${m[3]} left.`],
    [/^(.+) : (\d+) selon tes réponses, (\d+) aujourd'hui, sur 100$/, m => `${tr(m[1]) || m[1]}: ${m[2]} from your answers, ${m[3]} today, out of 100`],
    [/^Budget max (\d+) € la séance$/, m => `Max budget €${m[1]} per session`],
    [/^Proposé : (.+) · (.+)$/, m => `Suggested: ${m[1]} · ${date(m[2])}`],
    [/^(.+), ((?:lun|mar|mer|jeu|ven|sam|dim)\. \d+ \S+) à (\d+h\d+)$/, m => `${m[1]}, ${date(m[2])} at ${m[3].replace('h', ':')}`],
    [/^« (.+) » ajouté à ton agenda Google$/, m => `“${m[1]}” added to your Google Calendar`],
    [/^« (.+) » réservé \(mode démo, agenda non modifié\)$/, m => `“${m[1]}” booked (demo mode, calendar unchanged)`],
    [/^« (.+) » ajouté depuis (TikTok|Instagram)$/, m => `“${m[1]}” added from ${m[2]}`],
    [/^Lieu introuvable pour « (.+) » : précise le nom$/, m => `Place not found for “${m[1]}”: be more specific`],
    [/^(\d+) adresses importées(?:, dont (\d+) sans position)?$/, m => `${m[1]} places imported${m[2] ? `, ${m[2]} without location` : ''}`],
    [/^Import impossible : (.+)$/, m => `Import failed: ${m[1]}`],
    [/^Créneau trouvé : (.+) à (.+)$/, m => `Slot found: ${date(m[1])} at ${m[2].replace('h', ':')}`],
    [/^Rappel ajouté le (\S+) (\d+) (\S+) à 19 h, avec le lien Privateaser$/, m => `Reminder added on ${DAYS_L[m[1]] || m[1]} ${m[2]} ${MON[m[3]] || m[3]} at 7 pm, with the Privateaser link`],
    [/^Réserver le lieu \((.+), (\d+) pers\.\)$/, m => `Book the venue (${({anniversaire: 'birthday', afterwork: 'after work', EVJF: 'hen party', soirée: 'night out', 'soirée de groupe': 'group night'})[m[1]] || m[1]}, ${m[2]} people)`],
    [/^Près de ma sortie : (.+)$/, m => `Near my outing: ${date(m[1])}`],
    [/^Autour de chez moi \((.+)\)$/, m => `Around home (${m[1]})`],
    [/^Profil enregistré\. Réglages ajustés : (.+)$/, m => `Profile saved. Settings adjusted: ${m[1].replace(/max (\d+) € par sortie/, 'max €$1 per outing').replace(/(\d+) sorties max par semaine/, '$1 outings max per week').replace('aucun', 'none')}`],
    [/^(\d+) réservation\(s\) synchronisée\(s\) avec l’agenda$/, m => `${m[1]} booking(s) synced with the calendar`],
    [/^(\d+) sur 5 \((.+)\)$/, m => `${m[1]} of 5 (${tr(m[2]) || m[2]})`],
    [/^Jusqu’à (\d+) km$/, m => `Up to ${m[1]} km`],
    [/^(\d+) « j’aime » · (\d+) réservations · (\d+) clics · (\d+) refus$/, m => `${m[1]} likes · ${m[2]} bookings · ${m[3]} clicks · ${m[4]} dismissals`],
    [/^sur (\d+) €$/, m => `of €${m[1]}`],
    [/^écarté : une activité déjà prévue ce jour-là \(en concurrence avec (.+)\)\.$/, m => `dismissed: an activity is already planned that day (competing with ${m[1]}).`],
    [/^Exemple — (.+)$/, m => `Example — ${m[1]}`],
    [/^(\d)\. (.+)$/, m => (D[m[2]] ? `${m[1]}. ${D[m[2]]}` : null)],
    [/^Étape (\d+) sur (\d+)$/, m => `Step ${m[1]} of ${m[2]}`],
    [/^Les bons plans de (.+) arrivent bientôt$/, m => `${m[1]} deals are coming soon`],
    [/^Tarifs jeunes repérés à (.+) : (.+)\.$/, m => `Youth prices spotted in ${m[1]}: ${m[2]}.`],
    [/^Juste après la connexion, choisis ta ville \((.+)\) puis ton adresse ou ton quartier\.$/, m => `Right after signing in, choose your city (${m[1]}), then your address or neighbourhood.`],
    [/^Il te restera (.+) de budget ce mois-ci$/, m => `You’ll have ${m[1]} of budget left this month`],
    [/^Dépasse ton budget restant \((.+)\)$/, m => `Over your remaining budget (${m[1]})`],
    [/^Ville : (.+)\. Les bons plans se mettent à jour$/, m => `City: ${m[1]}. Deals are updating`],
    [/^Repéré chez @(\S+)$/, m => `Spotted on @${m[1]}`],
    [/^« (.+) » ajouté à ton Radar$/, m => `“${m[1]}” added to your Radar`],
    [/^(\d+) studios? retirés? \((.+)\)\.$/, m => `${m[1]} studio${m[1] === '1' ? '' : 's'} removed (${m[2]}).`],
    [/^(.+) retiré de tes studios$/, m => `${m[1]} removed from your studios`],
    [/^Rate Exemple — (.+)$/, m => `Rate Example — ${m[1]}`],
  ];
  function date(s) { // « sam. 5 déc. · 10h00 » → « Sat 5 Dec · 10:00 »
    return s.replace(/\b(lun|mar|mer|jeu|ven|sam|dim)\./g, d => DAYS[d]).replace(/(\d+) (janv\.|févr\.|mars|avr\.|mai|juin|juil\.|août|sept\.|oct\.|nov\.|déc\.)/g, (_, n, mo) => `${n} ${MON[mo]}`).replace(/(\d{1,2})h(\d{2})/g, '$1:$2');
  }
  // Autres langues : dictionnaire du fichier de langue, puis phrases à trous (gabarits PK.t),
  // puis, à défaut, la traduction anglaise.
  const MS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
  const ML = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const WD = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  const WL = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  const MSR = 'janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc', MLR = ML.join('|');
  const cap = x => x ? x[0].toUpperCase() + x.slice(1) : x;
  const ms = x => PK.mon[MS.indexOf(x.replace('.', ''))] || x;
  const ml = x => PK.monL[ML.indexOf(x.toLowerCase())] || x;
  const lt = x => (PK && PK.D[x]) ?? x;
  const hm = (h, m) => `${h.padStart(2, '0')}:${m || '00'}`;
  const fill = (t, a) => t.replace(/\{(\d)\}/g, (_, i) => a[i] ?? '');
  function dateL(s) {
    return s.replace(/\b(lun|mar|mer|jeu|ven|sam|dim)\./g, d => PK.days[WD.indexOf(d.slice(0, -1))])
      .replace(new RegExp(`(\\d+) (${MSR})\\.?(?=\\s|$|,)`, 'g'), (_, n, mo) => fill(PK.t.dm, [0, n, ms(mo)]))
      .replace(/(\d{1,2})h(\d{2})/g, (_, h, m) => hm(h, m));
  }
  const GP = [
    [/^Étape (\d+) sur (\d+)$/, 'step'],
    [/^Question (\d+) sur (\d+)$/, 'question'],
    [new RegExp(`^jusqu’au (\\d{1,2}) (${MSR})\\.?$`), 'until', m => [0, m[1], ms(m[2])]],
    [new RegExp(`^(\\d{1,2}) (${MSR})\\.?$`), 'dm', m => [0, m[1], ms(m[2])]],
    [new RegExp(`^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche) (\\d{1,2}) (${MLR})$`), 'full', m => [0, cap(PK.daysL[WL.indexOf(m[1].toLowerCase())]), m[2], ml(m[3])]],
    [new RegExp(`^Jusqu’au (\\d{1,2}) (${MLR})$`), 'Until', m => [0, m[1], ml(m[2])]],
    [/^Jusqu'au (\d+) (\S+)$/, 'Until', m => [0, m[1], MS.includes(m[2].replace('.', '')) ? ms(m[2]) : ml(m[2])]],
    [/^(\d{1,2})h(\d{2})$/, null, m => hm(m[1], m[2])],
    [/^(\d+(?:[.,]\d+)?) km$/, null, m => m[0]],
    [/^Les bons plans de (.+) arrivent bientôt$/, 'deals_soon'],
    [/^Tarifs jeunes repérés à (.+) : (.+)\.$/, 'youth'],
    [/^Juste après la connexion, choisis ta ville \((.+)\) puis ton adresse ou ton quartier\.$/, 'city_login'],
    [/^Il te restera (.+) de budget ce mois-ci$/, 'budget_left'],
    [/^Dépasse ton budget restant \((.+)\)$/, 'over_budget'],
    [/^Ville : (.+)\. Les bons plans se mettent à jour$/, 'city_upd'],
    [/^Repéré chez @(\S+)$/, 'spotted'],
    [/^« (.+) » ajouté à ton Radar$/, 'added_radar'],
    [/^(\d+) bons plans cette semaine$/, 'deals_week'],
    [/^(\d+) sorties?, classées selon tes goûts$/, 'ranked'],
    [/^(\d+) sorties?, par date$/, 'by_date'],
    [/^Recommandé par (.+)$/, 'rec_by'],
    [/^Afficher (\d+) de plus$/, 'show_more'],
    [/^Retirer (.+)$/, 'remove', m => [0, lt(m[1])]],
    [/^Source : (.+?)( · exemple fictif)?$/, 'source', m => [0, lt(m[1]) + (m[2] ? ' · ' + lt('exemple fictif') : '')]],
    [/^À ([\d.,]+ (?:m|km)) de chez toi$/, 'from_home'],
    [/^À ([\d.,]+ (?:m|km)) de (.+)$/, 'from_x'],
    [/^À ([\d.,]+ (?:m|km))$/, 'away'],
    [/^Tu aimes « (.+) »$/, 'you_like_q', m => [0, lt(m[1])]],
    [/^Fait avancer « (.+) »$/, 'moves', m => [0, lt(m[1])]],
    [/^Modifier : (.+)$/, 'edit_colon', m => [0, lt(m[1])]],
    [/^(\d+) bons plans$/, 'n_deals'],
    [/^Position trouvée : bons plans de (.+)$/, 'pos_found'],
    [/^Dont (\d+) dans ton rayon de (\d+) km et ton budget\. Fais défiler chaque rangée vers la gauche pour voir la suite\.$/, 'within'],
    [/^(\d+) soirées sans rien de prévu sur les (\d+) prochains jours\.$/, 'free_eves'],
    [/^(.+) : (\d+) selon tes réponses, (\d+) aujourd'hui, sur 100$/, 'affinity', m => [0, lt(m[1]), m[2], m[3]]],
    [/^Afficher (.+)$/, 'show_x', m => [0, lt(m[1])]],
    [/^Monter (.+)$/, 'up_x', m => [0, lt(m[1])]],
    [/^Descendre (.+)$/, 'down_x', m => [0, lt(m[1])]],
    [/^J'aime : plus de propositions comme (.+)$/, 'like_more'],
    [/^Une alerte quand un bon plan colle à tes goûts : (\d+) par jour maximum, jamais entre (\d+) h et (\d+) h\.$/, 'alert_desc', m => [0, m[1], hm(m[2]), hm(m[3])]],
    [/^sorties choisies sur le Radar, dont (\d+) gratuites$/, 'chosen'],
    [/^écarté : (.+?) \(en concurrence avec (.+)\)\.$/, 'dismissed_vs', m => [0, lt(m[1]), m[2]]],
    [/^écarté : (.+)\.$/, 'dismissed', m => [0, lt(m[1])]],
    [/^(\d+) \/ (\d+) cette semaine$/, 'nm_week'],
    [/^(\d+) \/ (\d+) (?:ce mois-ci|ce mois)$/, 'nm_month'],
    [/^Exemple — (.+)$/, 'example', m => [0, lt(m[1])]],
    [/^Pas pour moi : (.+)$/, 'not_for_me'],
    [/^« (.+) » ajouté à ton agenda Google$/, 'added_gcal'],
    [/^« (.+) » réservé \(mode démo, agenda non modifié\)$/, 'booked_demo'],
    [/^Créneau trouvé : (.+) à (\d+)h(\d*)$/, 'slot_found', m => [0, dateL(m[1]), hm(m[2], m[3])]],
    [/^Pertinence (\d+) sur 100$/, 'relevance'],
    [/^Correspondance (\d+) sur 100$/, 'match'],
    [/^Pourquoi ce choix \? \((\d+)\/100\)$/, 'why'],
    [/^Distances calculées depuis (.+)$/, 'dist_from'],
    [/^Tout réserver \((\d+)\)$/, 'book_all'],
    [/^(\d+) min de trajet$/, 'journey'],
    [/^Noter (.+)$/, 'rate', m => [0, lt(m[1])]],
    [/^Ma note : (\d) ★$/, 'rating'],
    [/^Près de ma sortie : (.+)$/, 'near_outing', m => [0, dateL(m[1])]],
    [/^Autour de chez moi \((.+)\)$/, 'around_home'],
    [/^(.+) retiré de tes studios$/, 'removed_studio'],
    [/^Objectif ajouté : (.+)$/, 'goal_added', m => [0, lt(m[1])]],
    [/^Objectif retiré : (.+)$/, 'goal_removed', m => [0, lt(m[1])]],
    [/^Jusqu’à (\d+) km$/, 'up_to'],
    [/^(\d+) jours$/, 'days_n'],
    [/^(\d+) h avant$/, 'h_before'],
    [/^sur (\d+) €$/, 'of_budget'],
    [/^(\d)\. (.+)$/, null, m => PK.D[m[2]] ? `${m[1]}. ${PK.D[m[2]]}` : null],
    [/^\+ (.+)$/, null, m => PK.D[m[1]] ? `+ ${PK.D[m[1]]}` : null],
    [/^(Afficher|Monter|Descendre|Modifier|Supprimer) (.+)$/, null, m => PK.D[m[1]] && PK.D[m[2]] ? `${PK.D[m[1]]} ${PK.D[m[2]]}` : null],
  ];
  function trL(s) {
    const d = PK.D[s]; if (d != null) return d;
    for (const [re, k, f] of GP) {
      const m = s.match(re); if (!m) continue;
      if (k == null) { const o = f(m); if (o != null) return o; continue; }
      if (PK.t[k] == null) continue;
      return fill(PK.t[k], f ? f(m) : m);
    }
    if (/^(lun|mar|mer|jeu|ven|sam|dim)\./.test(s)) return dateL(s);
    return null;
  }
  function translate(raw) {
    const s = raw.trim(); if (!s) return raw;
    if (PK) {
      let o = trL(s);
      if (o == null && s.includes(' · ')) { const parts = s.split(' · '); const tp = parts.map(trL); if (tp.some(x => x != null)) o = parts.map((p, i) => tp[i] ?? translateEn(p)).join(' · '); }
      if (o == null) return raw.replace(s, translateEn(s));
      return raw.replace(s, o);
    }
    return raw.replace(s, translateEn(s));
  }
  function translateEn(s) {
    let out = tr(s);
    if (out == null) for (const [re, f] of P) { const m = s.match(re); if (m) { out = f(m); break; } }
    if (out == null && /^(lun|mar|mer|jeu|ven|sam|dim)\./.test(s)) out = date(s);
    if (out == null && /^\d{1,2} (janv\.|févr\.|mars|avr\.|mai|juin|juil\.|août|sept\.|oct\.|nov\.|déc\.)$/.test(s)) out = date(s);
    if (out == null && s.includes(' · ')) { const parts = s.split(' · '); const tp = parts.map(p => tr(p) ?? (/^(lun|mar|mer|jeu|ven|sam|dim)\./.test(p) ? date(p) : (() => { for (const [re, f] of P) { const m = p.match(re); if (m) return f(m); } return null; })())); if (tp.some(x => x != null)) out = parts.map((p, i) => tp[i] ?? p).join(' · '); }
    return out ?? s;
  }
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  let busy = false;
  function apply(rootNode) {
    if (lang === 'fr' || !rootNode) return;
    busy = true;
    try {
      const w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
      let n; const list = [];
      if (rootNode.nodeType === 3) list.push(rootNode);
      while ((n = w.nextNode())) list.push(n);
      for (const t of list) {
        if (t.parentElement && t.parentElement.closest('script,style,[translate=no],.no-i18n')) continue;
        const v = t.nodeValue; if (!v || !/[A-Za-zÀ-ÿ]/.test(v)) continue;
        const nv = translate(v); if (nv !== v) t.nodeValue = nv;
      }
      const els = rootNode.nodeType === 1 ? [rootNode, ...rootNode.querySelectorAll('[placeholder],[aria-label],[title]')] : [];
      for (const e of els) for (const a of ATTRS) { const v = e.getAttribute && e.getAttribute(a); if (v) { const nv = translate(v); if (nv !== v) e.setAttribute(a, nv); } }
      // mode d'emploi, conditions et confidentialité : la page dans la langue choisie
      const links = rootNode.nodeType === 1 ? [rootNode, ...rootNode.querySelectorAll('a[href]')] : [];
      for (const a of links) { const h = a.getAttribute && a.getAttribute('href'), m = h && h.match(/^\/(aide|conditions|confidentialite)\.html(#.*)?$/); if (m) a.setAttribute('href', `/${m[1]}-${lang}.html${m[2] || ''}`); }
    } finally { busy = false; }
  }
  function start() {
    document.documentElement.lang = lang;
    if (lang === 'fr') return;
    apply(document.body);
    new MutationObserver(muts => {
      if (busy) return;
      for (const m of muts) {
        if (m.type === 'characterData') apply(m.target);
        else if (m.type === 'attributes') apply(m.target);
        else m.addedNodes.forEach(nd => apply(nd));
      }
    }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }
  function setLang(l) { try { localStorage.setItem(KEY, l); } catch (e) {} location.reload(); }
  const LABEL = {fr: 'Langue de l’interface', en: 'Interface language', de: 'Sprache der Oberfläche', es: 'Idioma de la interfaz', it: 'Lingua dell’interfaccia', pl: 'Język interfejsu'};
  function button() { // menu de langue en haut de l'écran
    const s = document.createElement('select');
    s.className = 'pill lang-toggle'; s.setAttribute('translate', 'no');
    s.setAttribute('aria-label', LABEL[lang]); s.title = LABEL[lang];
    for (const [c, n] of LANGS) { const o = new Option(n, c); o.selected = c === lang; s.add(o); }
    s.onchange = () => setLang(s.value);
    return s;
  }
  root.I18N = {get lang() { return lang; }, langs: LANGS, translate, apply, start, setLang, button, dict: D};
})(typeof globalThis !== 'undefined' ? globalThis : window);
