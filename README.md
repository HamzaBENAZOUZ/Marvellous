# English Heroes

Application web (installable, hors ligne) et Android pour apprendre l'anglais en 8 aventures d'environ 2 h, pour un enfant francophone de 11 ans (niveau A1-A2). Même principe qu'English Fighter, avec un univers original, de nouveaux mots, phrases, expressions et histoires.

**Jouer :** https://hamzabenazouz.github.io/Marvellous/

La ville de Port Lumen est protégée par la Comet Crew, huit héros originaux. Chaque jour, un héros aide le joueur contre un vilain qui mélange un son anglais.

| Jour | Thème | Son | Héros | Vilain |
|---|---|---|---|---|
| 1 | Décrire quelqu'un | CH / SH | Captain Courage | Mister Shush |
| 2 | Que se passe-t-il ? (-ing) | NG | Hawk | Madame Gong |
| 3 | La maison | OO court / long | IRoy | Baron Goo |
| 4 | Le corps et la santé | dernière consonne | Rocko | Snip the Tailor |
| 5 | L'heure et les transports | AY / E | Mischief Man | Lady Delay |
| 6 | Métiers et habitudes | -S de he / she | Inky | Swipe the Magpie |
| 7 | Vêtements et achats | OH / O | Thoto | Lord Groan |
| 8 | Le futur, mission finale | révision | Mystic Man | Professor Muddle |

## Parler d'abord

- **Read Aloud** et **Acting Time** : l'enfant lit un journal puis double le cartoon, phrase après phrase, sans toucher l'écran.
- 3 essais au plus par mot ou phrase, le meilleur est gardé ; chaque essai rapporte des gemmes.
- Notation bienveillante par défaut (`kindScore` dans `js/speech.js`), réglable dans l'espace Parents. Les mots pièges (chair / share) restent signalés.

## Fichiers

- `js/content.js` (jours, équipe, planning), `js/comic.js` (histoires), `js/episodes.js` (cartoons), `js/aloud.js` (lecture à voix haute).
- `js/art.js` : tous les dessins, en SVG. Images, noms et logo modifiables dans la page **Heroes** de l'app.
- `js/coach.js`, `js/cartoon.js`, `js/app.js` : lecteur à voix haute, lecteur de cartoons, écrans.
- `js/phonedict.js` : prononciations du mode expert (CMUdict, licence BSD).

## Données (Supabase, projet partagé)

Les comptes sont ceux d'English Fighter (`fighter_accounts`, `e4k_learners`). Tout le reste est séparé, dans les tables et fonctions `fighter_hero_*` (RLS sans policy, accès par RPC avec le code joueur).

English Fighter est publié sur la même origine (`github.io`) : ici, les clés locales commencent par `eh_`, la base IndexedDB s'appelle `english-heroes` et les caches commencent par `eh-`.

## Mises à jour

À chaque version, changer ensemble `WEB_VERSION` (`js/app.js`), `version.json` et `CACHE` (`sw.js`). Un ajout sur `main` publie le site et construit l'APK (release `native-latest`), que l'app Android propose d'installer.

En local : `python3 -m http.server`, puis http://localhost:8000.
