// Life Radar (version allégée) — moteur « Explorer » simplifié : catégories, filtres d'ambiance, similarité et popularité.
// Module pur, sans dépendance : utilisé par l'appli (navigateur) et par les tests (Node).
(function (root) {
  // Catégories affichées, avec les types Google Places (New) correspondants.
  const CATEGORIES = {
    boite:      {l: 'Boîte de nuit', types: ['night_club'], q: 'boîte de nuit'},
    theme:      {l: 'Soirée à thème', types: ['night_club', 'bar', 'event_venue'], q: 'soirée à thème'},
    dansant:    {l: 'Bar dansant', types: ['dance_hall', 'bar'], q: 'bar dansant'},
    cocktails:  {l: 'Bar à cocktails', types: ['cocktail_bar'], q: 'bar à cocktails'},
    vins:       {l: 'Bar à vins', types: ['wine_bar'], q: 'bar à vins'},
    bieres:     {l: 'Bar à bières', types: ['pub', 'bar'], q: 'bar à bières'},
    rooftop:    {l: 'Rooftop', types: ['bar'], q: 'rooftop'},
    karaoke:    {l: 'Karaoké', types: ['karaoke'], q: 'karaoké'},
    live:       {l: 'Concerts et live', types: ['live_music_venue', 'bar'], q: 'bar concert live'},
    guinguette: {l: 'Guinguette', types: ['bar'], q: 'guinguette'},
    resto:      {l: 'Restaurant', types: ['restaurant'], q: 'restaurant'},
    brunch:     {l: 'Brunch et café', types: ['cafe', 'brunch_restaurant'], q: 'brunch'},
    // sorties culturelles : le type Google impose le genre de lieu (un théâtre, pas un bar près d'un théâtre)
    theatre:    {l: 'Théâtre', types: ['performing_arts_theater'], q: 'théâtre'},
    humour:     {l: 'Humour, stand-up', types: ['comedy_club'], q: 'comedy club stand-up'},
    cinema:     {l: 'Cinéma', types: ['movie_theater'], q: 'cinéma'},
    musee:      {l: 'Musée', types: ['museum'], q: 'musée'},
    galerie:    {l: 'Galerie, expo', types: ['art_gallery'], q: 'galerie d’art exposition'},
    opera:      {l: 'Opéra, salle de concert', types: ['performing_arts_theater', 'concert_hall', 'opera_house'], q: 'salle de concert opéra'},
  };
  // Filtres d'ambiance demandés + contextes.
  const VIBES = {
    avant:     {l: 'Avant (apéro, pré-soirée)'},
    dansant:   {l: 'Bar dansant'},
    boite:     {l: 'Boîte'},
    tard:      {l: 'Ferme tard'},
    fort:      {l: 'Musique forte'},
    chill:     {l: 'Ambiance chill'},
    bonvivant: {l: 'Bon vivant'},
    pascher:   {l: 'Pas cher'},
  };
  const FEATURES = {
    terrasse: {l: 'Terrasse', g: 'outdoorSeating'}, vege: {l: 'Options végé', g: 'servesVegetarianFood'},
    resa: {l: 'Réservable', g: 'reservable'}, chiens: {l: 'Chiens acceptés', g: 'allowsDogs'},
    sport: {l: 'Pour voir un match', g: 'goodForWatchingSports'}, live: {l: 'Musique live', g: 'liveMusic'},
  };
  const CONTEXTS = {
    anniv:  {l: 'Anniversaire'}, date: {l: 'En date'}, after: {l: 'Afterwork'},
    filles: {l: 'Entre filles / EVJF'}, groupe: {l: 'Grand groupe'}, solo: {l: 'Seule'},
  };
  const KW = {
    fort:      /\b(fort|forte|bruyant|son|sono|dj|platines|danse|dancefloor|piste|techno|house|électro|electro|ambiance de folie)\b/i,
    chill:     /(\bcalme|\bcosy|\bchill|tranquille|\bpos[ée]\b|intime|intimiste|feutr[ée]|tamis[ée]|d[ée]tente|lounge)/i,
    bonvivant: /\b(convivial|conviviale|festif|festive|généreux|genereux|copieux|bonne ambiance|ambiance de folie|chaleureux|bon enfant)\b/i,
    theme:     /\b(th[eè]me|thématique|thematique|déguis|deguis|années 80|années 90|latino|reggaeton|disco|blind test|quiz)\b/i,
    dansant:   /(\bdans[eé]|\bdanser|\bdansant|dancefloor|\bpiste\b)/i,
    date:      /\b(romantique|intime|tamis|bougies|cosy|cocktails)\b/i,
    groupe:    /\b(groupe|grande table|privatis|anniversaire|anniv|evjf|bande)\b/i,
  };
  const PRICE = {PRICE_LEVEL_FREE: 0, PRICE_LEVEL_INEXPENSIVE: 1, PRICE_LEVEL_MODERATE: 2, PRICE_LEVEL_EXPENSIVE: 3, PRICE_LEVEL_VERY_EXPENSIVE: 4};

  /** Heure de fermeture la plus tardive (en heures depuis minuit, 26 = 2 h du matin). */
  function latestClose(hours) {
    const periods = hours?.periods || [];
    let max = null;
    for (const p of periods) {
      if (!p.close) return 30; // ouvert 24 h/24
      let h = p.close.hour + (p.close.minute || 0) / 60;
      if (p.open && (p.close.day !== p.open.day || h < p.open.hour)) h += 24;
      if (max == null || h > max) max = h;
    }
    return max;
  }
  function earliestOpen(hours) {
    const periods = hours?.periods || [];
    let min = null;
    for (const p of periods) { const h = p.open ? p.open.hour + (p.open.minute || 0) / 60 : 0; if (min == null || h < min) min = h; }
    return min;
  }

  /** Transforme une fiche (Google + communauté) en fiche Life Radar avec ambiances déduites. */
  function normalize(g, extra = {}) {
    const types = g.types || [];
    const text = [g.displayName?.text, g.editorialSummary?.text, g.generativeSummary?.overview?.text, g.reviewSummary?.text?.text,
      ...(g.reviews || []).map(r => r.text?.text || r.originalText?.text || ''), ...(extra.hashtags || []), ...(extra.captions || [])].join(' ');
    const price = g.priceLevel != null ? PRICE[g.priceLevel] ?? null : null;
    const close = latestClose(g.regularOpeningHours), open = earliestOpen(g.regularOpeningHours);
    const cats = new Set();
    for (const [k, c] of Object.entries(CATEGORIES)) if (c.types.some(t => t !== 'bar' && types.includes(t)) && !['theme', 'rooftop', 'guinguette', 'bieres', 'live'].includes(k)) cats.add(k);
    if (/rooftop|toit/i.test(text)) cats.add('rooftop');
    if (/guinguette/i.test(text)) cats.add('guinguette');
    if (KW.theme.test(text)) cats.add('theme');
    if (g.liveMusic || types.includes('live_music_venue')) cats.add('live');
    if (types.includes('pub') || /bi[eè]re|craft/i.test(text)) cats.add('bieres');
    if (types.includes('bar') && (g.servesCocktails || /cocktail/i.test(text))) cats.add('cocktails');
    const vibes = new Set();
    if (types.includes('night_club')) { vibes.add('boite'); vibes.add('fort'); }
    if (types.includes('dance_hall') || types.includes('night_club') || KW.dansant.test(text)) { vibes.add('dansant'); vibes.add('fort'); cats.add('dansant'); }
    if (close != null && close >= 26) vibes.add('tard');
    if (g.liveMusic || KW.fort.test(text)) vibes.add('fort');
    if (!types.includes('night_club') && KW.chill.test(text)) vibes.add('chill');
    if (g.goodForGroups || KW.bonvivant.test(text)) vibes.add('bonvivant');
    if (price != null && price <= 1) vibes.add('pascher');
    const barLike = types.some(t => ['bar', 'wine_bar', 'cocktail_bar', 'pub'].includes(t));
    if (barLike && open != null && open <= 19 && (close == null || close >= 23)) vibes.add('avant');
    const feats = Object.entries(FEATURES).filter(([, f]) => g[f.g]).map(([k]) => k);
    if (!feats.includes('terrasse') && /terrasse/i.test(text)) feats.push('terrasse');
    const ctx = new Set();
    if (g.goodForGroups || KW.groupe.test(text)) { ctx.add('anniv'); ctx.add('groupe'); ctx.add('filles'); }
    if (KW.date.test(text) || cats.has('cocktails') || cats.has('vins')) ctx.add('date');
    if (vibes.has('avant')) ctx.add('after');
    if (cats.has('brunch') || cats.has('vins') || vibes.has('chill')) ctx.add('solo');
    return {
      id: g.id, name: g.displayName?.text || extra.name || 'Lieu', address: g.formattedAddress || g.shortFormattedAddress || '',
      lat: g.location?.latitude ?? null, lng: g.location?.longitude ?? null, types, primaryType: g.primaryType || null,
      rating: g.rating ?? null, ratingCount: g.userRatingCount ?? 0, price,
      openNow: g.currentOpeningHours?.openNow ?? null, closesAt: close, weekdayHours: g.regularOpeningHours?.weekdayDescriptions || [],
      website: /^https:\/\//.test(g.websiteUri || '') ? g.websiteUri : null, mapsUrl: /^https:\/\//.test(g.googleMapsUri || '') ? g.googleMapsUri : null,
      cats: [...cats], vibes: [...vibes], contexts: [...ctx], features: feats,
      mentions: extra.mentions || 0, lrRating: extra.lrRating ?? null, lrCount: extra.lrCount || 0,
      summary: g.generativeSummary?.overview?.text || g.editorialSummary?.text || null,
      reviews: (g.reviews || []).slice(0, 3).map(r => ({text: (r.text?.text || '').slice(0, 280), rating: r.rating, author: r.authorAttribution?.displayName || 'Utilisateur Google', authorUri: r.authorAttribution?.uri || null, when: r.relativePublishTimeDescription || ''})),
      demo: !!extra.demo,
    };
  }

  /** Profil de goûts à partir des lieux enregistrés (Mapstr) et des réactions. */
  // Version allégée : pas de profil de goûts ni de popularité pondérée.
  function profileFrom() { return {}; }
  function similarity() { return 0; }
  function popularity(p) { return p.rating != null ? Math.max(0, Math.min(1, (p.rating - 3) / 2)) : 0.4; }
  function km(a, b) { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }

  /** Filtrage strict : catégorie, ambiances (toutes requises), contexte, prix max, ouvert maintenant. */
  function matches(p, f = {}) {
    if (f.cat && !p.cats.includes(f.cat)) return false;
    for (const v of f.vibes || []) if (!p.vibes.includes(v)) return false;
    if (f.context && !p.contexts.includes(f.context)) return false;
    for (const x of f.features || []) if (!(p.features || []).includes(x)) return false;
    if (f.maxPrice && p.price != null && p.price > f.maxPrice) return false;
    if (f.openNow && p.openNow === false) return false;
    if (f.minRating && (p.rating ?? 0) < f.minRating) return false;
    return true;
  }
  /** Combien de critères demandés un lieu coche (pour proposer des résultats « en partie » plutôt qu'une liste vide). */
  function criteriaMet(p, f = {}) {
    const checks = [];
    if (f.cat) checks.push(p.cats.includes(f.cat));
    for (const v of f.vibes || []) checks.push(p.vibes.includes(v));
    if (f.context) checks.push(p.contexts.includes(f.context));
    for (const x of f.features || []) checks.push((p.features || []).includes(x));
    if (f.maxPrice) checks.push(p.price == null || p.price <= f.maxPrice);
    if (f.openNow) checks.push(p.openNow !== false);
    return {met: checks.filter(Boolean).length, total: checks.length, cat: !!(f.cat && p.cats.includes(f.cat))};
  }
  // Version allégée : tri simple par note puis par distance.
  function rank(places, {anchor = null, filters = {}, hidden = []} = {}) {
    return places.filter(p => !hidden.includes(p.id) && matches(p, filters)).map(p => {
      const d = anchor && p.lat != null ? km(anchor, p) : null;
      const score = Math.round(100 * popularity(p));
      const why = [];
      if (p.rating != null && p.rating >= 4.4 && p.ratingCount >= 100) why.push(`Très bien noté (${String(p.rating).replace('.', ',')} sur ${p.ratingCount} avis)`);
      if (d != null && d < 1.5) why.push(`À ${d < 1 ? Math.round(d * 1000 / 50) * 50 + ' m' : d.toFixed(1).replace('.', ',') + ' km'}`);
      return {...p, score, d, why};
    }).sort((a, b) => b.score - a.score || (a.d ?? 99) - (b.d ?? 99));
  }

  /** Construit la requête de recherche Google (texte + type) à partir des filtres et du profil. */
  function buildQuery(filters = {}, profile = {}, area = 'Paris') {
    if (filters.area) area = filters.area;
    const cat = filters.cat ? CATEGORIES[filters.cat] : null;
    const topCat = !cat && Object.entries(profile).filter(([k]) => k.startsWith('c:')).sort((a, b) => b[1] - a[1])[0];
    const free = !cat && filters.text; // texte libre sans type : on laisse Google interpréter (tacos, fléchettes…)
    const c = cat || (topCat ? CATEGORIES[topCat[0].slice(2)] : CATEGORIES.cocktails);
    const words = free ? [filters.text] : [c.q];
    const vibeWords = {fort: 'ambiance festive', chill: 'ambiance cosy', bonvivant: 'convivial', tard: 'ouvert tard', pascher: 'pas cher', avant: 'apéro', dansant: 'où danser', boite: 'club'};
    for (const v of filters.vibes || []) if (vibeWords[v] && !words.includes(vibeWords[v])) words.push(vibeWords[v]);
    if (filters.text && !free) words.push(filters.text);
    const featWords = {terrasse: 'avec terrasse', vege: 'végétarien', sport: 'pour regarder le match', live: 'musique live'};
    for (const x of filters.features || []) if (featWords[x]) words.push(featWords[x]);
    if (filters.context === 'anniv') words.push('pour anniversaire');
    if (filters.context === 'date') words.push('romantique');
    const textQuery = `${words.join(' ')} ${area || ''}`.trim();
    return free ? {textQuery} : {textQuery, includedType: c.types[0]};
  }

  /** Repère les noms de lieux probables dans une légende TikTok ou Instagram. */
  function extractVenueHints(caption = '') {
    const out = [];
    const pin = caption.match(/📍\s*([^\n#@|•]+)/g) || [];
    for (const m of pin) out.push(m.replace('📍', '').trim());
    const at = caption.match(/@([a-z0-9_.]{3,30})/gi) || [];
    for (const a of at) out.push(a.slice(1).replace(/[_.]+/g, ' '));
    const tags = (caption.match(/#([\p{L}0-9_]+)/gu) || []).map(t => t.slice(1).toLowerCase());
    return {names: [...new Set(out.map(s => s.slice(0, 60)))].slice(0, 4), hashtags: tags.slice(0, 15)};
  }


  /** Comprend une phrase libre (« rooftop pas cher pour un anniv vers Pigalle ouvert tard ») et en tire des filtres. */
  const NLP = {
    cat: [[/stand-?up|humoriste|\bhumour\b|comedy|one[- ]man|one[- ]woman|com[eé]die club/, 'humour'], [/op[eé]ras?\b|philharmoni|symphoni|musique classique|salle de concert|concert hall|\bballet/, 'opera'],
      [/th[eé][aâ]tres?|\btheaters?\b|pi[eè]ces?\b|com[eé]die musicale|com[eé]dies?\b|\bspectacles?\b|\bplays?\b|\bmusicals?\b/, 'theatre'],
      [/cin[eé]mas?|\bcin[eé]\b|\bfilms?\b|\bmovies?\b|\bcinemas?\b/, 'cinema'], [/mus[eé]es?|\bmuseums?\b/, 'musee'], [/galeries?|\bexpos?\b|expositions?|exhibitions?|\bgallery\b/, 'galerie'],
      [/bo[iî]tes?( de nuit)?|\bclubs?\b|discoth[eè]que|nightclub|clubbing/, 'boite'], [/karaok/, 'karaoke'], [/rooftop|sur les toits|avec vue/, 'rooftop'], [/guinguette/, 'guinguette'],
      [/cocktails?|mixolog|speakeasy/, 'cocktails'], [/bars? [àa] vins?|\bvins?\b|cave|\bwine/, 'vins'], [/bi[eè]res?|\bpub\b|pintes?|\bbeers?\b|\bpints?\b/, 'bieres'], [/concerts?|\blive\b|jazz|open mic|\bgigs?\b/, 'live'],
      [/brunch|caf[eé]|go[uû]ter|coffee/, 'brunch'], [/restos?\b|restaurants?|d[iî]ner|d[eé]jeuner|manger|\bdinner|\blunch|\beat\b|\bfood\b/, 'resto'], [/th[eè]me|blind ?test|quiz|d[eé]guis|trivia|fancy dress/, 'theme'], [/bars? dansants?|dance bar/, 'dansant']],
    vibe: [[/pas cher|petit budget|[ée]conomique|bon march[eé]|fauch|\bcheap|budget|affordable/, 'pascher'], [/tard|jusqu'?au bout|after\b|toute la nuit|[2-6] ?h du mat|\blate\b|all night|after hours/, 'tard'],
      [/chill|calme|cosy|cozy|tranquille|pos[eé]|intime|quiet|relaxed/, 'chill'], [/danser|dansant|dancefloor|\bdanc(e|ing)\b/, 'dansant'], [/festif|ambiance|musique forte|qui bouge|enflamm|lively|loud|buzzing|\bparty\b/, 'fort'],
      [/ap[eé]ro|avant de sortir|pr[eé][- ]?soir[eé]e|pour commencer|pre-?drinks/, 'avant'], [/bon vivant|convivial|copieux|g[eé]n[eé]reux|friendly|generous/, 'bonvivant']],
    ctx: [[/anniv|birthday|\bbday/, 'anniv'], [/\bdate\b|rencard|romantique|en amoureux|romantic/, 'date'], [/afterwork|coll[eè]gues|apr[eè]s le (taf|boulot|travail)|after work|colleagues/, 'after'],
      [/copines|entre filles|evjf|girls|hen (party|do)/, 'filles'], [/en groupe|en bande|in a group|\b(\d{1,3}|dizaine|nombreux) ?(personnes|potes|amis|people|friends|mates)\b|big group/, 'groupe'], [/seule?\b|solo|alone|by myself/, 'solo']],
    feat: [[/terrasse|dehors|en ext[eé]rieur|terrace|outdoor|outside/, 'terrasse'], [/v[eé]g[eé]|vegan|veggie|vegetarian/, 'vege'], [/r[eé]serv|\bbook/, 'resa'], [/chien|\bdogs?\b/, 'chiens'], [/match|foot|rugby|watch the game|sports? bar/, 'sport']],
  };
  const STOP = new Set(["un", "une", "des", "le", "la", "les", "du", "de", "d", "pour", "avec", "et", "ou", "en", "bar", "bars", "lieu", "endroit", "truc", "sympa", "bien", "cool", "qui", "est", "soit", "ce", "cette", "soir", "soirée", "ouvert", "maintenant", "à", "a", "vers", "près", "pres", "dans", "quartier", "côté", "cote", "moins", "max", "euros?", "personnes", "potes", "amis", "sortir", "je", "cherche", "veux", "voudrais", "on", "nous", "où", "ou", "peut", "aux", "au", "voir", "jouer", "avoir", "y", "il", "faut", "entre", "faire", "aller", "tous", "toutes", "a", "an", "the", "for", "with", "to", "of", "in", "near", "around", "place", "spot", "somewhere", "where", "can", "we", "my", "some", "good", "nice", "open", "now", "people", "friends", "mates", "and", "or", "is", "at", "watch", "game", "peu"]);
  function parseQuery(text = '') {
    const t = text.toLowerCase().normalize('NFC').replace(/[’`]/g, "'");
    const out = {cat: '', vibes: [], context: '', features: [], maxPrice: 0, openNow: false, area: '', text: ''};
    for (const [re, k] of NLP.cat) if (re.test(t)) { out.cat = k; break; }
    for (const [re, k] of NLP.vibe) if (re.test(t) && !out.vibes.includes(k)) out.vibes.push(k);
    if (out.cat === 'boite') out.vibes = out.vibes.filter(v => v !== 'boite');
    for (const [re, k] of NLP.ctx) if (re.test(t)) { out.context = k; break; }
    for (const [re, k] of NLP.feat) if (re.test(t)) out.features.push(k);
    const eur = t.match(/(?:moins de|max(?:imum)?|pas plus de|under|less than|<)\s*[€£$]?\s*(\d{1,3})\s*(?:€|euros?|£|\$)?(?=\s|$|,)/);
    if (eur) out.maxPrice = +eur[1] <= 15 ? 1 : +eur[1] <= 35 ? 2 : 3;
    if (/ouvert (maintenant|l[àa])|tout de suite|en ce moment|open now|right now/.test(t)) out.openNow = true;
    const arr = t.match(/\b(\d{1,2})\s*(?:e|ème|eme|er)\b(?:\s*arrondissement)?/);
    const nears = [...t.matchAll(/(?:^|\s)(?:à|vers|near|in|around|pr[eè]s d[eu]|c[oô]t[eé] d[eu]|dans le|quartier|autour d[eu])\s+([a-zàâçéèêëîïôûùüÿ' -]{3,30}?)(?=,|\.|$| pour| avec| ouvert| pas| qui| et| à| a | for| with| open| that| and)/g)]
      .filter(m => !/^(vins?|bi[eè]res?|cocktails?|th[eè]me|danser|la maison|la nuit|toi|moi|deux|plusieurs|un |une |a |an |the |groupe?|bande|terrasse|terrace|ambiance|date|soir[ée]e|night|the evening|town|ville|my |mon |ma |mes )/.test(m[1] + ' '));
    const near = nears[nears.length - 1];
    if (arr && +arr[1] >= 1 && +arr[1] <= 20) out.area = 'Paris ' + arr[1] + 'e';
    else if (near) { const i = t.indexOf(near[1], near.index); const orig = text.replace(/[’`]/g, "'").slice(i, i + near[1].length).trim();
      out.area = orig && orig.toLowerCase() === near[1].trim() ? orig.replace(/^\p{Ll}/u, c => c.toUpperCase()) : near[1].trim(); }
    // ce qui reste de précis (cuisine, style musical…) part tel quel dans la recherche
    let rest = t; if (near) rest = rest.replace(near[0], ' '); if (arr) rest = rest.replace(arr[0], ' '); if (eur) rest = rest.replace(eur[0], ' ');
    for (const g of Object.values(NLP)) for (const [re] of g) rest = rest.replace(new RegExp("[\\p{L}']*(?:" + re.source + ")[\\p{L}]*", 'gu'), ' ');
    out.text = ((!out.cat && /(^|\s)bars?(\s|$)/.test(t) && !/(^|\s)bars?(\s|$)/.test(out.text || '') ? 'bar ' : '') + rest.split(/[^\p{L}\d]+/u).filter(w => w.length > 1 && !STOP.has(w)).join(' ')).trim().slice(0, 60);
    return out;
  }
  root.ExploreEngine = {CATEGORIES, VIBES, CONTEXTS, FEATURES, parseQuery, criteriaMet, normalize, profileFrom, similarity, popularity, matches, rank, buildQuery, extractVenueHints, latestClose, km};
})(typeof globalThis !== 'undefined' ? globalThis : window);
