# Historique des versions — Je parle baguette · 我说法棍

Chaque version publiée est une **étiquette Git** (`v1.0`, `v2.0`…) et une **Release GitHub** (onglet *Releases* du dépôt : notes + archive téléchargeable).
Le site (GitHub Pages) affiche toujours la dernière version de la branche `main`.

**Relire ou récupérer une ancienne version**
```bash
git checkout v5.1            # voir le code de la version 5.1 (lecture seule)
git checkout main            # revenir à la dernière version
```
**Revenir en arrière sur le site** : republier le contenu d'une étiquette (`git checkout v5.1 -- index.html dicebear.js`, puis commit et push). L'historique n'est jamais réécrit : rien n'est perdu.

**Règle de publication** : on travaille en local ; quand la version est validée, un commit est poussé, une étiquette `vX.Y` est posée et une entrée est ajoutée ici.

---

## v7.8 — 2026-12-11 — Cohérence A1 + A2, cours A2 complets

- Menu : l'onglet « Prononciation » n'affiche plus « Ressources ».
- A2 : cours des 12 unités en tableaux avec indices, une fiche de traduction par unité, fiches illustrées (unités 1, 3, 4 ; les autres suivront).
- Nouveaux cours : passé composé avec être (ch. 16), conjugaison complète être/avoir, impératifs irréguliers, qu'est-ce que, l'heure (midi et demi, moins dix), verbes pronominaux, imparfait/passé composé, superlatif, pronom devant l'infinitif, impératif + en.
- Vérification de cohérence en deux passes (exercices et vocabulaire, A1 + A2) : réponses acceptées, traductions chinoises et emoji corrigés (Assieds-toi, police, hanche, chambre, armoire, porc, céréales…).

## v7.7 — 2026-12-11 — Exercice « Écoute et clique sur la bonne image »
- Nouveau type d'exercice dans chaque chapitre (A1 et A2) : on entend et on voit le mot, on clique sur le bon dessin parmi 4 ; 10 questions, score enregistré (tuile 🎧).

## v7.6 — 2026-12-11 — Cours en tableaux, nouvelles fiches et images Gemini
- Cours présentés en tableaux colorés (m. bleu, f. rose, pl. vert) avant chaque exercice.
- Indices dans les exercices : genre du nom (m., f., pl., voyelle) et sens de l'article (je connais, je ne connais pas, une partie) ; traduction chinoise sous chaque phrase.
- Nouvelles fiches : les trois articles, ce/cet/cette/ces, notre/votre/leur, accord des adjectifs et couleurs, BANGS (phrases à deux adjectifs), j'aime / je n'aime pas, j'aime + infinitif et faire/jouer, sur/sous/dans, placer l'adverbe, jours et dates, heure, météo, maison, chez le médecin.
- Fiches illustrées (images Gemini numérotées) : visage, pièces de la maison, fruits et légumes, au restaurant.
- Exercices de traduction chinois → français (ch. 1, 9, 10).

## v7.5 — 2026-12-11 — Grammaire dans le Parcours, bouton Prononciation
- Carte « Grammaire » dans le Parcours (fiches illustrées et exercices) ; fil d'Ariane Parcours › Grammaire.
- Le bouton « Ressources » de la barre du bas devient « Prononciation ».

## v7.4 — 2026-12-11 — Fiches de grammaire et exercices à trous
- 29 fiches (13 A1, 15 A2, 1 B1) avec exercices à compléter et correction automatique (234 phrases).
- Fiches illustrées : la ville, prépositions de lieu et de temps, impératif, passé composé avec avoir / être, subjonctif (B1).
- Nouvelle fiche B1 « Le roi Avoir et le roi Être » : accord du participe passé, COD placé avant, exceptions.
- Chaque fiche apparaît dans son chapitre et dans Ressources › Grammaire.

## v7.3 — 2026-12-11 — Chapitre 17 : tous les verbes du A1
- Fiche « Les verbes du parcours » : être et avoir conjugués, puis les 56 verbes du 1er et du 2e groupe rencontrés dans les 17 chapitres (je porte, j'habite, je me lève…), rangés par thème.
- Fiche « Les 23 verbes du 3e groupe » : aller, faire, prendre, vouloir, pouvoir… (infinitif + forme avec je).
- Remplace les anciennes fiches Verbes essentiels, Conjugaison, 7 verbes du 3e groupe et Verbes du quotidien dans le chapitre 17.
- Audio Denise pour les nouvelles formes ; quiz serveur mis à jour.

## v7.2 — 2026-12-11 — Illustrations A2

- Une illustration de la mascotte baguette pour chacun des 12 chapitres A2 (`img-ill/ch18.svg` à `ch29.svg`), dans le style de l'A1 (dessinées avec Gemini).
- Page A2 : chapitres numérotés de 1 à 12 ; cache `jpb-v7`.

## v7.1 — 2026-12-11 — Niveau A2 sur sa page, bonnes voix

- **Page A2 à part** : l'accueil ne montre plus que les 17 chapitres A1 ; le bouton 🎓 « Niveau A2 » ouvre une page avec les 12 chapitres A2 et leur progression. Le fil d'Ariane et le retour d'une fiche A2 ramènent à cette page.
- **Voix A2** : les mots et phrases A2 utilisent la voix Denise, comme l'A1 (l'ancienne table des audios restait en cache, d'où la voix du navigateur) ; cache `jpb-v6`.

## v7.0 — 2026-12-06 — Niveau A2

- Parcours : 12 chapitres A2 après les 17 chapitres A1 (« Nouvelles vies » … « La nature »), d'après `Progression A2.md`.
- Chaque unité : une fiche vocabulaire (mots + verbes nouveaux) et une fiche grammaire en phrases ; ~490 mots et phrases avec API, chinois, pinyin et voix.
- Quiz de fin de chapitre A2 corrigés par le serveur (`server/vocab-fr.json`, clés `a2u1` … `a2u12`).
- Nouveau fichier `data-fr-a2.js` (pris en compte par `export-vocab.js` et `gen-audio-fr.py`) ; cache `jpb-v5`.

---

## v6.50 — 2026-11-01 — Illustrations : bannière et mascotte baguette

- Accueil : bannière illustrée (la mascotte baguette entre la tour Eiffel et une pagode).
- Parcours : une vignette illustrée devant le titre de chacun des 17 chapitres.
- Images en SVG dans `img-ill/` (~85 Ko au total), nettes à toutes les tailles.

---

## v6.49 — 2026-10-22 — E-mails sans OVH : Gmail / Outlook

- Réglage fondateur : boutons « Gmail », « Outlook / Hotmail », « OVH » qui remplissent le serveur SMTP ; explication du mot de passe d'application pour envoyer depuis sa propre boîte e-mail, sans domaine ni DNS.

---

## v6.48 — 2026-10-22 — E-mail relié directement, feuille de route

- **E-mail** : on relie l'adresse directement, sans code de vérification (bouton « Relier mon e-mail »). Obligatoire à l'inscription, rappel en rouge tant qu'il n'est pas relié. L'envoi des codes de récupération reste nécessaire pour « Mot de passe oublié par e-mail ».
- **Feuille de route** : deux nouvelles étapes après la grammaire — « Avoir un nom de domaine » et « Ajouter un serveur mail ».
- **Compte** : écran de départ simple (se connecter / créer un compte / compte perdu) et récupération par code qui identifie le compte (v6.44–v6.47).

---

## v6.47 — 2026-10-22 — Compte : un écran de départ simple

- **Fenêtre Compte** : trois grands choix au départ — « 🔑 Se connecter », « ✨ Créer un compte », « 🆘 J'ai perdu mon compte ou mon mot de passe ».
- Chaque choix ouvre un écran court avec seulement les champs utiles (connexion : nom + mot de passe ; création : nom, mot de passe, e-mail, rôle ; compte perdu : code → compte trouvé → nouveau mot de passe), avec un bouton « Retour ».
- Si la connexion échoue, le message renvoie vers « Mot de passe oublié » au lieu de proposer de créer un nouveau compte (ce qui faisait perdre la progression).

---

## v6.46 — 2026-10-22 — E-mail obligatoire à l'inscription, rappels en rouge

- **Inscription** : champ e-mail obligatoire (quand l'envoi d'e-mails est actif) ; un code de vérification est envoyé tout de suite et une fenêtre permet de le saisir (ou « Plus tard »).
- **Profil → Réglages** : affiche l'adresse reliée ; sinon un message en rouge explique de la relier, et la section s'ouvre automatiquement.
- **Accueil** : bandeau rouge « Relie ton e-mail… » tant que l'e-mail n'est pas relié (masquable 7 jours).
- Serveur : l'adresse complète n'est renvoyée qu'à son propriétaire connecté.

---

## v6.45 — 2026-10-22 — E-mails : envoi par SMTP (boîte OVH)

- Nouvelle option d'envoi « SMTP » (réglage fondateur) : serveur, port, identifiant et mot de passe d'une boîte e-mail existante (ex. OVH `ssl0.ovh.net`, port 465). Meilleure délivrabilité que l'envoi direct depuis le serveur (qui est refusé par certains fournisseurs faute de nom inverse).
- Le mot de passe SMTP est enregistré côté serveur et jamais réaffiché.

---

## v6.44 — 2026-10-22 — Récupération de compte simplifiée

- **Le code identifie le compte** : l'élève saisit le code, le nom du compte s'affiche tout seul (« Compte trouvé : … »), puis il choisit son nouveau mot de passe. Plus de nom à retaper (risque d'erreur).
- Messages d'erreur plus clairs (code invalide ou expiré / mot de passe déjà pris).
- Serveur : vérification du code sans le consommer (`recover&peek`) ; correction des droits du dossier des codes de récupération (les codes créés depuis l'administration n'étaient plus enregistrés).

---

## v6.43 — 2026-10-22 — Envoi des e-mails par le serveur du site

- L'envoi des e-mails de récupération peut se faire par le serveur du site lui-même (option « Serveur du site » dans le réglage fondateur), en plus de Brevo et Resend. Messages signés (DKIM).
- Serveur : Postfix (envoi seulement, non joignable depuis Internet) et OpenDKIM installés ; envoi activé.

---

## v6.42 — 2026-10-22 — E-mail de récupération

- **Relier son e-mail** (Profil → Réglages) avec un code de vérification à 6 chiffres (15 min), adresse masquée à l'affichage, bouton « Retirer ».
- **Mot de passe oublié par e-mail** : un code de récupération (30 min, usage unique) est envoyé aux comptes reliés à l'adresse ; il se saisit dans le formulaire existant. Réponse identique que l'adresse existe ou non ; limites de demandes.
- **Fondateur** : réglage de l'envoi (Brevo ou Resend) dans Profil → Réglages ; la clé API est enregistrée côté serveur et jamais réaffichée. Tant que l'envoi n'est pas configuré, la fonction affiche « Bientôt disponible ».
- Serveur : points d'accès `email` (status, link, verify, unlink, forgot, cfg) ; l'adresse suit le compte lors d'une récupération.

---

## v6.41 — 2026-10-22 — Réinitialiser un mot de passe en un clic

- **Administration** : bouton 🔑 sur chaque élève (onglets « Ma classe » et « Élèves ») : génère un code de réinitialisation et l'affiche dans une fenêtre (code en grand, « Copier le code », « Copier le message complet » en français + chinois avec les étapes pour l'élève). Code valable 72 h, utilisable une seule fois. Le mot de passe actuel n'est jamais visible (il est chiffré).
- Onglet « Élèves » : champ de recherche par nom.

---

## v6.40 — 2026-10-21 — Tenues : plus de débordement sur les épaules

- **Cause trouvée** : tous les avatars d'une page partageaient les mêmes identifiants internes (découpe des épaules, dégradés). Quand le premier avatar était dans un élément caché (profil, fenêtre fermée), les tenues spéciales n'étaient plus découpées et dépassaient des épaules (bandeaux plats). Chaque avatar a maintenant ses propres identifiants.
- Contour fin sur les tenues claires (v6.39).

---

## v6.39 — 2026-10-21 — Tenues plus lisibles

- Les tenues spéciales (armure, combinaison d'astronaute, marinière, maillot…) ont maintenant un fin contour : elles ne disparaissent plus sur un fond clair (podium, liste, forum, messages).

---

## v6.38 — 2026-10-21 — Corrections d'affichage

- **Fiches de grammaire** : plus de chevauchements (quiz qui se recouvraient, exemples cachés sous les astuces, textes français/chinois superposés), y compris quand les réponses affichent un message ; vérifié sur les deux fiches dans les trois langues d'affichage.
- **Langue** : les textes avec mots en gras (Qui sommes-nous, Soutenir, cadeaux du classement) n'affichaient plus que du français + chinois mélangés en mode « français seul » ; corrigé. Les champs de saisie (placeholders) et info-bulles sont maintenant aussi traduits selon la langue choisie. Le titre chinois sous les fiches n'apparaît plus en mode français.
- **Administration → Ma classe** : zone de message à la largeur de l'écran.
- Aucun débordement horizontal constaté sur mobile (accueil, forum, ressources, grammaire, équipe, soutenir, classement, administration, messages).

---

## v6.37 — 2026-10-21 — Ressources s'affiche tout de suite

- La page Ressources s'affiche immédiatement ; le nombre de fiches de grammaire arrive ensuite, sans bloquer la page (elle restait vide tant que le serveur ne répondait pas).

---

## v6.36 — 2026-10-21 — Fiches : plus de grands espaces en chinois

- Quand la fiche est lue en chinois seul (ou en français seul), les éléments de l'autre langue ne laissent plus de vide : tout se resserre depuis le haut de la page.

---

## v6.35 — 2026-10-21 — Fiche des participes passés : deux rois dessinés, règles du COD, score

- **Fiche « Hugo et les rois »** : un gros roi ÊTRE gentil et un roi AVOIR maigre, méchant et fourbe (dessins) ; section « Les règles du COD » (trouver le COD avec « quoi ? / qui ? », COD avant le verbe : pronoms, « que », questions) ; 12 questions interactives, dont les cas où AVOIR s'accorde en cachette.
- **Exercices des fiches** : un score s'affiche en bas de chaque page d'exercices (« Score : 7 / 12 ») avec un bouton « Recommencer ».
- **Mise en page des fiches** : espaces trop grands supprimés à la lecture (les éléments se resserrent automatiquement, sans se chevaucher).

---

## v6.34 — 2026-10-21 — Exercices interactifs dans les fiches, fiche des participes passés

- **Quiz dans le concepteur** : nouvel élément ❓ (une question, une option par ligne, `*` devant la bonne réponse) ; à la lecture, la bonne réponse devient verte, une erreur est barrée avec « Essaie encore ».
- **Fiche BANGS** : exercice interactif (10 questions) à la place de l'exercice papier ; mise en page corrigée (textes qui se chevauchaient).
- **Fiche « Accorder le participe passé : Hugo et les rois »** refaite : cartes illustrées Roi ÊTRE / Roi AVOIR, source citée (Anne-Marie Gaignard), exemples audio, 10 questions interactives.
- Les éléments d'une fiche ne se chevauchent plus à la lecture (espacement automatique) ; les exemples n'affichent la traduction chinoise que si la langue le demande.
- **Grammaire** : la liste affiche par défaut tous les niveaux (puce « Tous »), avec le niveau sur chaque fiche.
- Serveur : les fiches acceptent les quiz et mémorisent la hauteur des éléments.

---

## v6.33 — 2026-10-21 — Fiche BANGS illustrée, voix des exemples de grammaire

- **Fiche « La place de l'adjectif : BANGS »** refaite dans le concepteur : bandeau BANGS, une carte illustrée par famille (Beauté, Âge, Nombre, Goodness, Size), exemples audio, mise en garde, **exercice** (page 2) et **corrigé** (page 3). Elle est modifiable en ligne par les administrateurs (✏️ dans la liste Grammaire).
- **Voix** : les exemples des fiches de grammaire utilisent la même voix (Denise) que le vocabulaire et la Prononciation, au lieu de la voix du navigateur. Outil `gen-gram-audio.py` pour ajouter les audios des nouveaux exemples.

---

## v6.32 — 2026-10-21 — Site plus rapide

- **Cache de fichiers (service worker)** : le site, les scripts versionnés, les audios et les images sont gardés sur l'appareil : ouvertures suivantes beaucoup plus rapides, même avec un réseau lent. Les pages restent à jour (réseau d'abord, 3 s maximum).
- Connexion anticipée au serveur de l'appli (preconnect).
- Serveur : HTTP/2 (toutes les requêtes de l'appli partagent une seule connexion) et compression des réponses de l'API.

---

## v6.31 — 2026-10-21 — Serveur de secours plus rapide

- Bascule vers le serveur de secours après 5 s (au lieu de 9 s) et mémorisation pendant 6 h (au lieu de 1 h) : moins d'attente quand le serveur principal est injoignable depuis un réseau.

---

## v6.30 — 2026-10-21 — (publication sans changement de code)

- Numéro de version seulement ; le contenu annoncé est dans la v6.31.

---

## v6.29 — 2026-10-21 — Serveur de secours

- Si le serveur principal est injoignable depuis un réseau (DNS, filtrage, VPN…), l'appli réessaie automatiquement par un second nom de domaine (`french-fast.fr`) et le mémorise une heure. Corrige les messages « Serveur injoignable » et les listes vides (grammaire, classement…) sur ces réseaux.
- Serveur : le second nom de domaine répond avec le même programme ; taille maximale d'une requête portée à 3 Mo (fiches de grammaire avec images).

---

## v6.28 — 2026-10-21 — Concepteur : titres, listes, pages ; photo du cadeau de la classe

- **Concepteur de fiches** : styles Titre 1 / 2 / 3, listes à puces et numérotées (Entrée continue la liste), fiches sur plusieurs pages (onglets de pages, « Page 1 / 2 » à la lecture).
- **Classement** : le cadeau de la Classe 2026 s'affiche avec la photo du Petit Écolier au chocolat (sans fond).
- Qui sommes-nous : description simplifiée (« outil gratuit »).
- Serveur : les éléments des fiches acceptent un numéro de page.

---

## v6.27 — 2026-10-21 — Concepteur de fiches façon Canva, administration en menu latéral, cadeau selon le groupe

- **Concepteur de fiches de grammaire** : page blanche avec éléments libres (texte, titre, exemple, astuce, image) ; déplacement avec aimantation (centre, marges, autres éléments), poignées de redimensionnement, barre d'outils flottante (taille, gras, italique, alignement dont justifié, couleur, langue), images par glisser-déposer ou collage ; lecture adaptée au téléphone.
- **Administration** : menu à gauche sur ordinateur (icônes, compteurs) ; création de classe depuis « Ma classe ».
- **Classement** : cadeau affiché selon le groupe — Classe 2026 : Petit Écolier au chocolat (illustration) ; classement général et individuels : « cadeau à définir », avec accès au forum.
- Qui sommes-nous / Soutenir : mots importants en gras ; membres sans avatar : visage par défaut ; feuille de route : effet lumineux de l'étape en cours corrigé.
- Serveur : les fiches de grammaire acceptent les éléments positionnés (x, y, largeur, taille, couleur, langue).

---

## v6.26 — 2026-10-21 — Classement en deux colonnes, « Ma classe » pour les professeurs

- **Classement** : filtres (période, groupe) dans une colonne de gauche, podium et classement à droite ; sur mobile, filtres au-dessus.
- **Administration → « Ma classe »** : chaque professeur administrateur voit uniquement les élèves de sa classe (progression, activité des 7 derniers jours, élèves inactifs, recherche) et peut **envoyer un message à toute la classe**.
- **Qui sommes-nous** : équipe complétée (tous les administrateurs) ; annonce de recrutement (designer, animation Discord) publiée dans le forum.
- Serveur : `msg=classsend` (message à une classe, réservé à son propriétaire) ; les classes renvoient l'indicateur « mine ».

---

## v6.25 — 2026-10-21 — Ordre de l'équipe, cartes compactes, gestion des fiches de grammaire

- **Qui sommes-nous** : le fondateur réordonne l'équipe (boutons ◀ ▶) ; l'ordre est partagé par tous. Cartes compactes : liens, « Modifier » et « Retirer » en icônes sur une ligne sous l'avatar.
- **Grammaire** : boutons ✏️ Modifier et 🗑 Supprimer sur chaque fiche de la liste, pour les administrateurs.
- Serveur : action `team=order` réservée au fondateur ; la liste de l'équipe est triée selon cet ordre.

---

## v6.24 — 2026-10-21 — Fiches d'équipe modifiables par chaque membre

- **Qui sommes-nous** : chaque membre de l'équipe (élève, enseignant·e, orthophoniste…) modifie sa propre fiche (fonction, présentation, liens, photo) ; son avatar est lié à son compte et se met à jour tout seul.
- Cartes de l'équipe réorganisées (avatar, nom et badge « Fondateur » sur une ligne, boutons alignés en bas) ; la couronne du badge est retirée.
- Feuille de route : les étapes « À faire » passent en gris clair.
- Serveur : la sauvegarde de fiche est ouverte aux membres de l'équipe ; la liste de l'équipe renvoie l'avatar actuel de chaque membre.

---

## v6.23 — 2026-10-21 — Badge fondateur

- Qui sommes-nous : badge 👑 « Fondateur » sur la carte du fondateur.

---

## v6.22 — 2026-10-21 — Concepteur de fiches de grammaire, avatars dans les messages, visage par défaut

- **Concepteur de fiches de grammaire** (administrateurs) : mise en page par blocs (titre, texte, exemple avec audio, astuce, image) sur une grille de 12 colonnes ; largeur ⅓ · ½ · ⅔ · 1/1 et alignement en un clic ; déplacement par glisser-déposer ou flèches ; images par glisser-déposer, collage ou import (réduites automatiquement) ; bouton « Ranger » pour l'alignement automatique ; aperçu avant enregistrement. Les anciennes fiches s'ouvrent dans le concepteur.
- **Messagerie** : avatar de chaque personne (au lieu de l'emoji), pseudo et avatar toujours à jour.
- **Visage par défaut** : retour du sourire et du regard droit (les valeurs par défaut étaient décalées d'un cran) ; les avatars touchés par ce décalage sont réparés.
- Qui sommes-nous : bouton unique « Ajouter un membre » pour les administrateurs ; tirelire 🐷 sur le bandeau Soutenir.
- Serveur : les fiches acceptent des blocs et des images (jusqu'à 1,5 Mo) ; les cartes de messagerie renvoient l'avatar.

---

## v6.21 — 2026-10-21 — Forum simplifié, messagerie en deux colonnes, feuille de route en frise

- **Forum** repensé : recherche, onglets de catégories, filtres Récentes / Populaires / Sans réponse / Mes discussions, une ligne par discussion ; modération repliée ; zone de réponse intégrée à la page ; formulaire de nouvelle discussion simplifié.
- **Messagerie** : sur grand écran, conversations à gauche et conversation ouverte au centre.
- **Prononciation** : menu du bas aligné sur celui de l'application (Parcours, Ressources, Communauté, Profil).
- **Qui sommes-nous** : feuille de route en frise horizontale (flèches, points, légende ; terminé / en cours / à faire), étapes « Niveau A1 », « Cours de prononciation » et « Ajouter l'anglais » ; ordre : équipe, feuille de route, soutenir, contribuer.
- Pages de la communauté plus larges sur grand écran, adaptées au mobile.
- **Grammaire** : les fiches fournies avec l'application sont retirées (les administrateurs ajoutent les leurs).
- Serveur : aucun changement.

---

## v6.20 — 2026-10-21 — Soutenir le projet et feuille de route

- Page **Soutenir le projet** : projet bénévole et non lucratif, dons facultatifs (Stripe, WeChat Pay, Alipay, PayPal…), frais couverts, badge 💛 « Généreux donateur » affiché dans « Qui sommes-nous » (nom ou anonyme). Moyens de don, frais et donateurs gérés par les admins.
- « Qui sommes-nous » : **feuille de route** (grammaire simplifiée, niveau A2, interface graphique, vos idées) ; Linguistes et Orthophonistes ajoutés aux contributeurs recherchés.
- Serveur : points d'accès `donate` (lecture publique, écriture admin).

## v6.19.1 — 2026-10-21 — Mise à jour immédiate

- Les fichiers du module Communauté sont maintenant rechargés dès qu'une nouvelle version est publiée (plus d'ancien menu du haut en cache pendant 10 minutes).

## v6.19 — 2026-10-21 — Interface épurée, forum, grammaire, Qui sommes-nous

- En-tête épuré : plus de XP, série ni nuage de synchronisation (alerte seulement en cas d'échec) ; boutons **Classement** et **Qui sommes-nous** bien visibles ; icône admin.
- Accueil : quêtes du jour repliables ; Ressources = Prononciation + Grammaire (nouvelle icône) ; Communauté = Forum + Boîte de messages.
- Forum à la manière d'un vrai forum : colonne auteur avec avatar, numéros de messages, citation, bouton flottant sur mobile.
- **Grammaire** : 25 fiches A1/A2 en français et en chinois (exemples audio), modifiables par les admins.
- **Qui sommes-nous** : présentation du projet, contributeurs (photo, fonction, liens au choix : LinkedIn, GitHub, site…), gestion réservée aux admins.
- Visage par défaut souriant (les anciens avatars créés avec le défaut « en colère » sont réparés) ; l'aperçu de l'avatar s'affiche dès la première modification.
- Images non glissables (pas de menu « enregistrer l'image »).

## v6.18 — 2026-10-21 — Avatar retrouvé sur un autre navigateur

- Correction : sur un navigateur neuf, la synchronisation ne reprenait pas l'avatar, les tenues ni les réglages de personnage du serveur (et pouvait les remplacer par un avatar vide). La version la plus récente gagne maintenant ; un navigateur sans avatar récupère celui du serveur. Les jours de connexion sont réunis.

## v6.17 — 2026-10-21 — Communauté, Ressources, rôles à l'inscription

- Nouvelle barre du bas : Parcours · Ressources · Communauté · Profil. Le Salon est désactivé (code conservé).
- **Communauté** : forum (annonces, suggestions, bugs, aide, cours & contenus, discussion libre ; niveaux A1/A2/B1 ; statuts ; votes ; solution ; épinglage, verrouillage, déplacement ; règles à accepter), Messages, Classement et page **Projet** (open source, contributeurs, équipe avec fonction et lien LinkedIn).
- **Ressources** : Grammaire (fiches FR/中文 avec exemples audio, éditeur pour les admins) + Prononciation.
- Signalement rapide d'une question ou d'une traduction (une feuille, 5 motifs).
- Inscription : rôles Élève / Apprenant libre / Professeur ; l'élève choisit son professeur dans la liste puis sa classe ; le professeur indique son établissement dans sa demande de droits.
- Serveur (api.php) : forum, grammaire, équipe, propriétaire des classes, liste des professeurs (admins ayant une fiche d'équipe + le premier admin). Aucune donnée d'élève modifiée.

## v6.16 — 2026-10-15 — Canapé et personnages 3D

- Canapé découpé en 3 places triées avec les personnages (plus de mauvaise superposition), coussins alignés, accoudoir droit au premier plan.
- Personnage 3D : jambes pliées en position assise, drapeau chinois agrandi, rendu corps 90 % / objet 95 %.

## v6.15 — 2026-10-15 — Personnages en vraie 3D (Three.js)

- Salon : les personnages sont rendus en 3D avec Three.js (tête sphérique avec le vrai visage, cheveux en volume, corps arrondi, ailes, capes, couronnes et auréole en polygones, objets tenus en polygones, auras en particules 3D animées), sur 8 directions, légèrement pixelisés (corps 90 %, objet 95 %). Retour automatique à l'ancien rendu si le WebGL n'est pas disponible.
- Pseudos, badge ADMIN et bulles : dessinés sur un calque net à la résolution de l'écran (plus de pixelisation).
- Menu admin du salon : réglages 3D et « Labo 3D » (aperçu isolé avec curseurs).
- Nouveaux fichiers : `lab3d.js`, `three.min.js` (Three.js r160).

## v6.14 — 2026-10-15 — Cadeau du jour

- Le cadeau s'affiche uniquement à la connexion (compte connecté) ; calendrier limité à 7 jours ; l'objet gagné est visible dans l'aperçu.

## v6.13 — 2026-10-14 — Tête et objets en volume
- Salon : la tête du personnage est maintenant plaquée sur un volume qui tourne avec lui (8 directions) ; les objets tenus ont de l'épaisseur et tournent aussi.

## v6.12 — 2026-10-14 — Salon 3D, protection contre l'aspiration
- **Salon** isométrique : plein écran, chat (Entrée), s'asseoir (canapé, tapis), personnages en vraie 3D à 8 directions qui suivent la souris (tête, vêtements, ailes, aura animée en lumière, objets tenus, badge du Parti).
- Messages : pastille de notification, icône ✉️ dans le classement ; profil : couleur de l'habit, calendrier du cadeau du jour, badge ADMIN.
- **Anti-aspiration** : pages en `noindex`, `robots.txt` ; serveur : classement visible seulement avec un compte, limite de 240 requêtes/min par adresse IP.
- `server/api.php` : salon (assis, admin, grande pièce), nom de connexion dans le classement, limitation de débit.

## v6.11 — 2026-10-14 — Salon, messagerie, Mon personnage
- **Salon** : pièce vue du dessus, avatars pixelisés qui marchent et parlent (bulles), entrée depuis l'accueil.
- **Messages** (barre du bas, à la place de « Réviser ») : conversations entre usagers, blocage, signalement.
- **Mon personnage** : équipement et inventaire sur la même page (6 emplacements, pages selon la taille de l'écran, objets de départ + objets de collection avec cadenas, couleur de l'habit), badge ADMIN animé.
- **Mon visage** : visage seul, plus compact ; le hasard ne change plus tenue/lunettes/objets ; les objets de collection ne s'y choisissent plus.
- **Calendrier du cadeau du jour** : jours présents/manqués, indice de rareté des prochains cadeaux ; raretés par origine (séries 7/30 jours, podium du mois).
- **Admin** : onglet Admins (nommer/retirer), signalements, demandes de droits ; inscription : question « élève de Baptiste ? ».
- Prononciation : barre du bas, couleurs de l'appli. `server/api.php` : messagerie, salon, signalements, demandes admin.

## v6.10 — 2026-10-14 — Signaler une erreur
- Bouton « ⚑ Signaler » dans les quiz et les cartes : l'élève connecté signale un mot ou un élément à corriger (note facultative, 10 par jour max).
- Admin : nouvel onglet « Signalements » avec bouton « Traité ».
- `server/api.php` : stockage des signalements (`report`, `reportdone`).

## v6.9 — 2026-10-14 — Page Prononciation, inscription, admin
- Nouvelle page **Prononciation** (bouton 🗣️ « Sons » dans la barre du bas) : cours, bouches, exercices, voix Denise en fichiers statiques (`prononciation/`), aux couleurs de l'appli ; admin = tous les niveaux débloqués.
- Inscription : question obligatoire « Es-tu élève de Baptiste ? » (classe si oui ; sinon utilisateur libre ou demande de droits admin, validée dans Admin → Élèves).
- Profil admin : case « ligne dorée dans le classement » ; les administrateurs ont une ligne dorée au classement.
- `server/api.php` : demandes de droits admin (`reqadmin`/`denyreq`), indicateur admin dans le classement.

## v6.8 — 2026-10-11 — Équipement façon RPG, raretés, NEW
- Nouvelle vue **⚔️ Équipement** : personnage en grand, 9 emplacements, objets possédés par emplacement, port/retrait en un clic.
- Raretés : cadeau du jour jamais super rare ; série de 7 jours = rare (2 % super rare) ; série de 30 jours = super rare ; podium du mois : 1er épique, 2e super rare, 3e super rare/rare, puis rare/commun.
- Pastille **NEW** sur les objets gagnés jamais portés.
- Test local : `?unlock=1` (uniquement sur localhost) débloque tout.

## v6.7 — 2026-10-11 — Quiz : pas de mots non vus
- Les fausses réponses ne viennent plus que du chapitre courant et des précédents (plus de « mon / ma » dans le premier quiz).
- `server/api.php` : même règle pour les quiz de fin de chapitre (à déployer sur le VPS).

## v6.6 — 2026-10-09 — Raretés selon l'origine
- Cadeau du jour : 88 % commun, 11 % rare, 1 % super rare.
- Quêtes : surtout rare (70 %), 22 % commun, 8 % super rare.
- Épique : réservé au gagnant du mois (une fois par mois).

## v6.5 — 2026-10-09 — Quiz : plus d'emoji dans les réponses
- Les choix de réponse des quiz n'affichent plus l'emoji du mot (il donnait la réponse) ; l'emoji reste dans la question.

## v6.4 — 2026-10-09 — Inventaire, coupe Mao, retraits
- **Page « Mon inventaire »** (Profil et éditeur) : toute la collection par catégorie, compteurs, filtres par rareté, objets non gagnés grisés 🔒, clic pour porter un objet possédé.
- **Coupe Mao** rangée dans Cheveux → Coupes spéciales (remplace la coiffure de base).
- Cornes de diable remplacées par une **couronne de laurier** ; bouche « Malade » retirée.

## v6.3 — 2026-10-09 — Pleine page, atelier facile, nouveaux objets
- **Profil et éditeur du personnage en pleine page** ; grand avatar dans le profil.
- **Atelier admin** pleine page : aperçu agrandi, glisser pour déplacer, molette pour la taille, flèches du clavier pour affiner.
- **Combinaison d'astronaute** : le cou passe dans le col (une partie du col derrière le cou).
- **Nouveautés** : coupe Mao, costume col Mao, drapeau chinois (en main), petit livre rouge, badge du Parti.

## v6.2 — 2026-10-09 — Tenues alignées, podium corrigé
- **Tenues fantaisie** : toutes épousent exactement la silhouette du buste (épaules, côtés, col) ; plus de décalage ni de vêtement de base qui dépasse.
- **Podium** : médaille et numéro restent dans la marche (plus de débordement en bas).

## v6.1 — 2026-10-09 — Quêtes en objets, avatars animés dans le classement
- **Les quêtes du jour récompensent par un objet à collectionner** (même rareté que le cadeau du jour) au lieu de +20 XP ; +20 XP seulement si tout est déjà débloqué.
- **Classement** : avatars animés (aura, ailes, objet en main) dans un cadre complet de 58 px qui ne déborde plus ; les très petites icônes (en-tête, barre du bas) restent sans effets.

## v6.0 — 2026-10-09 — Refonte de la personnalisation du personnage
Le personnage est maintenant construit par **emplacements** et une **pile de couches unique** : plus d'objets qui passent « au-dessus » ou « en dessous » sans logique.
- **Éditeur par emplacements** : Moi · Cheveux · Visage · Barbe (garçons) · Lunettes · Tête · Tenue · Main · Dos · Aura. Chaque emplacement montre des **vignettes recadrées sur la zone concernée** (on voit enfin ce que fait chaque choix), avec des **noms lisibles en français et en chinois** (plus de « #12 »).
- **Parcours guidé** : « ? » au départ → origine → sexe → les autres emplacements s'ouvrent.
- **Ordre d'empilement défini une fois pour toutes** : aura et ailes/cape derrière le corps ; tenue fantaisie et barbe de 2 jours **sous** le visage, la barbe et les cheveux (les cheveux longs recouvrent les épaules, la barbe passe devant le vêtement) ; lunettes ; chapeau ou accessoire de cheveux ; objet tenu en main ; effets devant.
- **Exclusivités explicites** : une seule chose sur la tête (chapeau **ou** accessoire de cheveux), une seule paire de lunettes (de base **ou** fantaisie), une seule chose dans le dos (ailes **ou** cape), une tenue (de base **ou** fantaisie). Choisir l'un retire l'autre avec un message ; rien n'est caché en silence.
- **Contenu** : 10 lunettes fantaisie, 11 accessoires de cheveux, 7 tenues fantaisie, 2 capes (derrière le corps, avec fermoir), barbe de 2 jours, lunettes de base libres et lunettes spéciales à débloquer, tenues habillées à débloquer. **83 objets** à collectionner avec le cadeau du jour (commun, rare, super rare, épique).
- **Même cadrage pour tous les avatars** (rien n'est coupé, même échelle partout) ; petites icônes (en-tête, barre du bas, classement) recadrées sur le buste.
- **Collection** : filtre « Masquer ce que je n'ai pas encore », compteurs par section ; ce que l'élève porte déjà lui est acquis.
- **Atelier admin** adapté (capes, lunettes, accessoires de cheveux, tenues) ; lunettes recalées sur les yeux.
- **Écrans bas** (téléphone en paysage) : mise en page à deux colonnes. Clavier : Entrée/Espace sur les vignettes. Un glissement du sélecteur de couleur = une seule étape « Annuler ».

## v5.1 — 2026-10-08 — Atelier admin et accessoires animés
- Positions des accessoires **réglables par l'administrateur** (atelier : aperçu agrandi, curseurs, modifications en masse, copie garçons → filles) et **enregistrées pour tous** côté serveur (`?accpos=1`).
- Podium du classement avec avatars, avatar dans la barre du bas, chapeaux redessinés, objets tenus en main (nourriture « mangée »), ailes et auras animées, effet brillant pour les objets rares, cadeau du jour avec raretés.

## v5.0 — 2026-10-08 — « Je parle baguette » et nouveaux visages
- Le site s'appelle **Je parle baguette · 我说法棍**.
- Visages **DiceBear (Avataaars)** à la place du dessin maison ; origine et sexe d'abord ; barres de progression plus visibles ; quêtes et barre du bas au style RPG.

## v4.0 — 2026-10-08 — Mobile et gamification
- Barre de navigation en bas, bouton retour, quêtes du jour, étoiles, vibrations ; classement motivant (podium, coach) ; profil très personnalisable ; premier éditeur de visages ; liaison orale de « Comment allez-vous ? ».

## v3.0 — 2026-10-08 — Progression fiable
- **Quiz de fin de chapitre corrigés par le serveur** (seuls ils comptent pour la progression et le classement), classement mensuel avec surprise du mois, chronomètre de classe avec pause des vacances, comptes à progression unique, administration par chapitre.

## v2.0 — 2026-10-08 — Comptes, classement, classes
- Comptes avec synchronisation, classement partagé, classes (Classe 2026), menu Français / 中文, chapitres dans l'ordre du cours, chronomètre du parcours, rôles administrateur gérés par le serveur.

## v1.0 — 2026-10-08 — Première version
- Vocabulaire A1 pour sinophones avec emojis, voix neuronale Microsoft, affiches du cours, quiz et répétition espacée.
