// Life Radar — interface en anglais.
// L'appli est écrite en français ; quand l'anglais est choisi, ce module traduit le texte affiché
// (textes, boutons, placeholders, messages) au fil des rendus. Les contenus propres aux lieux et
// événements (noms, avis, descriptions venant de Google ou des billetteries) restent dans leur langue.
(function (root) {
  const KEY = 'liferadar.lang';
  let lang = 'fr';
  try { lang = localStorage.getItem(KEY) || 'fr'; } catch (e) {}

  const D = {
    // Navigation et en-tête
    'Ton profil est vide': 'Your profile is empty', 'Réponds à 10 questions pour que Life Radar apprenne tes goûts.': 'Answer 10 questions so Life Radar learns your tastes.', 'Répondre au questionnaire': 'Take the quiz', 'Rien encore.': 'Nothing yet.', 'Rien de marqué.': 'Nothing marked.', 'Pas de réponse': 'No answer',
    'Rechercher': 'Search', 'Gratuit seulement': 'Free only',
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
    'Liens vers ugc.fr en attendant': 'Links to ugc.fr for now', 'Exemple : réservation possible une fois le flux partenaire ouvert': 'Example: booking possible once the partner feed is open',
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
    'Autre (séparé par des virgules)': 'Other (comma-separated)', 'Tu sors plutôt…': 'You usually go out…', 'Seule, ça ne me dérange pas': 'Alone, I don’t mind', 'À deux': 'As a pair',
    'En groupe': 'In a group', 'Quand es-tu disponible ?': 'When are you free?', 'Soirs de semaine': 'Weeknights', 'Week-end en journée': 'Weekend daytime', 'Week-end en soirée': 'Weekend evenings',
    'Pause déjeuner': 'Lunch break', 'Combien de sorties par semaine, idéalement ?': 'How many outings per week, ideally?', '1 ou 2': '1 or 2', '3 ou 4': '3 or 4', '5 et plus': '5 or more',
    'Ton budget habituel pour une sortie ?': 'Your usual budget per outing?', 'Gratuit avant tout': 'Free first', 'Moins de 15 €': 'Under €15', 'Moins de 35 €': 'Under €35', 'Moins de 70 €': 'Under €70',
    'Ça dépend, pas de limite fixe': 'It depends, no fixed limit', 'Jusqu’où es-tu prête à aller ?': 'How far are you willing to go?', 'Près de chez moi (5 km)': 'Near home (5 km)',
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
    [/^Fait avancer « (.+) »$/, m => `Moves forward “${m[1]}”`],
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
    [/^Rate Exemple — (.+)$/, m => `Rate Example — ${m[1]}`],
  ];
  function date(s) { // « sam. 5 déc. · 10h00 » → « Sat 5 Dec · 10:00 »
    return s.replace(/\b(lun|mar|mer|jeu|ven|sam|dim)\./g, d => DAYS[d]).replace(/(\d+) (janv\.|févr\.|mars|avr\.|mai|juin|juil\.|août|sept\.|oct\.|nov\.|déc\.)/g, (_, n, mo) => `${n} ${MON[mo]}`).replace(/(\d{1,2})h(\d{2})/g, '$1:$2');
  }
  function translate(raw) {
    const s = raw.trim(); if (!s) return raw;
    let out = tr(s);
    if (out == null) for (const [re, f] of P) { const m = s.match(re); if (m) { out = f(m); break; } }
    if (out == null && /^(lun|mar|mer|jeu|ven|sam|dim)\./.test(s)) out = date(s);
    if (out == null && s.includes(' · ')) { const parts = s.split(' · '); const tp = parts.map(p => tr(p) ?? (/^(lun|mar|mer|jeu|ven|sam|dim)\./.test(p) ? date(p) : null)); if (tp.some(x => x != null)) out = parts.map((p, i) => tp[i] ?? p).join(' · '); }
    if (out == null) return raw;
    return raw.replace(s, out);
  }
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  let busy = false;
  function apply(rootNode) {
    if (lang !== 'en' || !rootNode) return;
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
    } finally { busy = false; }
  }
  function start() {
    document.documentElement.lang = lang;
    if (lang !== 'en') return;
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
  function button() {
    const b = document.createElement('button');
    b.className = 'pill lang-toggle'; b.type = 'button';
    b.setAttribute('aria-label', lang === 'en' ? 'Passer l’interface en français' : 'Switch the interface to English');
    b.setAttribute('translate', 'no');
    b.textContent = lang === 'en' ? '🇫🇷 Français' : '🇬🇧 English';
    b.onclick = () => setLang(lang === 'en' ? 'fr' : 'en');
    return b;
  }
  root.I18N = {get lang() { return lang; }, translate, apply, start, setLang, button, dict: D};
})(typeof globalThis !== 'undefined' ? globalThis : window);
