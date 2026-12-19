# Audit RGAA 4.1.2 — portfolio Mathis Certenais

**Date :** 22 octobre 2026
**Dernière mise à jour :** 19 décembre 2026 — ajout de médias, voir « Ajout du 19 décembre 2026 » en fin de document.
**Référentiel :** RGAA 4.1.2 (106 critères, 13 thématiques), source officielle DINUM.
**Périmètre :** 10 routes canoniques (FR/EN), thèmes clair et sombre, desktop et mobile, états vidéo (modale, article).
**Méthode :** axe-core (WCAG 2.1 A/AA), validateur HTML Nu (vnu), scripts Playwright (structure, clavier, reflow, 200 %, espacement, sans CSS) et vérifications manuelles.

## Résultat

| Statut | Critères |
| --- | ---: |
| Conformes (C) | 77 |
| Non conformes (NC) | 0 |
| Non applicables (NA) | 27 |
| À vérifier | 2 |
| **Applicables (C + NC + à vérifier)** | **79** |
| **Taux de conformité (C / applicables)** | **97,5 %** |
| Taux sur les critères évalués (C / (C + NC)) | **100 %** |
| Couverture (applicables / 106) | 74,5 % |

Les 2 critères en attente sont **4.5 et 4.6** (audiodescription synchronisée des médias pré-enregistrés) : l'audiodescription des diapositives du webinaire et de la conférence SC26 doit être validée ou déclarée non nécessaire.

## Détail par thématique

| Thème | C | NC | NA | À vérifier |
| --- | ---: | ---: | ---: | ---: |
| 1. Images | 6 | 0 | 3 | 0 |
| 2. Cadres | 2 | 0 | 0 | 0 |
| 3. Couleurs | 3 | 0 | 0 | 0 |
| 4. Multimédia | 7 | 0 | 4 | 2 |
| 5. Tableaux | 0 | 0 | 8 | 0 |
| 6. Liens | 2 | 0 | 0 | 0 |
| 7. Scripts | 5 | 0 | 0 | 0 |
| 8. Éléments obligatoires | 9 | 0 | 1 | 0 |
| 9. Structuration | 4 | 0 | 0 | 0 |
| 10. Présentation | 14 | 0 | 0 | 0 |
| 11. Formulaires | 8 | 0 | 5 | 0 |
| 12. Navigation | 8 | 0 | 3 | 0 |
| 13. Consultation | 9 | 0 | 3 | 0 |
| **Total** | **77** | **0** | **27** | **2** |

## Critères non applicables (27)

1.4, 1.5, 1.8 (CAPTCHA et images texte), 4.8 à 4.10 et 4.12 (médias non temporels),
5.1 à 5.8 (aucun tableau), 8.10 (aucun changement de sens de lecture),
11.5 à 11.8 et 11.12 (aucun regroupement de champs ni liste de choix, pas de modification de données),
12.3 à 12.5 (pas de plan du site ni de moteur de recherche),
13.4 à 13.6 (aucun document bureautique en téléchargement, aucun contenu cryptique).

## Preuves principales

- **axe-core : 0 violation** sur les routes auditées, dans les deux thèmes et aux deux viewports.
- **Validateur Nu : 0 erreur** sur les pages validées (index, contact, accessibilité, recherche, deux articles, contact FR).
- **Contraste AA** vérifié dans les deux thèmes, y compris les composants d'interface (bordure des champs).
- **Reflow** : aucun débordement horizontal à 320 px, 200 % de texte ni avec l'espacement WCAG.
- **Clavier / lecteur d'écran** : skip-link, `aria-current` FR/EN, focus rendu au déclencheur après fermeture des dialogues, formulaire annoncé (`aria-invalid`, `aria-describedby`).
- **Formulaires** : étiquettes, obligatoires indiqués, erreurs en ligne, suggestion email, `autocomplete`.
- **Vidéos** : sous-titres et transcriptions (entretien, hackathon, webinaire, pitch et conférence SC26), alternative textuelle pour la démo MCP muette, CC natif PeerTube.
  - **SC26** : deux vidéos auto-hébergées ajoutées le 19 décembre 2026 — le pitch de 86 s (720 × 1280, lu dans un lecteur portrait 9:16 ; vignette de carte 16:9, affiche 9:16 dans le lecteur) et la conférence WORKS 2026 de 12 min 49 (1920 × 1080, lecteur 16:9). Sous-titres WebVTT anglais et français pour les deux (21 puis 152 repères, minutages identiques d'une langue à l'autre) ; la piste par défaut suit la langue de la page. Transcription du pitch dans un bloc repliable (`<details>`) dans les deux langues ; transcription de la conférence dans des fichiers texte par langue (`sc26-talk.en.txt`, `sc26-talk.fr.txt`), avec tours de parole Host / Q / A en anglais et Animateur / Q / R en français.
  - **Conférence SC26 dans l'article** : la conférence est aussi intégrée dans une `figure` dont la vidéo est au format 16:9, après le corps de l'article, sur `/insights/exascale-astronomy-cybersecurity/` et `/fr/insights/exascale-astronomy-cybersecurity/`, avec sous-titres et lien vers la transcription de la langue de la page.
  - **Entretien ECLAT** : piste de sous-titres française ajoutée (`eclat-interview.fr.vtt`, mêmes minutages que l'anglais, piste par défaut sur `/fr/`) et transcription française (`eclat-interview.fr.txt`) liée depuis la page française.
  - **Passages inaudibles** : deux passages de la conférence SC26 sont signalés `[inaudible]` (00:00:17 et 00:11:58) dans les sous-titres et les transcriptions des deux langues. Le pitch n'en comporte aucun.
- **Sans CSS** : aucune perte de contenu sur 8 routes.

## Validation humaine restante

- Audiodescription du webinaire et des diapositives de la conférence SC26 (critères 4.5 et 4.6) : à valider ou déclarer non nécessaire. Le contenu des diapositives de la conférence n'est pas entièrement lu à voix haute, et aucune audiodescription n'existe pour cette vidéo.
- Session réelle avec lecteur d'écran (VoiceOver, NVDA) : l'arbre d'accessibilité et le clavier ont été testés, mais une session vocale réelle reste recommandée.
- Relecture finale de la transcription du webinaire (noms propres et termes techniques déjà corrigés).
- Provenance des sous-titres et transcriptions SC26 : la piste du pitch provient d'une transcription Whisper locale (modèle medium) ; celles de la conférence sont relues à la main à partir des sous-titres automatiques de la conférence et d'une transcription Whisper locale, corrigées contre l'article SC26 et la diapositive, les noms propres mal entendus étant reconstitués à partir de l'article SC26. Les pistes et transcriptions françaises sont des traductions des pistes anglaises relues, aux mêmes minutages.
- Écoutes de contrôle restantes sur les sous-titres anglais de la conférence SC26 : « quick confession » (00:00:22), les passages `[inaudible]` (00:00:17 et 00:11:58), « ephemeral buffers » (00:05:45) et le nom prononcé à 00:07:53 (« European Initiative for Science Cloud » ou « European Open Science Cloud »). Pour les passages non marqués `[inaudible]`, les sous-titres anglais conservent ce que les sous-titres automatiques de la conférence et Whisper local ont entendu.
- Propos oraux non vérifiés : les sous-titres et transcriptions reproduisent mot pour mot des remarques de l'orateur que l'article n'étaye pas (« green light », « biggest one in France », « internal network »). Ce sont des propos rapportés, pas des affirmations vérifiées.
- Modale portrait du pitch, `figure` de la conférence dans l'article et bloc repliable de transcription : le contrôle au navigateur (Chromium) est fait ; axe-core, le validateur HTML Nu et une session réelle avec lecteur d'écran (VoiceOver, NVDA) restent à passer sur ces trois états.

## Ajout du 19 décembre 2026

- **Médias** : deux vidéos SC26 dans la section « À regarder et à écouter » (`/videos`, `/fr/videos` et section d'accueil, avant les quatre cartes existantes) et en fin de l'article `/insights/exascale-astronomy-cybersecurity/` pour la conférence ; pistes et transcriptions françaises ajoutées pour l'entretien ECLAT et les deux vidéos SC26.
- **Routes et dépendances** : aucune nouvelle route (`/videos`, `/fr/videos` et les routes de l'article existaient déjà dans `route-manifest.json`), aucune nouvelle dépendance.
- **Critères** : le tableau par thématique et le décompte ne changent pas (79 applicables, 77 conformes, 0 non conforme, 27 non applicables, 2 à vérifier). Seuls le périmètre des preuves du thème 4 et l'objet de l'attente 4.5/4.6 changent.
- **Vérifié le 19 décembre 2026** : `VITE_SITE_URL=https://mathiscertenais.com pnpm check` sous Node 24.18.0 et pnpm 10.28.2 — eslint, tsc, `check:routes` → « Validated 40 canonical routes, 36 legacy aliases, 65 public assets. », build et pré-rendu → « Wrote dist/sitemap.xml listing 40 indexable routes. », `check:dist` → « Validated 40 canonical routes, 36 legacy aliases, 65 public assets, prerendered shells, and dist output. » — code de sortie 0.
- **Vérifié au navigateur (Chromium)** sur `dist/` servi par `vite preview` : `/videos` et `/fr/videos` affichent les six cartes dans l'ordre ; le pitch ouvre le panneau portrait 9:16 (panneau et cadre de base `video-modal__panel` / `video-modal__frame`) avec l'affiche 9:16 et la piste de sous-titres par défaut de la langue de la page (English sur les pages EN, Français sur les pages FR, les deux pistes listables) ; la conférence ouvre le panneau 16:9 ; le bloc `details` de transcription est atteignable dans l'ordre de tabulation de la modale et s'ouvre avec Entrée ; Échap ferme et rend le focus à la carte ; la `figure` de l'article est présente dans les deux langues avec sa légende finale et le lien de transcription de la locale (HTTP 200) ; `/accessibility` et `/fr/accessibility` portent les limites et le paragraphe d'audit mis à jour ; les quatre cartes existantes s'ouvrent toujours en 16:9 ; aucune erreur de console.
- **Contenus et médias** : dimensions, durées et nombre de repères ; parité des repères EN/FR et minutages identiques (pitch 21/21, conférence 152/152, entretien 53/53) ; texte des VTT identique au TXT ou à la transcription en ligne ; toutes les ressources référencées sont présentes dans `dist/` ; positions des passages `[inaudible]`.
- **Non vérifié pour cet ajout** : axe-core, le validateur HTML Nu et une session réelle avec lecteur d'écran (VoiceOver, NVDA) sur la modale portrait, la `figure` de l'article et le bloc repliable de transcription ; le comportement de GitHub Pages (requêtes partielles par plage d'octets pour la vidéo de 45 Mo, type MIME `text/vtt`) ; la politique de lecture automatique avec son dans un navigateur avec interface.
