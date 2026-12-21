# Audit RGAA 4.1.2 — portfolio Mathis Certenais

**Date :** 22 octobre 2026
**Dernière mise à jour :** 21 décembre 2026 — ajout des CV PDF tagués en téléchargement (voir « Ajout du 21 décembre 2026 — CV en téléchargement ») ; le ré-audit du 19 décembre reste décrit en fin de document.
**Référentiel :** RGAA 4.1.2 (106 critères, 13 thématiques), source officielle DINUM, et WCAG 2.2 niveaux A/AA.
**Périmètre :** 40 routes canoniques (EN/FR), thèmes clair et sombre, desktop et mobile, états vidéo (modale portrait/landscape, figure d'article) et transcriptions.
**Méthode :** axe-core 4.10.2 (règles WCAG 2.0/2.1/2.2 A/AA) sur les pages rendues, validateur HTML Nu (vnu.jar 26.12.17), scripts Chromium (CDP) pour clavier, focus, reflow, espacement du texte, tailles de cible et états dynamiques, et vérifications manuelles.

## Résultat

| Statut | Critères |
| --- | ---: |
| Conformes (C) | 80 |
| Non conformes (NC) | 0 |
| Non applicables (NA) | 26 |
| À vérifier | 0 |
| **Applicables (C + NC + à vérifier)** | **80** |
| **Taux de conformité (C / applicables)** | **100 %** |
| Taux sur les critères évalués (C / (C + NC)) | **100 %** |
| Couverture (applicables / 106) | 75,5 % |

Les critères **4.5 et 4.6** (audiodescription synchronisée des médias pré-enregistrés) sont conformes : une audiodescription est produite pour la conférence SC26, le webinaire ECLAT et la démo MCP muette (voir Preuves), et déclarée non nécessaire, avec justification, pour le pitch SC26, l'entretien ECLAT et le hackathon. Cet audit reste partiel : il ne constitue pas une certification RGAA.

## Détail par thématique

| Thème | C | NC | NA | À vérifier |
| --- | ---: | ---: | ---: | ---: |
| 1. Images | 6 | 0 | 3 | 0 |
| 2. Cadres | 2 | 0 | 0 | 0 |
| 3. Couleurs | 3 | 0 | 0 | 0 |
| 4. Multimédia | 9 | 0 | 4 | 0 |
| 5. Tableaux | 0 | 0 | 8 | 0 |
| 6. Liens | 2 | 0 | 0 | 0 |
| 7. Scripts | 5 | 0 | 0 | 0 |
| 8. Éléments obligatoires | 9 | 0 | 1 | 0 |
| 9. Structuration | 4 | 0 | 0 | 0 |
| 10. Présentation | 14 | 0 | 0 | 0 |
| 11. Formulaires | 8 | 0 | 5 | 0 |
| 12. Navigation | 8 | 0 | 3 | 0 |
| 13. Consultation | 10 | 0 | 2 | 0 |
| **Total** | **80** | **0** | **26** | **0** |

## Critères non applicables (26)

1.4, 1.5, 1.8 (CAPTCHA et images texte), 4.8 à 4.10 et 4.12 (médias non temporels),
5.1 à 5.8 (aucun tableau), 8.10 (aucun changement de sens de lecture),
11.5 à 11.8 et 11.12 (aucun regroupement de champs ni liste de choix, pas de modification de données),
12.3 à 12.5 (pas de plan du site ni de moteur de recherche),
13.5 et 13.6 (aucun contenu cryptique).

## Preuves principales

- **axe-core 4.10.2 : 0 violation** sur le balayage des 40 routes canoniques (1440 × 900, thème clair), sur la matrice 14 routes × 2 thèmes × 2 viewports (56 exécutions) et sur 18 états dynamiques (modales pitch, conférence, entretien, webinaire, démo MCP ; transcription dépliée ; figure d'article ; erreurs du formulaire de contact). Avant correctifs : 2 violations `target-size` sur `/resume` et `/fr/resume` ; après : 0. Quelques résultats « incomplete » techniques subsistent sur les états (iframe tierce PeerTube `frame-tested`, `video-caption` sur la piste native, `color-contrast` sur dégradés et éléments décoratifs ; 7 à 8 selon les passages) : ils ne sont pas concluants, pas des violations.
- **Validateur Nu (vnu.jar 26.12.17) : 0 erreur** sur les pages rendues, 18 instantanés. Avant correctifs : 6 erreurs (lien `<a>` enfant direct de `<figure>` dans la figure de l'article exascale EN/FR ; `autocomplete` invalide et `aria-hidden` sur un ancêtre de champ pour le honeypot du formulaire de contact EN/FR) ; après : 0 erreur. Quatorze avertissements de bonne pratique préexistants subsistent (article masqué de la carte de visite sans titre, sections sans titre sur recherche/à propos, mises en page de CV) ; les coquilles prérendues sont à 0 erreur, 0 avertissement.
- **Contraste** : jetons texte et composants en clair/sombre ; nouveaux anneaux de focus blancs `--focus-on-dark` dans les surfaces sombres (modale vidéo, lightbox) : 11,07:1 en clair, 18,33:1 en sombre (avant 1,61:1) ; lightbox 12,24:1 (avant 1,78:1) ; anneaux des pages ≥ 5,47:1.
- **Clavier / focus** : le piège de focus de la modale inclut `summary` (transcriptions atteignables), Entrée déplie, Échap ferme et rend le focus à la carte ; focus vidéo non rogné (anneau à deux tons) ; retour du focus dans la lightbox ; parcours identiques en clair/sombre.
- **Reflow / espacement** : aucun débordement horizontal à 320 px avec les espacements WCAG sur les 40 routes après `overflow-wrap: anywhere` dans la prose d'article (débordements corrigés : 16 px exascale, 6 px ai-lab, paragraphe MCP).
- **Cibles** : liens de la colonne CV ≥ 26 px ; contrôles de modale (fermer, source, transcription, summary) et liens de section ≥ 24 px (WCAG 2.5.8).
- **Vidéos** : sous-titres et transcriptions (entretien, hackathon, webinaire, pitch et conférence SC26 ; pistes EN/FR pour l'entretien et les vidéos SC26 ; pistes par défaut selon la langue de la page ; piste française du hackathon désormais activée par défaut), alternative textuelle pour la démo MCP muette, CC natif PeerTube.
  - **SC26** : pitch de 86 s (720 × 1280, lecteur portrait 9:16 ; vignette de carte 16:9, affiche 9:16 dans le lecteur) et conférence WORKS 2026 de 12 min 49 (1920 × 1080, lecteur 16:9), auto-hébergés. Sous-titres WebVTT anglais et français (21 puis 152 repères, minutages identiques d'une langue à l'autre) ; transcription du pitch dans un bloc repliable (`<details>`) dans les deux langues, transcription de la conférence en fichiers texte par langue (`sc26-talk.en.txt`, `sc26-talk.fr.txt`), avec tours de parole Host / Q / A en anglais et Animateur / Q / R en français.
  - **Conférence SC26 dans l'article** : figure vidéo 16:9 en fin d'article sur `/insights/exascale-astronomy-cybersecurity/` et `/fr/insights/exascale-astronomy-cybersecurity/`, avec sous-titres, lien vers la transcription de la langue de la page et les versions audiodécrites.
  - **Entretien ECLAT** : piste française (`eclat-interview.fr.vtt`, mêmes minutages que l'anglais) et transcription française (`eclat-interview.fr.txt`) liées depuis la page française.
  - **Passages inaudibles** : deux passages de la conférence SC26 sont signalés `[inaudible]` (00:00:17 et 00:11:58) dans les sous-titres et les transcriptions des deux langues ; le pitch n'en comporte aucun.
- **Audiodescription (RGAA 4.5/4.6, WCAG 1.2.5)** :
  - **Non nécessaire, justifié** : pitch SC26 (plan unique tête/épaules, contenu intégralement parlé de 00:00.030 à 01:25.640, décor seulement), entretien ECLAT (tête/épaules au jardin, récit continu parlé), hackathon (entretiens et plans de coupe, message parlé).
  - **Produite**, fichiers auto-hébergés dans `public/files/audio-description/` et liés depuis la modale (et la figure d'article pour la conférence) :
    - **Conférence SC26** : `sc26-talk-ad.en.mp4` (24,0 Mo, H.264 1280×720 30 i/s, AAC 128 kb/s, 769,17 s) et `sc26-talk-ad.fr.mp4` (24,0 Mo). Narration synthétisée (voix système `Daniel` en anglais / `Thomas` en français) à partir de 35 segments par langue, calés sur les diapositives ; l'audio d'origine est atténué sous la narration (compresseur à déclenchement latéral, environ −17 dB mesurés sous la parole). Elle couvre les informations visuelles non dites : valeurs non lues du tableau « Workflow & the Numbers » (téléchargement SURFsara 137,9 Mo/s, EOSC 51,85, CNRS Drive 52,36 ; passage à l'échelle 68,8 / 14,4 / 10,2 / 8,7 h ≈ 7,9× ; envoi EOSC 28,73, CNRS Drive 13,81 ≈ 2,5× plus stable ; latence API 0,25 / 0,50 / 0,96 s), schémas d'architecture, étude de cas, conséquences opérationnelles, conclusion et remerciements.
    - **Webinaire ECLAT** : `eclat-webinar-ad.fr.m4a` (29,6 Mo, AAC 81 kb/s 48 kHz stéréo, 2884,42 s), 68 segments en français décrivant les diapositives non lues (cartes de nœuds, diagrammes, tableau TOP500, chiffres d'Alice Recoque, schéma Exa-AToW, transactions, tickets) ; audio d'origine atténué d'environ 18 dB sous la narration. Source du webinaire : astrotube.obspm.fr (ECLAT), licence CC BY-NC-SA ; la version audiodécrite est un dérivé hébergé sur le site, lié sous le lecteur PeerTube (l'iframe tierce reste hors du contrôle du site).
    - **Démo MCP muette** : `mcp-demo-ad.en.mp4` et `mcp-demo-ad.fr.mp4` (6,97 Mo et 6,93 Mo, H.264 1920×1044 30 i/s, 121,83 s), 11 segments par langue couvrant l'écran (OpenCode, questions, appels d'outils, tableaux de paramètres, fichier YAML d'exemple, conseil d'exécution à blanc).
  - **Vérifications** : durées identiques aux sources ; crêtes ≤ −1,2 dBFS (aucun écrêtage) ; présence de la narration mesurée par RMS (+11 à +73 dB au-dessus de la référence selon les fenêtres) ; minutages de segments contrôlés sans chevauchement.
- **Langue** : clés ajoutées dans `src/locales.ts` dans les deux langues et chaînes anglaises codées en dur supprimées des pages FR (modales vidéo, « Plus d'articles », 404, titres et textes alternatifs). Restent volontairement non traduits : l'étiquette du honeypot (« Company »), l'objet de l'e-mail sortant, les noms propres (LinkedIn, Mathis Certenais, « M. ») et le numéral 404.
- **Sans CSS** : aucune perte de contenu sur 8 routes.

## Validation humaine restante

- Session réelle avec lecteur d'écran (VoiceOver, NVDA) : l'arbre d'accessibilité, axe et les parcours clavier ont été vérifiés ; une session vocale réelle reste recommandée.
- Validation PDF/UA-2 des deux CV : faite avec veraPDF (binaire 1.30.0, paquet Homebrew 1.30.4 ; PASS, deux CV) ; la lecture est vérifiée par l'arbre d'accessibilité de Chromium et l'ordre de la structure taguée, pas avec un vrai lecteur d'écran ; défauts relevés : la structure du CV industriel répète la ligne de titre et porte des liens fantômes (tagging `moderncv`), les CV n'ont pas de titres de section tagués, les étiquettes de section de `/resume` sont des `<p>` et non des titres, et la colonne latérale précède le contenu principal dans l'ordre du DOM.
- Écoute humaine des narrations d'audiodescription (voix de synthèse) : scripts écrits à partir des diapositives, des sous-titres et de l'article, pose calée sur les minutages ; une relecture et une écoute humaines restent recommandées.
- Relecture finale de la transcription du webinaire (noms propres et termes techniques déjà corrigés).
- Provenance des sous-titres et transcriptions SC26 : Whisper local et sous-titres automatiques de la conférence, corrigés contre l'article et la diapositive ; traductions françaises aux mêmes minutages. Écoutes de contrôle restantes sur les sous-titres anglais : « quick confession » (00:00:22), passages `[inaudible]` (00:00:17 et 00:11:58), « ephemeral buffers » (00:05:45), et le nom prononcé à 00:07:53 (« European Initiative for Science Cloud » ou « European Open Science Cloud »).
- Propos oraux non vérifiés reproduits mot pour mot dans les sous-titres (« green light », « biggest one in France », « internal network »).
- Contenus tiers (PeerTube, LinkedIn) et comportement de GitHub Pages (requêtes par plage d'octets pour les vidéos, type MIME `text/vtt` et `audio/mp4`) non testés.

## Ré-audit et ajout du 19 décembre 2026

- **Médias et audiodescriptions** : deux vidéos SC26 (pitch de 86 s, conférence de 12 min 49) avec sous-titres et transcriptions anglais et français ; versions audiodécrites de la conférence SC26 (EN/FR), du webinaire ECLAT (FR) et de la démo MCP muette (EN/FR) ; audiodescription déclarée non nécessaire pour le pitch SC26, l'entretien ECLAT et le hackathon.
- **Internationalisation et correctifs** : clés ajoutées dans `src/locales.ts` dans les deux langues et chaînes anglaises codées en dur supprimées des pages FR (modales vidéo, « Plus d'articles », 404, titres et textes alternatifs) ; correctifs d'accessibilité issus du ré-audit (cibles des liens de la colonne CV, anneaux de focus sur surfaces sombres, structure de la `figure` d'article, attributs du honeypot, `overflow-wrap` de la prose d'article, piste de sous-titres par défaut, `summary` dans le piège de focus de la modale).
- **Routes et dépendances** : aucune nouvelle route (`/videos`, `/fr/videos` et les routes de l'article existaient déjà dans `route-manifest.json`), aucune nouvelle dépendance.
- **Critères** : le décompte change par rapport à l'audit d'octobre — 79 conformes sur 79 applicables, 0 non conforme, 0 à vérifier, 27 non applicables, 100 %. Le thème 4 (Multimédia) passe à 9 conformes et 4 non applicables ; les autres thèmes sont inchangés. Cet audit reste partiel et ne constitue pas une certification RGAA.
- **Vérifié le 19 décembre 2026** : axe-core 4.10.2 (0 violation sur les 40 routes canoniques, la matrice 14 routes × 2 thèmes × 2 viewports et 18 états dynamiques ; 2 violations `target-size` avant correctifs sur `/resume` et `/fr/resume`, 0 après ; résultats « incomplete » techniques non concluants, 7 à 8 selon les passages) ; validateur Nu (vnu.jar 26.12.17) sur les pages rendues, 18 instantanés (6 erreurs avant correctifs, 0 après ; 14 avertissements de bonne pratique préexistants ; coquilles prérendues : 0 erreur, 0 avertissement) ; scripts Chromium (CDP) et vérifications manuelles (contraste, focus, clavier, reflow, espacement du texte, tailles de cible, sous-titres, audiodescriptions). `VITE_SITE_URL=https://mathiscertenais.com pnpm check` sous Node 24.18.0 et pnpm 10.28.2 : eslint, tsc, `check:routes` → « Validated 40 canonical routes, 36 legacy aliases, 70 public assets. », build et pré-rendu → 76 shells + 404, « Wrote dist/sitemap.xml listing 40 indexable routes. », `check:dist` → « Validated 40 canonical routes, 36 legacy aliases, 70 public assets, prerendered shells, and dist output. » ; axe-core 4.10.2 rejoué sur le `dist/` construit (balayage 40 routes, matrice 56 passages, 18 états : 0 violation) ; Nu (vnu.jar 26.12.17) sur 23 instantanés rendus : 0 erreur.
- **Non vérifié pour cet ajout** : session réelle avec lecteur d'écran (VoiceOver, NVDA), écoute humaine des narrations d'audiodescription (voix de synthèse), relecture finale de la transcription du webinaire, écoutes de contrôle des sous-titres anglais SC26, contenus tiers (PeerTube, LinkedIn) et comportement de GitHub Pages (requêtes par plage d'octets pour les vidéos, types MIME `text/vtt` et `audio/mp4`).

## Ajout du 21 décembre 2026 — CV en téléchargement

- **Documents** : deux CV PDF sont publiés sur le site, `public/files/cv/cv-industrial.pdf` (256 778 octets, 1 page) et `public/files/cv/cv-academic.pdf` (159 136 octets, 2 pages), copies exactes des PDF de `cv-mathis-certenais` (`industrial/cv.pdf`, `academic/cv.pdf`) ; ils sont liés depuis `/resume` et `/fr/resume` avec des libellés explicites, `target="_blank"` et l'avertissement de nouvel onglet (RGAA 13.2) ; les PDF sont en anglais, ce que précisent les libellés français (« PDF, en anglais »).
- **PDF tagués** : l'export est produit par LaTeX (`\DocumentMetadata{lang=en-GB,tagging=on}`) dans `cv-mathis-certenais` (`academic/cv.tex`, `industrial/cv.tex`) ; la présence d'un arbre de structure (`/StructTreeRoot`), de `/MarkInfo` et de la langue (`/Lang` = `en-GB`) est vérifiée sur les objets décompressés ; les listes sont adaptées au tagging LaTeX (options de bloc `left-margin`, `item-vspace`, `topsep`, `para-vspace`, `partopsep`) ; le rendu est contrôlé après conversion en images : le CV industriel est identique à l'ancien PDF (positions identiques), le CV académique compte 2 pages avec une page 1 identique au pixel près.
- **Validation PDF/UA-2** : `veraPDF` (binaire 1.30.0, paquet Homebrew 1.30.4, lancé avec `--flavour ua2`) déclare les deux CV conformes au profil PDF/UA-2 + Tagged PDF (`isCompliant="true"`, « PDF file is compliant with Validation Profile requirements. », 1728 règles passées, 0 échec) après ces changements dans `cv-mathis-certenais` : `\DocumentMetadata{…,pdfstandard=ua-2}` (identifiant PDF/UA-2 dans le XMP et `DisplayDocTitle true`), `\hypersetup{pdftitle…,pdfauthor…}` pour le CV académique (XMP `dc:title`), et pour le CV industriel `\moderncvicons{letters}` et `\renewcommand*{\labelitemi}{…\textbullet}` (les glyphes FontAwesome et MarVoSym n'avaient pas de correspondance Unicode) ; `cv-industrial.pdf` émet des avertissements de MCID imbriqués avant son verdict.
- **Lecture et structure** : arbre d'accessibilité de Chromium (`Accessibility.getFullAXTree`) sur `/`, `/resume`, `/fr/resume`, `/accessibility` et `/fr/accessibility` : un seul `h1` par page, repères, tous les liens et images nommés, les deux liens CV portent leur avertissement de nouvel onglet masqué ; extraction du texte dans l'ordre de la structure (pikepdf et pdfminer.six) des deux CV : `cv-academic.pdf` se lit dans l'ordre du document (sections présentes, liens résolus), mais ses titres de section sont des `<P>` simples et les cellules de tableau ne sont pas des `TH` ; `cv-industrial.pdf` répète la ligne de titre trois fois (un `P` et deux éléments `Link` fantômes sans destination, avec `OBJR` pendant), lit les icônes de lettre (`M`, `E`, `W`, `in`) comme du texte et ne porte aucun titre. Limites connues à corriger : sur `/resume`, les étiquettes de section (CV, Experience & Education, Publication, Presentations, Certifications) sont des `<p class="section-label">` et non des titres, et la colonne latérale précède le contenu principal dans l'ordre du DOM.
- **Critères** : 13.3 (version accessible du document bureautique en téléchargement — le PDF tagué lui-même) et 13.4 (la version accessible offre la même information) deviennent applicables et conformes ; 13.5 et 13.6 restent non applicables (aucun contenu cryptique). Le décompte passe à 80 conformes sur 80 applicables (100 %), 0 non conforme, 0 à vérifier, 26 non applicables, couverture 75,5 % (80/106) ; le thème 13 (Consultation) passe à 10 conformes et 2 non applicables, les autres thèmes sont inchangés. Cet audit reste partiel et ne constitue pas une certification RGAA.
- **Vérifié le 21 décembre 2026** : `VITE_SITE_URL=https://mathiscertenais.com pnpm check` sous Node 24.18.0 et pnpm 10.28.2 (eslint, tsc, `check:routes` → « Validated 40 canonical routes, 36 legacy aliases, 73 public assets. », build, pré-rendu, `check:dist` → « Validated 40 canonical routes, 36 legacy aliases, 73 public assets, prerendered shells, and dist output. ») ; `scripts/browser-check.mjs` sur `/resume`, `/fr/resume`, `/contact`, `/about`, `/accessibility` et `/fr/contact`, `/fr/about`, `/fr/accessibility` : DOM rendu, aucune erreur console ; deux liens CV sur `/resume` et `/fr/resume` avec `target="_blank"` et `rel="noreferrer"`, avertissement de nouvel onglet masqué dans le lien ; pages d'accessibilité rendues avec les décomptes à jour (80 conformes sur 80 applicables, 26 non applicables) et la mention des CV en PDF tagués ; PDF servis en `application/pdf` avec les tailles attendues et des SHA-256 identiques aux sources ; contrôle structurel des PDF (objets décompressés : `/StructTreeRoot`, `/MarkInfo`, `/Lang` = `en-GB`).
- **Non vérifié pour cet ajout** : session réelle avec lecteur d'écran (VoiceOver, NVDA) pour le site et les deux PDF, lecture humaine des PDF.
