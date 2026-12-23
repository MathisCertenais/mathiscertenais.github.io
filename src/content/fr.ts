import type {
  ArticleItem,
  ProofPoint,
  ResearchChainStep,
  ResearchChapter,
  ResearchFigure,
  ResearchPerspective,
  VideoCaption,
  VideoItem,
} from './en.ts'
import { articleItems as englishArticles, videoItems as englishVideos } from './en.ts'
import type { ArticleBlock } from './en.ts'

/**
 * Contenu français du site.
 *
 * Deux principes : dire les choses en français plutôt que les calquer, et ne
 * rien inventer. « Workflow » reste « workflow », « storage »
 * devient « stockage », « HPC » s'écrit « calcul haute performance » dans la
 * prose. Les noms propres, les sigles institutionnels (IRISA, NumPEx, ECLAT,
 * SKA, LOFAR, GENCI, CINES, IDRIS, TGCC) et les titres d'œuvres restent
 * inchangés.
 *
 * Les neuf corps d’articles sont traduits. Celui de la cybersécurité reste
 * composé — les blocs traduits ouvrent le texte, la fin vient encore de
 * l’anglais — et sa bibliographie reste en anglais pour de bon.
 */

export const identity = {
  name: 'Mathis Certenais',
  shortRole: 'Chercheur en informatique · Doctorant',
  headline: ['Logistique des données.', 'Workflows à l’exascale.'],
  description:
    'Chercheur en informatique travaillant sur le calcul haute performance et les workflows scientifiques répartis entre plusieurs centres, pour la radioastronomie.',
  location: 'Rennes, Bretagne, France',
  email: 'mathiscertenais@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mathiscertenais',
} as const

export const businessCard = {
  affiliation: 'Doctorant · IRISA, Université de Rennes · Ingénieur diplômé',
  tagline: 'Calcul haute performance · Workflows · Logistique des données · IA',
  phone: '+33 6 48 22 83 30',
  phoneHref: 'tel:+3364822830',
  linkedinLabel: 'linkedin.com/in/mathiscertenais',
  website: 'https://mathiscertenais.com',
  websiteLabel: 'mathiscertenais.com',
  portrait: '/images/mathis/mathis-portrait.webp',
  qr: '/images/mathis/qr/mathiscertenais-com.svg',
} as const

export const sourceLinks = {
  arxiv: 'https://arxiv.org/abs/2509.03075',
  eclatInterview:
    'https://eclat-lab.fr/en/at-the-heart-of-data-logistics-for-astronomy-interview-with-mathis/',
  eclatHackathon:
    'https://eclat-lab.fr/en/international-hackathon-in-rennes-on-ddfacet-and-rims/',
  eclatPartners: 'https://eclat-lab.fr/en/partners/',
  eclatWorkshop: 'https://eclat-lab.fr/en/technical-workshop-2025-and-hackathon/',
  eclatWebinar: 'https://eclat-lab.fr/webinaire-hpc-as-a-service-for-radio-astronomy/',
  astrotubeWebinar: 'https://astrotube.obspm.fr/w/35dTv8mmaSdm36uEFtCnZz',
  linkedin: identity.linkedin,
  numpex: 'https://numpex.org/data-logistics-for-radio-astronomy/',
  numpexYoungpex: 'https://numpex.org/youngpex/',
  inpexWorkshop: 'https://inpex.science/workshop/2025-inpex-workshop/',
  inpexSlides: 'https://inpex.science/wp-content/uploads/sites/5/2025/04/25A6391.pdf',
  sc26Paper: 'https://doi.ieeecomputersociety.org/10.1109/SCW72768.2026.00093',
} as const

export const proofPoints: ProofPoint[] = [
  {
    kind: 'community',
    title: 'Recherche doctorale',
    description:
      'Spécialisé dans la gestion des données des workflows, avec un accent sur la gouvernance et la cybersécurité dans les environnements de calcul intensif.',
  },
  {
    kind: 'mentor',
    title: 'Travaux publiés',
    description:
      'Auteur d’un article évalué par les pairs intitulé « Enabling Radio Astronomy to Use French Supercomputers », publié à la Supercomputing Conference.',
    links: [{ href: sourceLinks.sc26Paper, label: 'Article IEEE' }],
  },
  {
    kind: 'speaker',
    title: 'Collaboration scientifique',
    description:
      'Travaille pour le programme de recherche NumPEx « Digital for Exascale » et le laboratoire commun ECLAT à la conception des futurs workflows de la radioastronomie.',
    links: [
      { href: 'https://eclat-lab.fr/en/', label: 'ECLAT' },
      { href: 'https://numpex.org/', label: 'NumPEx' },
    ],
  },
]

export const researchKeywords = [
  'Logistique des données',
  'Workflows inter-sites',
  'Gouvernance et sécurité',
  'Traçabilité et FAIR',
  'Calcul intensif comme service',
] as const

export const researchThesis = {
  label: 'Thèse de doctorat',
  title: 'Systèmes de systèmes collaboratifs pour la logistique des données scientifiques',
  context: 'IRISA · Université de Rennes',
  programme: 'NumPEx « Numérique pour l’Exascale » · laboratoire commun ECLAT',
  summary:
    'Les grands instruments scientifiques produisent aujourd’hui plus de données qu’un site unique ne peut en recevoir, en traiter ou en conserver. Transformer ces flux en produits exploitables suppose des workflows qui traversent des instruments, des centres de calcul, des plateformes de stockage et des réseaux de recherche — chacun sous une administration différente, dans un pays différent et sous une loi différente. Cette thèse étudie la conception de cette logistique des données : comment la modéliser, comment l’optimiser, de quelles métadonnées elle a besoin, et comment l’exposer aux utilisateurs sans masquer les exigences qui garantissent des résultats sûrs et reproductibles.',
} as const

export const researchChapters: ResearchChapter[] = [
  {
    label: 'Le problème',
    heading: 'Le volume est la contrainte visible. La gouvernance est la vraie.',
    paragraphs: [
      'Les instruments scientifiques comme les plateformes industrielles — le CERN, le SKA, mais tout autant les flux que les entreprises traitent pour leurs clients — produisent des flux continus qu’il faut transformer : en données exploitables dans le premier cas, en réponses pour les clients dans le second. Lu en surface, c’est un problème de débit. Combien de données, à quelle cadence, sur quelles liaisons.',
      'Ce n’est pas le cas. Chaque site engagé dans un workflow applique sa propre politique de sécurité, est hébergé dans son propre pays, et relève donc de la loi de ce pays. Un workflow ne fonctionne que s’il peut être autorisé, tracé et digne de confiance de bout en bout. La logistique des données scientifiques est d’abord une question de gouvernance, et seulement ensuite une question de bande passante.',
    ],
  },
  {
    label: 'Pourquoi cela compte',
    heading: 'Les instruments exascale rendent l’écart impossible à ignorer.',
    paragraphs: [
      'Le Square Kilometre Array fonctionnera en continu et produira bien plus de données qu’on ne peut en stocker. Les signaux radio célestes doivent être transformés en produits exploitables largement en temps réel, à des débits comparables à cent millions de flux 4K au tout début du parcours, réduits à la volée à l’équivalent de quelques milliers de flux, pour archiver in fine de l’ordre de 700 pétaoctets chaque année. Il n’existe pas d’alternative au traitement à grande échelle.',
      'En France, cette échelle est assurée par l’infrastructure nationale de calcul intensif coordonnée par GENCI : Adastra au CINES, Jean Zay à l’IDRIS et Joliot-Curie au TGCC. Ces centres étant des actifs nationaux stratégiques, ils relèvent du cadre protégeant le potentiel scientifique et technique de la Nation (PPST) et du régime des zones à régime restrictif (ZRR).',
      'La conséquence est structurelle plutôt que technique. Dans une ZRR, l’accès est nominatif, la responsabilité personnelle ne peut être déléguée, les déplacements sont réglementés et tracés, et la divulgation à des tiers non autorisés doit être évaluée et maîtrisée. Ajoutez les contraintes ordinaires des supercalculateurs partagés — ordonnancement SLURM, limites de temps d’exécution de 24 heures sur Adastra, 100 sur Jean Zay et 72 sur Joliot-Curie, accès à Internet restreint aux nœuds de connexion — et les logiciels scientifiques portés par la communauté se heurtent à un régime pour lequel ils n’ont jamais été conçus. La barrière n’est pas le silicium. C’est le modèle d’exploitation.',
    ],
  },
]

export const researchFigures: ResearchFigure[] = [
  {
    value: '~700 Po',
    label: 'de données exploitables du SKA archivées chaque année',
  },
  {
    value: '3',
    label: 'centres nationaux de calcul intensif, tous soumis au PPST et au régime ZRR',
  },
  {
    value: '~7,9×',
    label: 'accélération mesurée du DDF Pipeline sur 24 nœuds — de 68,8 h à 8,7 h',
  },
]

export const researchPerspectives: ResearchPerspective[] = [
  {
    number: '01',
    title: 'Modélisation de la logistique des données',
    text: 'Décrire le workflow entier — instrument, transport, ressources de calcul et d’analyse intensive, stockage, laboratoires — comme un seul système dont les étapes peuvent être raisonnées, organisées et placées, plutôt que comme une série de problèmes de sites sans lien.',
  },
  {
    number: '02',
    title: 'Optimisation multicritère',
    text: 'Les décisions de placement arbitrent entre contraintes de stockage, capacité des réseaux et des infrastructures (topologie, latence, protocoles de transfert), dépense énergétique, et difficulté d’écriture, de déploiement et de mise au point des applications. Un seul de ces critères pris isolément donne une mauvaise réponse.',
  },
  {
    number: '03',
    title: 'Sécurité, gouvernance et souveraineté',
    text: 'Les règles PPST et ZRR décident non seulement de ce qui peut s’exécuter, mais de qui peut l’exploiter. La question Globus — pourquoi un service largement utilisé aux États-Unis ne peut gérer les identités ni les flux de données dans une zone à régime restrictif — est l’illustration la plus nette qu’un choix technique peut être une impossibilité juridique.',
  },
  {
    number: '04',
    title: 'Traçabilité et métadonnées FAIR',
    text: 'Les opérations, les acteurs et les données doivent tous être attribuables. Les métadonnées attachées aux données et aux processus sont le levier qui rend les autres perspectives décidables plutôt que seulement discutables, et qui transforme une collection d’exécutions en science réutilisable.',
  },
  {
    number: '05',
    title: 'L’ergonomie comme objet de recherche',
    text: 'Si l’interface exige l’administration d’un cluster, la communauté des astronomes ne la franchira pas. Les applications scientifiques doivent être exposées comme des services, afin que la complexité opérationnelle reste derrière l’interface tandis que les exigences scientifiques et de sécurité restent visibles devant elle.',
  },
]

export const researchChain: ResearchChainStep[] = [
  {
    role: 'Instrument',
    site: 'SURFsara',
    detail:
      'Le centre national néerlandais de calcul intensif et site de référence de LOFAR, où arrivent les données du radiotélescope.',
  },
  {
    role: 'Traitement',
    site: 'Jean Zay · Adastra · Joliot-Curie',
    detail:
      'Les trois supercalculateurs nationaux français, exploités par l’IDRIS, le CINES et le TGCC dans leurs périmètres ZRR.',
  },
  {
    role: 'Stockage et partage',
    site: 'EOSC',
    detail:
      'L’European Open Science Cloud, réseau de recherche distribué ouvert aux utilisateurs européens de la recherche.',
  },
]

export const researchMethods: ResearchChapter = {
  label: 'Comment les perspectives s’articulent',
  heading: 'Un seul workflow, trois juridictions.',
  paragraphs: [
    'Ces perspectives ne sont pas des programmes de recherche indépendants. Elles se rejoignent dans un workflow inter-sites concret : le DDF Pipeline, le logiciel d’auto-calibration et d’imagerie du radiotélescope LOFAR, précurseur du SKA, exécuté sur des sites de calcul et de stockage hétérogènes et géodistribués.',
    'Entre ces points, chaque étape doit répondre à la même question dans une langue administrative différente. Où cette étape doit-elle s’exécuter, sous quelle autorité, avec quelles métadonnées enregistrées, et qui en est responsable ? Cette traduction est le système de systèmes que la thèse propose de modéliser.',
  ],
}

export const researchCase: ResearchChapter = {
  label: 'Méthodes',
  heading: 'Un workflow exigeant comme banc d’essai.',
  paragraphs: [
    'Le DDF Pipeline est un bon cas d’étude précisément parce qu’elle répond à la fois à un vrai besoin de la communauté et à un problème système difficile. Une publication de données LoTSS a consommé environ seize millions d’heures de calcul ; une seule exécution atteint plusieurs centaines de gigaoctets de mémoire au pic, des images de cinq à vingt mille pixels de côté, entre une et vingt-quatre sous-bandes de fréquence, et des temps d’exécution mesurés en jours.',
    'Le travail décrit et profile ce logiciel, puis propose le modèle d’exploitation qui le rend utilisable à grande échelle : microservices applicatifs et tampons éphémères pour déplacer les données sans accès direct au shell, un exécutant qui tire les tâches depuis l’intérieur de la zone sécurisée plutôt que de les y pousser, et un compte de service nommé qui concilie la traçabilité ZRR avec un outil communautaire partagé.',
    'La traçabilité est capturée formellement plutôt que narrativement — cartes de connaissances structurées de l’application et de l’environnement d’exécution, et indicateurs de performance enregistrés à chaque exécution — afin qu’une exécution puisse être comparée, reproduite et, à terme, prédite.',
  ],
}

export const researchContribution: ResearchChapter = {
  label: 'Contribution',
  heading: 'Ce qu’apporte la thèse.',
  paragraphs: [
    'Un modèle de logistique des données dans lequel la gouvernance et la sécurité sont des contraintes de même rang que la capacité et le coût, et non une couche appliquée une fois l’architecture figée.',
    'Une spécification des métadonnées nécessaires pour rendre opérationnel le déploiement d’un workflow à grande échelle : de quoi assurer la traçabilité des opérations et respecter les principes FAIR, et de quoi alimenter des décisions de placement multicritères.',
    'Une alternative démontrée aux comptes de calcul par utilisateur — les applications scientifiques comme service — validée avec le DDF Pipeline sur Jean Zay et Adastra, le modèle du compte de service nommé étant en discussion avec les acteurs français de la sécurité.',
    'Une demande quantifiée envers l’infrastructure : ce que cette logistique implique en stockage, en réseau, en énergie et en émissions dans un paysage scientifique centré sur les données.',
  ],
}

export const researchApplications = {
  label: 'Applications',
  heading: 'Au-delà de la radioastronomie.',
  paragraphs: [
    'Le même problème apparaît partout où un workflow scientifique traverse des administrations, ce qui rend ces méthodes pertinentes pour d’autres communautés instrumentales et pour les infrastructures de recherche intensives en données.',
    'La question du transport dépasse d’ailleurs les réseaux : un axe de travail concret concerne la spécification d’un dispositif de déplacement de données par les réseaux routiers et aériens, où la bande passante, la latence et l’énergie ne se comportent pas du tout comme sur une liaison de centre de données.',
  ],
} as const

/**
 * Les vidéos. Titre, chapeau et transcription sont traduits ; les pistes de
 * sous-titres, l'adresse de la fiche et celle de la transcription peuvent être
 * surchargées pour la langue de la page. Le reste — vignette, type, source —
 * est hérité de l'entrée anglaise, pour qu'il ne puisse pas diverger.
 */
const videoTranslations: Record<
  string,
  {
    captions?: VideoCaption[]
    description: string
    externalHref?: string
    shortTitle: string
    title: string
    transcript?: string
    transcriptHref?: string
  }
> = {
  'astronomy-hackathon': {
    description: 'Les temps forts d’un événement de recherche collaboratif d’ECLAT à Rennes.',
    shortTitle: 'Hackathon',
    title: 'Événement : hackathon international de radioastronomie',
  },
  'eclat-interview': {
    captions: [
      { src: '/captions/eclat-interview.en.vtt', lang: 'en', label: 'English' },
      { src: '/captions/eclat-interview.fr.vtt', lang: 'fr', label: 'Français', default: true },
    ],
    description:
      'Un entretien ECLAT sur le parcours de Mathis, sa recherche doctorale et son travail multidisciplinaire.',
    shortTitle: 'Entretien',
    title: 'Entretien : au cœur de la logistique des données pour la radioastronomie',
    transcriptHref: '/captions/eclat-interview.fr.txt',
  },
  'hpc-service-webinar': {
    description:
      'Un webinaire sur la logistique des données, l’imagerie intensive et l’orchestration de workflows à grande échelle.',
    shortTitle: 'Webinaire',
    title:
      'Webinaire : les services applicatifs de calcul haute performance pour la radioastronomie',
  },
  'mcp-demo-video': {
    description:
      'Démonstration du serveur MCP qui expose l’ontologie logicielle du DDF Pipeline.',
    shortTitle: 'Démo MCP',
    title:
      'Démonstration : un serveur MCP qui expose la carte de connaissances structurée du logiciel DDF Pipeline',
    transcript:
      'Cette démonstration ne comporte pas de commentaire parlé. Une question en langage naturel est saisie dans un assistant connecté au serveur MCP — par exemple « Comment changer la taille de l’image en pixels ? ». Le serveur interroge la carte de connaissances structurée du DDF Pipeline et renvoie les nœuds de paramètres les plus pertinents : image.imsize (entier, valeur par défaut 20000, « Image size in pixels »), image.cellsize (flottant, 1.5, « Pixel size in arcsec »), machine.NCPU_DDF (processeurs, sélectionné automatiquement si non renseigné) et masking.tgss_radius (8.0). Chaque réponse est ancrée dans le code réel du logiciel : aucun paramètre n’est inventé.',
  },
  'sc26-pitch': {
    captions: [
      { src: '/captions/sc26-pitch.en.vtt', lang: 'en', label: 'English' },
      { src: '/captions/sc26-pitch.fr.vtt', lang: 'fr', label: 'Français', default: true },
    ],
    description:
      'Un pitch de 86 secondes, enregistré à Chicago, pour ouvrir les supercalculateurs français à la radioastronomie.',
    externalHref: '/fr/insights/exascale-astronomy-cybersecurity',
    shortTitle: 'Pitch SC26',
    title: 'Pitch : ouvrir les supercalculateurs français à la radioastronomie à SC26',
    transcript:
      'Bonjour à tous, aujourd’hui je suis à Chicago et j’ai présenté mon travail à la Supercomputing Conference pour permettre à la radioastronomie d’utiliser les supercalculateurs français. Les radiotélescopes de nouvelle génération, comme le SKA, produiront des volumes de données exascale que les centres nationaux de calcul intensif devront traiter. Les astrophysiciens utilisent traditionnellement des grappes locales avec des modèles d’accès partagés, autrement dit un seul compte pour plusieurs utilisateurs. En revanche, les supercalculateurs français sont classés actifs stratégiques nationaux, et la réglementation de cybersécurité impose un compte par personne. Nous supprimons aujourd’hui cette friction en exposant les applications scientifiques comme un service. C’est le Netflix pour l’astronomie. Aujourd’hui, des astronomes d’Afrique du Sud, d’Angleterre et de France peuvent se connecter à notre site, et choisir l’application scientifique qu’ils veulent utiliser pour étudier les galaxies, les pulsars, les trous noirs. Ils peuvent ajuster les paramètres de l’application et appuyer sur lecture. Et c’est tout. Fini de se soucier de la complexité du calcul haute performance.',
  },
  'sc26-talk': {
    captions: [
      { src: '/captions/sc26-talk.en.vtt', lang: 'en', label: 'English' },
      { src: '/captions/sc26-talk.fr.vtt', lang: 'fr', label: 'Français', default: true },
    ],
    description:
      'La vidéo de 12 min 49 : la présentation de l’article SC26 WORKS 2026, suivie des questions du public.',
    externalHref: '/fr/insights/exascale-astronomy-cybersecurity',
    shortTitle: 'Conférence SC26',
    title:
      'Conférence : ouvrir les supercalculateurs français à la radioastronomie (SC26 WORKS 2026)',
    transcriptHref: '/captions/sc26-talk.fr.txt',
  },
}

export const videoItems: VideoItem[] = englishVideos.map((video) => ({
  ...video,
  ...(videoTranslations[video.id] ?? {}),
}))

/**
 * Les onze articles. Titre, chapeau, rubrique, date et texte alternatif de la
 * vignette sont traduits ; le corps vient de `articleBodies` quand il existe.
 * Le reste — numéro, image, source — est hérité de l'anglais.
 */
const articleTranslations: Record<
  string,
  { category: string; date: string; description: string; imageAlt?: string; title: string }
> = {
  'eclat-interview': {
    category: 'Entretien',
    date: 'Septembre 2025',
    description:
      'Dans cet entretien pour ECLAT, Mathis Certenais raconte son parcours depuis une école d’ingénieurs à Rennes jusqu’à la recherche doctorale sur la logistique des données — et pourquoi la multidisciplinarité est la clé de la radioastronomie de demain.',
    imageAlt:
      'L’entretien ECLAT avec Mathis Certenais sur la logistique des données pour la radioastronomie.',
    title: 'Entretien : au cœur de la logistique des données pour la radioastronomie',
  },
  'exascale-astronomy-cybersecurity': {
    category: 'Publication',
    date: '13 septembre 2026',
    description:
      'Comment un modèle d’accès par service peut ouvrir les supercalculateurs nationaux français à la radioastronomie sans compromettre la cybersécurité.',
    imageAlt: 'Le radiotélescope Square Kilometre Array.',
    title:
      'Astronomie exascale contre cybersécurité : ouvrir les supercalculateurs français à la communauté radioastronomique',
  },
  'international-hackathon-for-astronomy': {
    category: 'Collaboration',
    date: '1er avril 2026',
    description:
      'Un événement de recherche qui réunit informaticiens et astrophysiciens de France, d’Angleterre et d’Afrique du Sud autour des défis techniques communs aux données de la radioastronomie.',
    imageAlt:
      'Les participants au hackathon international DDF Pipeline et RIMS à Rennes.',
    title: 'Hackathon international de radioastronomie',
  },
  'mcp-server-software-ontology': {
    category: 'Note de recherche',
    date: '16 septembre 2026',
    description:
      'Voyez la documentation de votre logiciel scientifique comme un wiki interactif. Un serveur MCP qui transforme des centaines de paramètres de configuration complexes en réponses en langage naturel pour les chercheurs et les ingénieurs de la communauté.',
    imageAlt:
      'Une conversation entre un chercheur et un assistant IA au sujet des paramètres d’un logiciel scientifique.',
    title:
      'Faire parler un logiciel scientifique : un serveur MCP qui explique ses propres paramètres',
  },
  'predicting-for-sizing': {
    category: 'Note de recherche',
    date: '23 septembre 2026',
    description:
      'Un modèle prédictif à apprentissage continu qui estime le temps d’exécution, la mémoire et l’énergie des applications scientifiques sur supercalculateur — pour que les chercheurs dimensionnent leurs allocations au lieu de deviner.',
    imageAlt:
      'Une illustration conceptuelle qui oppose la phase initiale, où l’on devine, à la clarté offerte par un modèle à apprentissage continu.',
    title:
      'Prédire pour dimensionner : apprendre aux supercalculateurs leur propre empreinte d’exécution',
  },
  'rennes-hackathon-for-astronomy': {
    category: 'Collaboration',
    date: '1er octobre 2025',
    description:
      'Un événement de recherche technique qui réunit informaticiens et astrophysiciens pour s’attaquer aux défis de la radioastronomie.',
    imageAlt: 'Les participants au hackathon de Rennes.',
    title:
      'Des supercalculateurs aux travaux pratiques : renforcer la communauté par le partage des savoirs',
  },
  'sc26-europe': {
    category: 'Événement',
    date: '22 novembre 2026',
    description:
      'Notes depuis SC26, à Chicago : les machines exascale européennes comme une infrastructure mise en commun, le SKA comme charge de travail qui l’éprouve, et pourquoi les règles d’accès décident quelle science traverse une frontière.',
    imageAlt:
      'Mathis Certenais avec des collègues du BSC, de Jülich et du PSNC à SC26, à Chicago. Crédit : SC26 Chicago Conference Photos.',
    title: 'De Jean Zay à JUPITER\u00a0: l’ambition exascale de l’Europe à SC26',
  },
  'webinar-hpc-applications-as-a-service': {
    category: 'Webinaire',
    date: '13 février 2026',
    description:
      'Ce webinaire prend la radioastronomie comme exemple pour montrer comment les services applicatifs de calcul haute performance peuvent gérer les données scientifiques, accélérer l’imagerie et accompagner les instruments de nouvelle génération comme le SKA, à travers des architectures et des outils pensés pour les workflows inter-sites.',
    imageAlt:
      'Mathis Certenais sur le visuel du webinaire « HPC as a Service for Radio Astronomy: A Practical Case Study with the DDF Software ».',
    title:
      'Webinaire : les services applicatifs de calcul haute performance pour la radioastronomie',
  },
  youngpex: {
    category: 'Communauté',
    date: '12 octobre 2026',
    description:
      'Dans les coulisses de YoungPEx, le groupe de travail de NumPEx qui relie les jeunes chercheurs du programme français exascale — sa première assemblée générale à Toulouse, ses ateliers sur l’empreinte environnementale du calcul intensif et sur les inégalités dans la recherche, et la suite.',
    imageAlt:
      'Photo de groupe des participants de YoungPEx dans le hall de l’INP-ENSEEIHT, à Toulouse.',
    title: 'YoungPEx : la nouvelle génération du numérique pour l’exascale',
  },
  'ai-lab-virtual-running-coach': {
    category: 'Projet personnel',
    date: '26 octobre 2026',
    description:
      'Dans ce blog de projet personnel, Mathis Certenais raconte comment une blessure au genou et un dossier de fichiers GPS sont devenus un coach de course virtuel open source — et pourquoi le véritable produit est la méthode derrière lui : un orchestrateur, huit agents spécialisés et une suite de tests qui refuse de laisser un chiffre mentir.',
    imageAlt:
      'Bannière de Coach Running en thème sombre : le titre, la devise « Arrête de courir à l’aveugle. », deux écrans de l’application, Coaching et Aujourd’hui, et les formats KMZ · GPX · TCX.',
    title:
      'Comment j’ai créé un laboratoire d’IA pour lancer mon coach de course virtuel open source',
  },
  'autonomous-science-agentic-ai': {
    category: 'Note de recherche',
    date: '23 novembre 2026',
    description:
      'L’IA agentique peut planifier une expérience, la traduire en jobs et l’exécuter sur trois supercalculateurs. Sur les machines françaises, le plan exige encore une signature humaine — et le cadre qui l’impose est l’argument.',
    imageAlt:
      'Un schéma du cadre : un tableau de tâches avec des cartes dépendantes, une ligne de signature unique avec l’empreinte du plan, et un plan d’exécution réparti sur TGCC, IDRIS et CINES.',
    title: 'Science autonome et IA agentique : l’agent planifie, le scientifique signe',
  },
  'astra-ddf-pipeline': {
    category: 'Note de recherche',
    date: '26 novembre 2026',
    description:
      'Comment le DDF Pipeline est en train d’être consolidé en logiciel prêt pour la production du SRCNet français, vu côté informatique : ce qu’une exécution consomme, ce qu’elle produit et comment elle passe à l’échelle.',
    imageAlt:
      'Profilage de l’utilisation CPU de l’exécution MPI du DDF Pipeline sur 24 nœuds (960 CPU) sur la partition cpu de Jean Zay, achevée en 8,7 heures sur un jeu de données LOFAR de 8 heures d’intégration, à 31 % d’utilisation CPU moyenne.',
    title:
      'Préparer les logiciels du SKA sur les supercalculateurs français : le DDF Pipeline',
  },
}

/**
 * Corps déjà traduits. Les autres articles héritent du texte anglais ; chacun
 * quitte cette dépendance en même temps que sa traduction arrive.
 */
const articleBodies: Record<string, ArticleBlock[]> = {
  'sc26-europe': [
    {
      type: 'paragraph',
      text: 'SC26 s’est tenu du 15 au 20 novembre au McCormick Place, à Chicago. La International Conference for High Performance Computing, Networking, Storage, and Analysis en est à sa 39e édition, dans une série commencée en 1988, et [son site officiel](https://sc26.supercomputing.org) la présente comme « the largest gathering in high performance computing ». SC26 a réuni 24 000 personnes cette année.',
    },
    {
      type: 'paragraph',
      text: 'L’Europe était facile à trouver dans cette foule, mais pas sur un seul stand. La présence française tenait en quatre machines : Jean Zay à l’IDRIS, Adastra au CINES et Joliot-Curie au TGCC, plus Alice Recoque, le système exascale en cours d’installation au TGCC. À côté, le BSC amenait MareNostrum 5, Jülich amenait JUPITER et le PSNC venait de Poznań. Quatre pays, quatre lignes de financement, une même table.',
    },
    { type: 'heading', level: 2, text: 'La machine qu’aucun État ne financerait seul' },
    {
      type: 'paragraph',
      text: 'L’entreprise commune EuroHPC existe pour cette raison. Elle met en commun les investissements nationaux et européens pour commander des machines à une échelle qu’aucun État membre ne justifierait seul. JUPITER, au Forschungszentrum Jülich, est le premier résultat de cette logique au sommet de la gamme : le premier supercalculateur exascale d’Europe, en service depuis le 5 septembre 2025, et cinquième du TOP500 de novembre 2026.',
    },
    {
      type: 'paragraph',
      text: 'Mutualiser ne sert pas qu’à payer moins cher. Une machine de cette classe arrive avec un périmètre de sécurité et un régime de gouvernance, et c’est cette partie-là qui passe mal les frontières.',
    },
    {
      type: 'figure',
      image: '/images/mathis/sc26-europe/jupiter.webp',
      alt: 'Le supercalculateur JUPITER au Forschungszentrum Jülich',
      caption:
        'JUPITER, le premier supercalculateur exascale d’Europe. Crédit : © Forschungszentrum Jülich / Sascha Kreklau.',
    },
    {
      type: 'paragraph',
      text: 'MareNostrum 5, au Barcelona Supercomputing Center, appartient à la génération précédente. C’est un système EuroHPC pré-exascale, d’une puissance de pointe de 314 Pflops, avec plus de 200 pétaoctets de stockage et 400 pétaoctets d’archive, fourni par Bull SAS (Atos) et cofinancé à hauteur de 151,41 M€ par l’entreprise commune avec l’Espagne, le Portugal et la Turquie. En juin 2022, l’entreprise commune le présentait comme une machine qui « paves the way toward exascale » ; Mateo Valero, directeur du BSC, lisait la même décision comme une « technological sovereignty for the EU’s member states ».',
    },
    {
      type: 'figure',
      image: '/images/mathis/sc26-europe/marenostrum5.webp',
      alt: 'Le supercalculateur MareNostrum 5 au Barcelona Supercomputing Center',
      caption: 'MareNostrum 5 au BSC. Crédit : BSC.',
    },
    {
      type: 'paragraph',
      text: 'La contribution française est un réseau plutôt qu’un site. GENCI coordonne l’infrastructure nationale : Jean Zay à l’IDRIS, Adastra au CINES, Joliot-Curie au TGCC, et Alice Recoque, la prochaine machine exascale française, en cours d’installation au TGCC. Le PSNC, à Poznań, était le partenaire polonais à la table, et la Pologne a été retenue comme pays hôte d’EuroHPC en juin 2022.',
    },
    { type: 'heading', level: 2, text: 'Le SKA comme cas de contrainte' },
    {
      type: 'paragraph',
      text: 'Le SKA produira de l’ordre de 700 pétaoctets de données prêtes pour la science chaque année. Aucun centre ne peut absorber cela seul, donc le traitement doit se répartir sur des machines de ce type. Le DDF Pipeline tourne déjà sur Jean Zay et sur Adastra ; il est développé avec le laboratoire commun ECLAT et éprouvé sur des données LOFAR, LOFAR étant un précurseur du SKA.',
    },
    {
      type: 'paragraph',
      text: 'Un workflow qui traverse Jean Zay, Adastra et une machine exascale est un problème de logistique des données avant d’être un problème scientifique : quel site détient l’entrée, quelle liaison la transporte, qui a le droit de la lire, et comment chaque résultat est rattaché à la personne qui en répond. Chacune de ces questions a un responsable dans un pays différent. Un nœud plus rapide mais incapable d’accepter les données n’est pas un candidat.',
    },
    {
      type: 'figure',
      image: '/images/mathis/exascale-astronomy/jean-zay.webp',
      alt: 'Le supercalculateur Jean Zay, à l’IDRIS. Crédit : CNRS, Cyril Frésillon.',
      caption: 'Jean Zay. Crédit : CNRS, Cyril Frésillon.',
    },
    { type: 'heading', level: 2, text: 'La souveraineté est à la fois la raison et la contrainte' },
    {
      type: 'paragraph',
      text: 'L’Europe construit ses propres machines parce que l’alternative est la dépendance, et la même décision en fait des actifs stratégiques nationaux. En France, les centres relèvent du cadre de protection du potentiel scientifique et technique de la Nation (PPST), et les parties sensibles de leur infrastructure sont classées en zones à régime restrictif (ZRR). L’accès y est nominatif, tracé et rattaché à une personne.',
    },
    {
      type: 'paragraph',
      text: 'Un télescope dont les données traversent les frontières rencontre donc un régime de calcul construit pour encadrer précisément cette traversée. Poser la sécurité comme une barrière clôt le débat. La poser comme un levier déplace la question : comment l’accès est-il accordé ? Dans le modèle sur lequel je travaille, l’identité de l’utilisateur est découplée de celle de l’exécutant : un mainteneur détient un compte de service nommé, limité à une application validée, avec une liste blanche d’utilisateurs autorisés, et chaque tâche porte un responsable. Le centre conserve sa traçabilité ; l’astronome n’a plus à administrer un supercalculateur. L’argument complet est dans [l’article présenté aux ateliers SC26](/fr/insights/exascale-astronomy-cybersecurity).',
    },
    {
      type: 'figure',
      image: '/images/mathis/sc26-europe/students.webp',
      alt: 'Sept participants à SC26 posent devant le mur SC26 à Chicago.',
      caption: 'Représentants de la France (Jean Zay, Adastra, Joliot-Curie, Alice Recoque), de l’Espagne (MareNostrum 5), de l’Allemagne (JUPITER) et de la Pologne (PSNC).',
    },
  ],
  'webinar-hpc-applications-as-a-service': [
    {
      type: 'paragraph',
      text: 'Les applications de radioastronomie ont de plus en plus besoin du débit, des entrées-sorties rapides et du parallélisme des supercalculateurs nationaux. Accéder à ces machines exige toutefois des connaissances opérationnelles que de nombreux chercheurs de leur domaine ne devraient pas avoir à reproduire à chaque exécution.',
    },
    {
      type: 'paragraph',
      text: 'Ce webinaire présente les applications de calcul intensif comme un service, à travers un scénario concret autour du DDF Pipeline. L’accent est mis sur l’intégration de la logistique des données scientifiques, de l’imagerie intensive et de l’orchestration de workflows distribués, tout en gardant compréhensible l’interface offerte aux chercheurs.',
    },
  ],
  'international-hackathon-for-astronomy': [
    {
      type: 'paragraph',
      text: 'Un logiciel scientifique devient plus utile quand les personnes qui construisent l’infrastructure et celles qui interprètent les données astronomiques travaillent ensemble sur les mêmes problèmes.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Quels sont les objectifs de ce hackathon ?',
    },
    {
      type: 'paragraph',
      text: 'Le hackathon international de Rennes a créé l’espace de cette collaboration : les participants ont travaillé une semaine pour constituer un réseau de recherche participatif, le RIMS Network, et poursuivre le développement du logiciel de traitement de données DDF Pipeline.',
    },
    {
      type: 'paragraph',
      text: 'RIMS Network est un système de stockage distribué qui héberge des spectres dynamiques et leurs métadonnées pour l’étude d’événements rares. Il rend possible une production collaborative de données, accessible aux utilisateurs par un service web.',
    },
    {
      type: 'paragraph',
      text: 'Pour le DDF Pipeline, nous avons travaillé à la portabilité de la version parallèle : elle est désormais installée et fonctionnelle sur les supercalculateurs français Jean Zay, hébergé à l’Institut du développement et des ressources en informatique scientifique (IDRIS), Adastra au Centre informatique national de l’enseignement supérieur (CINES), à l’université du Hertfordshire au Royaume-Uni, et chez notre partenaire industriel Bull.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Quel est l’apport de cette collaboration internationale ?',
    },
    {
      type: 'paragraph',
      text: 'Ces événements techniques sont essentiels pour rassembler notre communauté, nous aligner sur des objectifs partagés et les transformer en réalité. Pendant ce hackathon, nous avons validé le déploiement du DDF Pipeline sur les supercalculateurs de tous les partenaires, ce qui clôt cette version stable et nous permet de nous consacrer aux nouvelles fonctionnalités. Pour RIMS, cette rencontre internationale a permis de finaliser collectivement l’architecture distribuée générale entre la France, l’Afrique du Sud et le Royaume-Uni, de nous accorder sur les conditions d’usage et de livrer une preuve de concept validant l’idée.',
    },
  ],
  'ai-lab-virtual-running-coach': [
    { type: 'heading', level: 2, text: 'L’entretien' },
    { type: 'heading', level: 3, text: 'Vous êtes d’abord coureur. Où cela commence-t-il ?' },
    {
      type: 'paragraph',
      text: 'Je suis un coureur amateur. J’ai commencé comme la plupart des gens : la course est devenue à la mode, alors j’ai essayé. Ce qui m’a accroché, c’est son côté pratique — on met ses chaussures, on passe la porte et on court.',
    },
    {
      type: 'paragraph',
      text: 'J’ai augmenté la distance progressivement, puis je me suis heurté à un mur à 10 km : la douleur. Un kinésithérapeute pour des exercices, une radiographie, une échographie, un médecin du sport, et enfin un diagnostic — le **syndrome fémoro-patellaire**. Rien de dramatique, mais assez pour comprendre qu’il fallait que je fasse attention à ce que je faisais.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Vous avez donc commencé à collecter des données. Qu’est-ce qui n’a pas marché ?',
    },
    {
      type: 'paragraph',
      text: 'J’ai commencé à enregistrer mes courses avec [OpenTracks](https://f-droid.org/en/packages/de.dennisguse.opentracks.playstore/), un traqueur sportif mobile open source qui respecte votre vie privée. Les fichiers se sont accumulés, et je n’avais ni le temps ni les connaissances pour les analyser.',
    },
    {
      type: 'paragraph',
      text: 'Un fichier GPS n’est pas une connaissance. C’est le relevé précis de quelque chose que je ne comprenais pas.',
    },
    { type: 'heading', level: 3, text: 'Que vouliez-vous à la place ?' },
    {
      type: 'paragraph',
      text: 'Un **coach virtuel** appuyé sur la littérature, qui calcule mes propres indicateurs à partir de mes propres données : **VO2max, répartition de l’intensité, charge d’entraînement**. Je l’ai ensuite enrichi avec ce qui entoure réellement une course — la nutrition, un programme d’étirements et de renforcement, et le nombre de pas quotidien, qui compte beaucoup dans mon cas : les journées sédentaires sont exactement celles où le genou proteste.',
    },
    {
      type: 'paragraph',
      text: 'La charge se lit comme une évolution, pas comme un verdict : l’ACWR compare 7 jours de charge à une base de 28 jours. La zone 0,8–1,3 est débattue ; ce n’est ni un score de risque ni une prédiction de blessure, et l’application ne donne jamais de pourcentage de risque de blessure. **Coach Running est un outil d’entraînement, pas un dispositif médical.**',
    },
    {
      type: 'paragraph',
      text: 'Et l’IA par-dessus, pour faire parler ces données : stratégie d’entraînement, étirements de préparation à la course, prédictions de temps de course.',
    },
    { type: 'heading', level: 3, text: 'Concrètement, que remet le coach à un kinésithérapeute ?' },
    {
      type: 'paragraph',
      text: 'Un rapport exporté, généré localement depuis la base, qui couvre les dix semaines jusqu’au 19 octobre 2026 : 25 courses, 168,8 km, 16 h 55 de temps en mouvement, 4 013 m de dénivelé. Il porte les indicateurs de charge — charge chronique 12,8, charge aiguë 3,0, forme 9,8 —, la répartition de l’intensité face à la cible 80/10/10, ce que j’ai signalé comme douleur, les séances de renforcement et de mobilité avec leur effort perçu, et le kilométrage de chaque paire de chaussures.',
    },
    {
      type: 'paragraph',
      text: 'C’est tout l’intérêt de l’export. En consultation, j’apporte ce dont je me souviens de la veille, et personne ne se souvient de dix semaines d’entraînement. Le rapport, lui, apporte les chiffres et le ressenti que j’avais consigné séance après séance, sur le moment — pas reconstruit trois semaines plus tard autour d’un genou qui fait mal aujourd’hui. Le kinésithérapeute et moi lisons le même fichier.',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/training-report.webp',
      alt: 'Le rapport d’entraînement généré par l’application pour le kinésithérapeute : un résumé de 25 courses, 168,8 km, 16 h 55 de temps en mouvement et 4 013 m de dénivelé, puis une charge chronique de 12,8, une charge aiguë de 3,0 et une forme de 9,8 ; la répartition de l’intensité à 62,5 % facile, 12,0 % modérée et 25,5 % difficile face à la cible 80/10/10 ; une surveillance des blessures qui ne signale aucune douleur ; un tableau de six séances récentes de renforcement et de mobilité avec leur effort perçu, du haut du corps à RPE 6 jusqu’à une consultation du genou à RPE 2 ; le kilométrage de trois paires de chaussures ; et une note finale rappelant que corrélation n’est pas causalité.',
      caption:
        'Le rapport destiné au kinésithérapeute, du 10 août au 19 octobre 2026, généré le 27 octobre 2026. Il se termine sur la réserve qui compte : corrélation n’est pas causalité — ce sont des motifs à discuter avec un professionnel, pas un diagnostic.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Vous ne cessez de répéter que « le capteur, c’est la montre, le téléphone, c’est le transport, l’ordinateur portable, c’est le cerveau ». Qu’est-ce que cela veut dire ?',
    },
    { type: 'paragraph', text: 'C’est l’architecture, en une phrase.' },
    {
      type: 'paragraph',
      text: 'La montre enregistre. Le téléphone déplace le fichier. L’**ordinateur portable pense** — et il conserve les données. Dans la version locale, pas de compte, pas de cloud, pas de télémétrie : l’application tourne sur 127.0.0.1, lit des fichiers dans un dossier et écrit dans une base SQLite à côté.',
    },
    {
      type: 'paragraph',
      text: 'Il existe désormais une seconde façon de l’utiliser : la version hébergée du programme pilote, sur invitation. La connexion tient à un code à usage unique envoyé par email via Cloudflare Access ; vos fichiers vivent sur un Mac mini personnel en France, disque chiffré en LUKS, et l’administrateur du serveur peut techniquement les lire. Le coach IA y est désactivé, et vous pouvez exporter ou supprimer vos données dans l’application. Le détail est dans [la notice de confidentialité de Coach Running](https://running.mathiscertenais.com/confidentialite).',
    },
    {
      type: 'paragraph',
      text: 'Je cherchais la performance. Mais la performance commence par l’analyse de ce qui se passe sur le terrain, et cette analyse devait m’appartenir.',
    },
    { type: 'heading', level: 3, text: 'Qu’est-ce qu’un « laboratoire d’IA », concrètement ?' },
    { type: 'paragraph', text: 'Pas un modèle. Une façon de travailler.' },
    {
      type: 'paragraph',
      text: 'L’environnement, c’est **OpenCode**. Dedans, un **orchestrateur** me parle, planifie et répartit le travail. Autour, huit spécialistes aux périmètres disjoints : **développeur, architecte, UI, contrôle qualité, scientifique, marketing, sécurité, rédaction**. Ils chargent les compétences d’ingénierie de [mattpocock/skills](https://www.aihero.dev/skills-grill-me) quand une tâche en réclame une — le questionnement serré avant une décision de conception, le développement piloté par les tests, la revue de code contre un standard écrit.',
    },
    {
      type: 'paragraph',
      text: 'Ce qui en fait une organisation plutôt qu’une collection de prompts, ce sont les permissions. L’agent qualité **ne peut pas modifier de fichier**. L’architecte ni le relecteur de sécurité non plus. Un relecteur qui peut corriger ce qu’il trouve cesse d’être un relecteur.',
    },
    { type: 'heading', level: 3, text: 'Pourquoi des spécialistes plutôt qu’un seul grand prompt ?' },
    {
      type: 'paragraph',
      text: 'Parce qu’un agent unique fera tout, mal, et ne vous le dira jamais.',
    },
    {
      type: 'paragraph',
      text: 'Deux agents qui ne se parlent pas produisent deux vocabulaires, deux modèles de données et deux langages visuels. C’est le mode de défaillance que je voulais écarter dès la conception : le scientifique n’est pas d’accord avec le marketing, l’agent qualité n’est pas d’accord avec le développeur, et j’arbitre. Ce désaccord, c’est le produit.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Qu’est-ce qui est open source, et qu’est-ce que vous vendez ?',
    },
    {
      type: 'paragraph',
      text: 'Le code est sous **AGPL-3.0** sur [GitHub](https://github.com/MathisCertenais/open-running-coach). Il est libre, il tourne sur votre machine, et il le restera.',
    },
    {
      type: 'paragraph',
      text: 'Ce que je vends, ce n’est pas le binaire. C’est la capacité de mener une idée jusqu’à une preuve de concept qui fonctionne : l’organisation d’agents, la discipline de recherche, les tests, la documentation, la mise en production. Cette application est l’étude de cas ; votre projet est le suivant.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Comment gérer un laboratoire d’IA sur le plan économique ?',
    },
    {
      type: 'paragraph',
      text: '**Tout ce que fait un agent coûte du contexte**, donc la première décision de gestion n’est pas le choix du modèle. C’est ce qu’on lui met devant les yeux.',
    },
    {
      type: 'paragraph',
      text: 'Commencez par le prix, car c’est lui qui décide de l’architecture. Sur OpenCode Zen, par million de tokens :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**DeepSeek V4.1 Flash** — entrée $0.30, sortie $1.20, lecture du cache $0.006.',
        '**DeepSeek V4 Pro** — entrée $1.74, sortie $3.48, lecture du cache $0.145.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Une session réaliste — 40 tours, environ 40k tokens de contexte, 1k de sortie par tour — envoie à peu près **1,6 million de tokens d’entrée** :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**Flash** — $0.53 sans cache ; **$0.10** avec 90 % de cache.',
        '**Pro** — $2.92 sans cache ; **$0.63** avec 90 % de cache.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Relisez les deux scénarios. Un token d’entrée coûte $0.30 par million quand le modèle ne l’a jamais vu, et $0.006 quand il vient du cache : **cinquante fois moins**. Le chiffre qui compte n’est donc pas le prix du modèle, c’est le nombre de défauts de cache. Tout ce qui réécrit le début de la conversation — modifier le prompt système, réordonner les instructions du projet, recharger une compétence en cours de tâche — jette le cache et vous fait passer, sans bruit, du scénario avec cache à celui sans cache.',
    },
    {
      type: 'paragraph',
      text: 'La règle est donc : **Flash pour l’exécutant, Pro pour l’architecte.** Dix cents pour la session qui écrit les tests, soixante pour celle qui décide de la structure.',
    },
    {
      type: 'paragraph',
      text: 'La réponse à « comment faites-vous tourner tout ça » tient en quatre outils, chacun faisant une seule chose.',
    },
    {
      type: 'paragraph',
      text: '**herdr** est le bâtiment. Un multiplexeur de terminal conçu pour les agents : des panneaux, des onglets, des sessions, un worktree git par expérience, et une barre latérale qui indique quel agent travaille, attend ou est bloqué. Il ne fait pas tourner l’IA ; il lui donne un endroit où tourner.',
    },
    {
      type: 'paragraph',
      text: '**OpenCode**, c’est l’équipe. Un orchestrateur et huit sous-agents natifs — le développeur, l’architecte, l’UI, la qualité, le scientifique, le marketing, la sécurité et la rédaction décrits plus haut. C’est là que le travail se décompose.',
    },
    {
      type: 'paragraph',
      text: '**Pi** est le prestataire seul. Un harnais minimal : prompt système court, peu d’outils, pas de sous-agents, peu coûteux à exécuter. Ce minimalisme est le but — c’est là que je veux une tâche précise et bornée, et rien d’autre dans le contexte.',
    },
    {
      type: 'paragraph',
      text: '**Fresh** est mon bureau. Un éditeur en terminal, dans un panneau à côté des agents, pour lire le diff et corriger à la main.',
    },
    {
      type: 'paragraph',
      text: 'Voilà tout le modèle de gestion : dépenser le modèle cher sur les décisions, le bon marché sur l’exécution, et garder le contexte assez stable pour que le cache continue de payer. Le reste, c’est de l’ergonomie.',
    },
    { type: 'heading', level: 3, text: 'Et ensuite ?' },
    {
      type: 'paragraph',
      text: '**Le service tourne.** Coach Running tourne 7 jours sur 7 sur un Mac mini de 2014 posé chez moi, disque chiffré en LUKS, derrière un tunnel Cloudflare et Cloudflare Access. Le programme pilote est ouvert sur candidature, gratuit, quelques places à la fois ; trois coureurs l’utilisent déjà.',
    },
    {
      type: 'paragraph',
      text: '**La suite, c’est le retour des testeurs.** Le premier testeur bêta a ouvert 29 tickets en une journée, et les 29 sont corrigés dans la v0.2.0. En revanche, je ne promets pas de prédiction de blessure : **Coach Running est un outil d’entraînement, pas un dispositif médical.**',
    },
    {
      type: 'paragraph',
      text: '**Le coach IA** reste optionnel et en local seulement : il reçoit vos indicateurs et le texte de vos notes, jamais votre tracé GPS, et il est désactivé sur la version hébergée.',
    },
    {
      type: 'paragraph',
      text: 'Le reste est déjà dans le dépôt : un coach de course virtuel open source, 1 253 tests, 14 décisions d’architecture (ADR), 11 notes de recherche avec citations, et onze outils en lecture seule que le coach peut appeler pour répondre à des questions sur mes propres données.',
    },
    {
      type: 'paragraph',
      text: 'C’est la direction que je veux donner à ce projet : le même raisonnement logistique appliqué à plus petite échelle, à ciel ouvert. La recherche derrière est ici : [mathiscertenais.com/research](https://mathiscertenais.com/research/).',
    },
    { type: 'heading', level: 2, text: 'Mise à jour — décembre 2026' },
    {
      type: 'paragraph',
      text: 'Cet entretien a été enregistré en octobre 2026. Deux mois plus tard, le projet a deux versions étiquetées, un pilote hébergé et un premier testeur extérieur. Les réponses ci-dessus sont restées telles quelles ; les faits qui suivent sont l’état au 23 décembre 2026.',
    },
    { type: 'heading', level: 3, text: 'Qu’est-ce qui est sorti depuis octobre ?' },
    { type: 'paragraph', text: 'Deux versions étiquetées, le 22 décembre 2026 :' },
    {
      type: 'list',
      ordered: false,
      items: [
        '[v0.2.0](https://github.com/MathisCertenais/open-running-coach/releases/tag/v0.2.0) — l’application mobile, un déploiement hébergé, l’espace coach et les 29 corrections du premier testeur bêta.',
        '[v0.2.1](https://github.com/MathisCertenais/open-running-coach/releases/tag/v0.2.1) — la vitrine en anglais, les données structurées et les fichiers pour les moteurs de recherche IA.',
      ],
    },
    {
      type: 'paragraph',
      text: 'main est en avance sur la v0.2.1, sans étiquette pour l’instant : un statut de charge en langage clair sur l’écran Aujourd’hui, un bloc avant-course quand une course planifiée est à moins de 14 jours, et une galerie de captures avec zoom natif et surbrillances numérotées, avec les captures françaises et anglaises refaites sur l’application actuelle. Le dépôt compte aujourd’hui : 1 253 tests (pytest -q), 14 décisions d’architecture (ADR), 11 notes de recherche avec citations et onze outils en lecture seule dans app/coach_tools.py. La pile n’a pas bougé : Python 3.12, FastAPI, SQLite de la bibliothèque standard, aucune dépendance d’exécution au-delà de fastapi et uvicorn, et un front en HTML/CSS/JS sans étape de build, empaqueté en PWA.',
    },
    { type: 'heading', level: 3, text: 'Où est-ce hébergé maintenant ?' },
    {
      type: 'paragraph',
      text: 'La zone mathiscertenais.com est passée chez Cloudflare. La vitrine [running.mathiscertenais.com](https://running.mathiscertenais.com/) est sur Cloudflare Pages : des fichiers statiques, zéro JavaScript, zéro cookie, aucune requête externe. L’application [coach.mathiscertenais.com](https://coach.mathiscertenais.com) passe par un tunnel Cloudflare nommé coach-running et par Cloudflare Access : un code à usage unique par email, une liste d’invités, une session de 24 heures. Chaque identité reçoit son espace isolé, data/users/<sha256(email)>, et le coach IA, le registre de modèles et wger sont désactivés en mode serveur. L’adresse en double coach-running.pages.dev redirige en 301 vers le domaine canonique par un Worker Pages en bordure.',
    },
    {
      type: 'paragraph',
      text: 'Aujourd’hui, Coach Running tourne 7 jours sur 7 sur un Mac mini de 2014 (Intel amd64) posé chez moi : Ubuntu Server 24.04.5, disque interne de 1 To chiffré en LUKS (phrase secrète demandée au démarrage), Docker CE 29.10.2 et Compose v5.8.1, relié à la box en Wi-Fi, tunnel Cloudflare en http2, restart: unless-stopped. Le service tient tant que le mini, la box et l’électricité tiennent ; la vitrine sur Pages reste accessible même si le mini s’arrête. Le mini remplace la machine virtuelle de préproduction qui tournait sur mon ordinateur portable, supprimée après le transfert, une fois les données vérifiées par empreinte SHA-256 et le volume coach_coach-data restauré.',
    },
    {
      type: 'paragraph',
      text: 'Deux modes, deux contrats. Dans la version locale, rien ne quitte votre machine : pas de compte, pas de cloud, pas de télémétrie. Dans le pilote hébergé, sur invitation, vous vous connectez avec un code à usage unique envoyé par email via Cloudflare Access ; vos fichiers vivent sur le Mac mini personnel de l’administrateur, chiffré en LUKS, chez lui en France ; l’administrateur peut techniquement les lire ; le coach IA est désactivé ; l’export et la suppression sont dans l’application. La notice est servie sur /privacy dans l’application et sur [la page de confidentialité de la vitrine Coach Running](https://running.mathiscertenais.com/confidentialite).',
    },
    { type: 'heading', level: 3, text: 'Qu’est-ce qui change pour le coureur ?' },
    {
      type: 'paragraph',
      text: 'L’application est maintenant une PWA pensée d’abord pour le téléphone : cinq onglets en bas — Aujourd’hui, Activités, Coaching, Plan, Plus —, un thème sombre et un thème clair, l’installation depuis le navigateur, une bannière hors ligne et un partage de fichier pour importer depuis une autre application. Les autres écrans couvrent l’agenda hebdomadaire dans Plan, la nutrition, les statistiques, les records, les objectifs, la carte de chaleur et le profil. Pas de magasin d’applications, pas de code natif.',
    },
    {
      type: 'paragraph',
      text: 'L’import accepte KMZ, GPX, TCX et désormais FIT, ainsi que les archives Strava telles qu’elles sont exportées (.gpx.gz, .tcx.gz, .fit.gz ; les photos sont ignorées) avec un rapport qui dit ce qui a été importé, ce qui était un doublon, ce qui n’avait pas de GPS et ce qui était illisible. Une course peut être supprimée ou exclue de façon réversible ; une paire de chaussures peut être créée avec les kilomètres déjà courus puis modifiée ; le poids et les objectifs s’éditent.',
    },
    {
      type: 'paragraph',
      text: 'Le partage avec un coach est la seule fonction qui ouvre les données à quelqu’un d’autre, et il est construit comme un accord explicite (ADR-0014) : l’athlète nomme l’adresse email d’un coach, le consentement est enregistré, chaque lecture est journalisée là où l’athlète peut la voir, et la révocation coupe l’accès immédiatement. Une case séparée ajoute un indicateur de douleur — un booléen et un compteur sur 14 jours, jamais le lieu ni le détail. Le coach voit une projection en lecture seule : charge, forme, ACWR, répartition 80/20, sept derniers jours et dix dernières sorties sans identifiant. Rien n’est copié dans l’espace du coach.',
    },
    {
      type: 'paragraph',
      text: 'Les corrections scientifiques viennent de la même boucle : le dénivelé positif ne dépend plus de la fréquence d’enregistrement (#11), les autres sports sont exclus des statistiques de course (#12), un plan de course se termine le jour de la course (#13), le volume de départ suit le niveau réel (#14), la sortie longue reste toujours la plus longue (#15), le jour local suit COACH_TIMEZONE (#17), la charge RPE est calibrée sur l’athlète (#37), l’allure ajustée au dénivelé utilise le polynôme de coût énergétique de Minetti (#38), et un cache par activité garde les pages rapides.',
    },
    {
      type: 'paragraph',
      text: 'L’évolution de la charge s’affiche en langage clair. Sous les anneaux de l’écran Aujourd’hui, une ligne dit « Charge stable », « Charge en hausse (1,6× ta base) » ou « Charge en forte hausse », suivie d’une action concrète ; quand un plan de course est à moins de 14 jours, un bloc « Course · J-10 » montre la distance, la consigne adaptée à la course et la ligne de forme, sur les écrans Aujourd’hui et Plan. Aucun pourcentage de risque de blessure, aucun vocabulaire médical : l’ACWR compare 7 jours de charge à une base de 28 jours, la zone 0,8–1,3 est débattue, et ce n’est ni un score de risque ni une prédiction de blessure. **Coach Running est un outil d’entraînement, pas un dispositif médical.**',
    },
    { type: 'heading', level: 3, text: 'À quoi ressemble l’application aujourd’hui ?' },
    {
      type: 'paragraph',
      text: 'L’application en cinq écrans : Aujourd’hui, une course, Coaching, Importer et Plus.',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/screens/today.webp',
      alt: 'Écran Aujourd’hui de Coach Running : état d’entraînement (charge chronique 60, charge aiguë 45, forme +14,8), charge en baisse, 75,6 % facile sur 28 jours, prochaine séance du plan et dernières courses.',
      caption:
        'Captures de l’application avec un jeu de données synthétique (données de démonstration, aucune donnée réelle d’utilisateur). La galerie interactive avec zoom et surbrillances est sur [l’aperçu de la vitrine Coach Running](https://running.mathiscertenais.com/#apercu).',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/screens/activity.webp',
      alt: 'Écran d’une course de Coach Running : carte du parcours, distance 17,4 km, temps en mouvement 1:40:30, allure moyenne 5:46 /km, dénivelé positif 55 m, onglets d’analyse et graphique d’allure par kilomètre.',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/screens/coaching.webp',
      alt: 'Écran Coaching de Coach Running, onglet Intensité (80/20) : facile 75,6 %, modérée 12,0 % et intense 12,4 % sur les 28 derniers jours comparées à la cible 80/20, avec la rubrique « Comment est-ce calculé ? ».',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/screens/import.webp',
      alt: 'Écran Importer de Coach Running : dépôt de fichiers Course à pied (OpenTracks KMZ, Strava GPX, Garmin TCX, Garmin FIT, archives gzip, ZIP), nutrition, poids et pas, renforcement et mobilité.',
    },
    {
      type: 'figure',
      image: '/images/mathis/ai-lab-virtual-running-coach/screens/more.webp',
      alt: 'Écran Plus de Coach Running : ajout de courses, nutrition, statistiques, records, carte de chaleur, objectifs, profil, langue, thème et recharger les données.',
    },
    { type: 'heading', level: 3, text: 'Et la vitrine, et les moteurs de recherche IA ?' },
    {
      type: 'paragraph',
      text: 'La vitrine est devenue un site bilingue sur Cloudflare Pages : 14 pages en français et en anglais — la page d’accueil, la page pilote, la notice de confidentialité, trois guides dans les deux langues (ACWR, export depuis Strava, auto-hébergement) et un lexique de 21 termes dans les deux langues. Ce sont des fichiers HTML et CSS statiques : aucun JavaScript, aucun cookie, aucune requête externe. On y trouve les alternates hreflang, du JSON-LD (WebSite, SoftwareApplication, Person, FAQPage, HowTo, TechArticle, DefinedTermSet), llms.txt et llms-full.txt, un robots.txt qui nomme les robots d’IA, un sitemap de 14 URL, IndexNow et un og.png.',
    },
    {
      type: 'paragraph',
      text: 'La vitrine dit le problème, le système et la preuve à sa manière, à la deuxième personne du singulier : « Tu enregistres chacune de tes courses. Et tu ne sais toujours pas si tu en fais trop. » ([le problème](https://running.mathiscertenais.com/#probleme)), « Trois étapes. Aucune boîte noire. » ([comment ça marche](https://running.mathiscertenais.com/#systeme)) et « Des formules publiées, pas des scores maison. » ([pourquoi c’est fiable](https://running.mathiscertenais.com/#preuves)). La [version anglaise](https://running.mathiscertenais.com/en/) dit la même chose.',
    },
    {
      type: 'paragraph',
      text: 'Depuis la v0.2.1, la galerie de captures a son zoom natif : une boîte de dialogue modale HTML sans JavaScript, un carrousel au clavier avec flèches et Échap, des loupes au survol ×2 sur ordinateur, des surbrillances numérotées et une légende sur les chiffres clés, et les captures françaises et anglaises refaites sur l’application actuelle.',
    },
    { type: 'heading', level: 3, text: 'Qui la teste ?' },
    {
      type: 'paragraph',
      text: 'Un premier testeur bêta, benatsf sur GitHub, a ouvert 29 tickets sur GitHub le 22 décembre (#11 à #39). Les 29 sont corrigés et fermés dans la v0.2.0. Une première pull request externe (#40, dantebo3010) a été relue puis fermée : elle faisait doublon avec un correctif en cours et son test n’était pas collecté ; j’ai remercié l’auteur publiquement sur la PR. Le pilote est déjà entre les mains de trois coureurs.',
    },
    { type: 'heading', level: 3, text: 'Comment essayer ?' },
    {
      type: 'paragraph',
      text: 'Aujourd’hui, Coach Running tourne 7 jours sur 7 sur un Mac mini de 2014 posé chez moi, chiffré en LUKS, derrière un tunnel Cloudflare et une connexion Access. Le code reste ouvert (AGPL-3.0) : vous pouvez l’installer chez vous, ou rejoindre le programme pilote — gratuit, sur candidature, quelques places à la fois. Trois coureurs l’utilisent déjà ; le premier d’entre eux a ouvert 29 tickets en une journée, et les 29 sont corrigés.',
    },
    {
      type: 'paragraph',
      text: 'Le pilote, c’est la version hébergée : vous candidatez avec la montre ou l’application que vous utilisez, le nombre de courses par semaine et votre objectif, et la réponse arrive sous quelques jours. S’il reste une place, vous recevez une invitation par email et vous vous connectez avec un code à usage unique, sans mot de passe. Candidature sur [la page du programme pilote](https://running.mathiscertenais.com/pilote). [Déjà invité ? Ouvrir l’app](https://coach.mathiscertenais.com).',
    },
    {
      type: 'paragraph',
      text: 'Si vous préférez l’héberger vous-même, le code est [sur GitHub sous AGPL-3.0](https://github.com/MathisCertenais/open-running-coach), avec [le guide d’auto-hébergement](https://running.mathiscertenais.com/guides/auto-heberger). Trois guides répondent aux premières questions : [l’ACWR et la charge](https://running.mathiscertenais.com/guides/acwr), [l’export depuis Strava](https://running.mathiscertenais.com/guides/exporter-strava) et le [lexique de 21 termes](https://running.mathiscertenais.com/lexique). Les versions sont [v0.2.0](https://github.com/MathisCertenais/open-running-coach/releases/tag/v0.2.0) et [v0.2.1](https://github.com/MathisCertenais/open-running-coach/releases/tag/v0.2.1) ; la [vitrine française](https://running.mathiscertenais.com/) est en ligne.',
    },
    { type: 'heading', level: 2, text: 'Sources' },
    {
      type: 'list',
      ordered: false,
      items: [
        '[Le projet sur GitHub](https://github.com/MathisCertenais/open-running-coach)',
        '[La vitrine Coach Running](https://running.mathiscertenais.com/)',
        '[Mon profil de coureur](https://www.runnerbreizh.fr/coureur.php?CoureurNom=CERTENAIS&CoureurPrenom=Mathis)',
        '[Les compétences d’ingénierie utilisées pour le construire](https://www.aihero.dev/skills-grill-me)',
      ],
    },
    { type: 'heading', level: 2, text: 'Pour aller plus loin' },
    {
      type: 'list',
      ordered: false,
      items: [
        '[Tous les articles](https://mathiscertenais.com/insights/)',
        '[La recherche](https://mathiscertenais.com/research/)',
        '[Me contacter](https://mathiscertenais.com/contact/)',
      ],
    },
  ],
}

Object.assign(articleBodies, {
  'rennes-hackathon-for-astronomy': [
    {
      type: 'paragraph',
      text: 'On parle souvent de code et de données, mais le meilleur de notre hackathon, ce sont les personnes. C’était l’occasion d’apprendre les uns des autres et de résoudre des problèmes difficiles en face à face. En radioastronomie, les outils sont complexes. Les aborder ensemble permet de mieux les maîtriser.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Maîtriser Spack avec l’aide d’un partenaire industriel',
    },
    {
      type: 'paragraph',
      text: 'L’un de nos objectifs principaux était de faire tourner sans accroc notre logiciel de traitement de données, DDF Pipeline, sur les supercalculateurs grâce à Spack. Spack est un outil puissant pour gérer les logiciels sur les machines de calcul intensif, mais sa prise en main est rude et sa configuration délicate.',
    },
    {
      type: 'paragraph',
      text: 'Notre partenaire chez Bull est venu nous aider. Plutôt que de nous envoyer de la documentation, son ingénieur s’est installé avec nous et nous a montré précisément comment configurer Spack pour nos machines. Cet accompagnement a transformé un obstacle technique en un processus clair et maîtrisable. Nous n’avons pas seulement installé un logiciel : nous avons appris à le maintenir nous-mêmes.',
    },
    {
      type: 'figure',
      image: '/images/mathis/rennes-hackathon/rennes-hackathon-back.webp',
      alt: 'Participants écoutant une présentation',
      caption:
        'Participants écoutant Cyril Tasse présenter les résultats d’un relevé du ciel obtenu en traitant les données du radiotélescope Low Frequency Array (LOFAR) avec le DDF Pipeline. Crédit : Jacques Tissot.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Aider les participants avec des tutoriels',
    },
    {
      type: 'paragraph',
      text: 'Nous nous sommes aussi occupés des utilisateurs. Un bon code ne sert à rien si personne ne sait s’en servir. Pendant l’événement, nous avons écrit des [tutoriels détaillés pour DDFacet](https://hackmd.io/l8fw0PYRQv6dm9i6KpZWPA), le logiciel d’imagerie de notre pipeline.',
    },
    {
      type: 'paragraph',
      text: 'Écrire ces guides, c’était une affaire de clarté et de simplicité. Nous voulions expliquer non seulement les étapes, mais la logique qui les sous-tend. En produisant cette documentation, nous facilitons l’usage de nos outils par d’autres astronomes. Ce soutien dépasse le hackathon et aide la communauté au sens large.',
    },
  ],
  'eclat-interview': [
    {
      type: 'paragraph',
      text: 'Dans cet entretien pour ECLAT, Mathis Certenais — doctorant à l’IRISA spécialisé en logistique des données — raconte son parcours, sa recherche sur les flux d’information du calcul exascale et l’importance de la multidisciplinarité pour la radioastronomie de demain.',
    },
    { type: 'heading', level: 2, text: 'L’entretien' },
    {
      type: 'heading',
      level: 3,
      text: 'Pour commencer, pouvez-vous vous présenter et nous parler un peu de votre parcours ?',
    },
    {
      type: 'paragraph',
      text: 'Je m’appelle Mathis Certenais, j’ai 25 ans. J’ai rejoint l’ESIR, une école d’ingénieurs à Rennes, et j’ai suivi en parallèle un double diplôme d’un an à l’UQAC, au Canada. Ce cursus portait sur l’intelligence artificielle, les objets connectés, l’informatique en nuage et la programmation pour architectures parallèles. De retour en Bretagne, j’ai travaillé au laboratoire IRISA comme ingénieur sur des sujets d’intelligence artificielle, en particulier les grands modèles de langue et la génération augmentée par recherche. Aujourd’hui, je poursuis dans la même équipe en tant que doctorant, sur un sujet lié aux systèmes de systèmes collaboratifs pour la logistique des données scientifiques.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Qu’est-ce que la logistique des données, exactement, et pourquoi est-elle cruciale pour la radioastronomie aujourd’hui ?',
    },
    {
      type: 'paragraph',
      text: 'La **logistique des données** désigne la gestion des flux d’information produits par les instruments scientifiques et les simulations complexes. Elle est indispensable pour passer à l’échelle dans le contexte du calcul exascale. Auparavant, chaque institution gérait ces flux en interne : les données étaient collectées, traitées et analysées localement. Avec la nouvelle génération de radiotélescopes, le volume d’information explose. Il faut donc concevoir cette logistique au sein des workflows, mais aussi intégrer les techniques d’imagerie sur les machines de calcul intensif et répartir le traitement de ces flux entre différentes infrastructures.',
    },
    { type: 'heading', level: 3, text: 'Parlons d’ECLAT. Quelle est sa raison d’être ?' },
    {
      type: 'paragraph',
      text: 'L’objectif premier d’ECLAT est de concevoir des systèmes cyber-physiques, autrement dit des workflows, pour la radioastronomie de demain, et de répondre ainsi aux besoins du **Square Kilometer Array (SKA)**, un radiotélescope de nouvelle génération. Pour nous, la radioastronomie est un formidable terrain d’essai pour nos outils de logistique des données. C’est un peu comme concevoir des outils — un râteau, une bêche, un seau : le laboratoire ECLAT est notre bac à sable pour construire ensemble et voir ce qui tient.',
    },
    { type: 'heading', level: 3, text: 'D’où vient cette collaboration ?' },
    {
      type: 'paragraph',
      text: 'J’ai découvert ECLAT en lisant un [article du CNRS](https://www.cnrs.fr/fr/actualite/eclat-lalliance-science-industrie-qui-repousse-les-limites-de-lobservation-astronomique) sur ce laboratoire commun qui unit science et industrie pour repousser les limites de l’observation astronomique. Nous les avons contactés, puis nous nous sommes présentés à l’inauguration du laboratoire commun.',
    },
    { type: 'heading', level: 3, text: 'Comment gérez-vous la collaboration avec d’autres disciplines ?' },
    {
      type: 'paragraph',
      text: 'La force d’ECLAT est de réunir des profils très divers — des informaticiens comme moi, des astrophysiciens, des ingénieurs, des chercheurs — pour s’attaquer aux défis de la recherche astrophysique de demain. Nous travaillons main dans la main, en co-développement, pour comprendre leurs sujets et adapter nos outils techniques, tout en veillant à ce que le produit final, une image du ciel par exemple, reste cohérent et scientifiquement valide. Cette approche **multidisciplinaire** est la clé : il s’agit de sortir de notre zone de confort pour innover ensemble.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'ECLAT implique aussi des partenaires privés. Y voyez-vous un avantage ?',
    },
    {
      type: 'paragraph',
      text: 'Oui, tout à fait. Dans ECLAT, il y a des partenaires publics et privés, mais personnellement, nous ne faisons aucune différence. Tout le monde est là pour la science, avec des objectifs personnels mais aussi, et surtout, des objectifs communs : faire avancer la science et relever les défis de la radioastronomie de demain. Cet écosystème complet est nécessaire pour y parvenir.',
    },
    { type: 'heading', level: 3, text: 'Vous participez au projet NumPEx. Pouvez-vous nous en dire plus ?' },
    {
      type: 'paragraph',
      text: 'NumPEx est un programme français qui fait avancer les enjeux informatiques de demain : le numérique pour l’exascale. Je suis actif au sein de **YoungPEx** comme membre du comité, un rassemblement de tous les jeunes impliqués dans NumPEx qui travaillent sur des questions touchant notre génération. Nous nous penchons notamment sur l’empreinte énergétique, la manière de mener une recherche respectueuse de l’environnement, la multidisciplinarité dans la recherche scientifique, l’acceptabilité du calcul haute performance dans la société et l’usage de l’IA dans nos travaux.',
    },
    { type: 'heading', level: 3, text: 'Cela vaut-il la peine de faire une thèse ?' },
    {
      type: 'paragraph',
      text: 'Une thèse, c’est avant tout un **choix de vie**. Il faut une certaine indépendance, parce que nous décidons de nos journées, et bien sûr un minimum de passion pour son sujet. Ce que je trouve incroyable, c’est l’humain et l’échange de savoirs. Travailler avec des spécialistes de domaines aussi différents que les astrophysiciens est une occasion unique d’apprendre des sujets très pointus.',
    },
  ],
  'predicting-for-sizing': [
    { type: 'heading', level: 2, text: 'Le problème du dimensionnement' },
    {
      type: 'paragraph',
      text: 'Toute campagne scientifique sur un supercalculateur commence par un **pari**. Combien de nœuds ? Combien de mémoire ? Combien de temps l’exécution va-t-elle durer ? Pour le **DDF Pipeline** — le logiciel d’auto-calibration et d’imagerie du radiotélescope **LOFAR** — l’enjeu est considérable : la dernière publication de données LoTSS (LOFAR Two-metre Sky Survey) a consommé à elle seule **16 millions d’heures de calcul**. Et derrière chacune de ces heures se cache une décision de dimensionnement prise, le plus souvent, à l’aveugle. La documentation du DDF Pipeline est publiée sur [le site de documentation du DDF Pipeline](https://ddf.mathiscertenais.com/fr).',
    },
    {
      type: 'paragraph',
      text: 'Les astronomes qui utilisent le DDF Pipeline sont des scientifiques, pas des spécialistes du calcul intensif. Ils allouent les précieuses heures de calcul de leur projet par l’intermédiaire de **SLURM**, un ordonnanceur qui leur demande de déclarer leurs besoins à l’avance (--time, --cpus-per-task, --mem) puis applique une **politique d’équité** qui récompense les projets consommant moins que ce qui leur a été accordé. Surdimensionnez, et vous gaspillez des ressources, perdez de la priorité et attendez plus longtemps dans les files ; sous-dimensionnez, et votre tâche échoue. Traduire des paramètres scientifiques en dimensionnement correct relève du jeu de devinettes, avec un coût réel des deux côtés.',
    },
    {
      type: 'figure',
      image: '/images/mathis/predicting-for-sizing/ddf-workflow.webp',
      alt: 'Le workflow du DDF Pipeline : télécharger les données, exécuter le pipeline, déposer les résultats',
      caption:
        'Le workflow du DDF Pipeline — trois étapes pour lesquelles nous aimerions connaître le site le plus adapté à leur exécution.',
    },
    { type: 'heading', level: 2, text: 'Pourquoi deviner coûte si cher' },
    {
      type: 'paragraph',
      text: 'La difficulté ne vient pas d’un manque d’expérience, mais d’un manque de prévisibilité. Les exécutions du DDF Pipeline varient selon **plusieurs dimensions à la fois**, et un seul changement peut déplacer l’empreinte de ressources d’un ordre de grandeur :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**Paramètres de l’application.** La résolution de l’image de sortie va de **5 000×5 000 à 20 000×20 000 pixels**, ce qui fait passer la mémoire au pic de **~10 Go à ~400 Go**.',
        '**Volume des données d’entrée.** De quelques centaines de mégaoctets à plusieurs gigaoctets, ce qui étire le temps d’exécution de **quelques minutes à plusieurs jours** sur un seul nœud.',
        '**Structure des données.** Entre **1 et 24 sous-bandes de fréquence**, chacune modifiant la façon dont la charge se répartit — et son efficacité énergétique — sur les nœuds alloués.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Ajoutez une **dimension multi-sites** et le problème se complexifie. Dans les workflows répartis entre plusieurs centres, le dimensionnement conditionne le placement des tâches : espace disque, attente en file et site d’exécution dépendent tous de l’empreinte que vous avez prédite. Les contraintes matérielles diffèrent d’un site à l’autre — **768 Go par nœud** sur Adastra, **192 Go de mémoire par nœud** sur Jean Zay, **228 Go par nœud** sur Joliot-Curie — et une configuration qui tient sur une machine peut être impossible sur une autre.',
    },
    {
      type: 'paragraph',
      text: 'L’espace des configurations est tout simplement **trop vaste pour être testé exhaustivement**. Ce n’est pas un problème que l’on résout une fois pour toutes : il appelle un modèle qui **continue d’apprendre** à mesure que les exécutions s’accumulent.',
    },
    { type: 'heading', level: 2, text: 'Ce qu’il faut pour y parvenir' },
    {
      type: 'paragraph',
      text: 'Construire un modèle prédictif à apprentissage continu est un travail d’équipe en cinq pièces, chacune portée par un spécialiste différent et conçue pour s’emboîter avec les autres :',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Carte de connaissances structurée** — une description de l’environnement d’exécution propre au supercalculateur, mise en correspondance avec les métriques SLURM.',
        '**Jeu d’indicateurs de performance des tâches, JoPInS** — la structure qui contient les mesures des indicateurs de performance des tâches des applications descripteurs formelles, relativement à leurs exécutions.',
        '**Greffon de supervision** — le collecteur qui capture les preuves des tâches réelles.',
        '**Base de données** — le magasin central où toutes les exécutions s’accumulent au format JoPInS.',
        '**Apprentissage automatique exposé en tant que HAPS** — un modèle entraîné par version d’application et par environnement d’exécution, avec accès aux ressources et aux applications de calcul intensif pour son apprentissage continu.',
      ],
    },
    {
      type: 'heading',
      level: 3,
      text: 'Première étape — une carte de connaissances structurée de l’environnement d’exécution',
    },
    {
      type: 'paragraph',
      text: 'Avant de pouvoir prédire, il faut pouvoir **décrire**. La carte de connaissances structurée (ou ontologie) formalise l’environnement d’exécution propre au supercalculateur dans lequel les tâches s’exécutent. Sa valeur tient à la mise en correspondance : aligner la **carte de connaissances structurée des tâches** sur les **métriques SLURM** brutes, pour qu’une description conceptuelle — « cette tâche avait besoin d’un nœud à grande mémoire » — devienne une grandeur mesurable et comparable.',
    },
    {
      type: 'figure',
      image: '/images/mathis/predicting-for-sizing/job-ontology.webp',
      alt: 'Visualisation de l’ontologie des tâches décrivant l’environnement d’exécution du supercalculateur',
      caption:
        'La carte de connaissances structurée des tâches — le pont entre la façon dont les chercheurs pensent leurs exécutions et la façon dont SLURM les mesure. Crédit : Gaëlle Richet.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Deuxième étape — décrire chaque exécution avec JoPInS',
    },
    {
      type: 'paragraph',
      text: 'Chaque exécution est capturée par un **jeu d’indicateurs de performance des tâches, JoPInS**. Le descripteur définit les **paramètres d’entrée** — réglages de l’application et choix système — et les **métriques de sortie** — temps, mémoire, énergie — pour chaque tâche. Chaque indicateur est représenté par un triplet : **JoPInS = (valeur, type de valeur, description)**, une structure assez simple pour être collectée à grande échelle et assez riche pour servir à l’apprentissage.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Troisième étape — recueillir les preuves du terrain',
    },
    {
      type: 'paragraph',
      text: 'Une paire de greffons transforme les tâches réelles en données d’apprentissage. Le client en ligne de commande, **cli-monitoring-haps**, collecte les informations sur les tâches d’une application donnée, exposée en tant que HAPS, dans le contexte d’une **campagne de publication de données**. Le collecteur côté serveur, **server-monitoring-haps**, lit les **métriques système** de SLURM (sacct -j <JOB_ID>) et récupère les **métriques propres à l’application** dans la base HAPS. Chaque exécution est ensuite formalisée en JoPInS et envoyée à la base de données.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Quatrième étape — centraliser dans la base de données',
    },
    {
      type: 'paragraph',
      text: 'Tous ces enregistrements JoPInS atterrissent dans la base de données — la source unique de vérité sur le comportement réel des applications sur de vraies machines. C’est la mémoire du système, et le carburant du modèle.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Cinquième étape — relier l’apprentissage automatique au système',
    },
    {
      type: 'paragraph',
      text: 'La boucle se referme autour de **HAPS** (services applicatifs de calcul intensif), dans un dispositif qui reste **conforme aux exigences de sécurité des ZRR** imposées aux supercalculateurs français, considérés comme des actifs stratégiques nationaux. Étape 1 : exécution de campagnes d’applications scientifiques sur les supercalculateurs. Étape 2 : collecte des données par le greffon de supervision. Étape 3 : entraînement et évaluation du modèle — un **modèle d’apprentissage automatique** est entraîné sur le jeu de données d’une campagne, testé, sa précision mesurée, et seulement alors exposé lui-même en tant que HAPS.',
    },
    { type: 'heading', level: 2, text: 'De l’exécution à la prédiction' },
    {
      type: 'paragraph',
      text: 'Une fois la boucle en marche, les pièces produisent quelque chose de nouveau : un **modèle d’apprentissage automatique exposé comme un service**. Entraînez un modèle expert sur les données d’une campagne, mesurez sa précision, et le modèle devient un oracle qui prédit, pour toute nouvelle configuration, le **temps d’exécution**, la **mémoire utilisée** et la **consommation d’énergie** de l’application. L’objectif est pratique : compte tenu de la variabilité des paramètres et des données d’entrée, identifier les **configurations d’allocation qui offrent le meilleur compromis entre temps d’exécution et consommation d’énergie** — avant qu’une seule heure de calcul ne soit dépensée.',
    },
    { type: 'heading', level: 2, text: 'De la devinette à la connaissance' },
    {
      type: 'paragraph',
      text: 'Un ordonnanceur vous demande de prédire votre propre avenir — et traditionnellement, cette prédiction relevait du jugement personnel. Avec un modèle qui apprend en continu, nourri par les exécutions réelles, la conversation change. Le supercalculateur cesse de demander à ses utilisateurs de deviner et se met à leur dire ce dont ils ont besoin. **Le dimensionnement cesse d’être un pari** — et les scientifiques peuvent consacrer leurs heures de calcul à la science, pas aux intuitions.',
    },
  ],
  'mcp-server-software-ontology': [
    { type: 'heading', level: 2, text: 'Le problème silencieux du logiciel' },
    {
      type: 'paragraph',
      text: 'Derrière chaque application scientifique complexe se cache un **labyrinthe de paramètres de configuration** — souvent compris par une poignée de développeurs principaux seulement. C’est particulièrement vrai pour le **DDF Pipeline**, un logiciel d’auto-calibration et d’imagerie conçu pour le radiotélescope **LOFAR** (Low Frequency Array). Une seule exécution y mobilise **des centaines de paramètres**, et en modifier un peut changer des semaines de coûts de calcul ou le résultat scientifique final.',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/ddf-sourcecode.webp',
      alt: 'Capture d’écran du dépôt de code source du DDF Pipeline',
      caption:
        'Le code source du DDF Pipeline — aujourd’hui, le seul endroit où réside réellement la signification de ces centaines de paramètres.',
    },
    {
      type: 'paragraph',
      text: 'Pour les développeurs qui maintiennent le logiciel, ces réglages sont des compagnons familiers. Pour la communauté qui l’utilise, ils sont un obstacle. La « bonne » configuration n’est jamais **figée** : elle dépend du **volume des données d’entrée**, du **système de calcul** qui effectuera le traitement et, surtout, des **besoins propres à l’utilisateur**. **La documentation seule ne peut pas saisir ce contexte.** La documentation de référence du pipeline, publiée sur [le site de documentation du DDF Pipeline](https://ddf.mathiscertenais.com/fr), comprend une référence des options. Résultat : cette connaissance critique quitte rarement le code source — [github.com/mhardcastle/ddf-pipeline](https://github.com/mhardcastle/ddf-pipeline) — ce qui laisse un logiciel puissant inaccessible à ceux qui en ont le plus besoin.',
    },
    {
      type: 'paragraph',
      text: 'Notre approche renverse la perspective. Plutôt que de demander aux utilisateurs de mémoriser des centaines de réglages, nous construisons une **interface conversationnelle pour le code lui-même**. Nous structurons l’espace des paramètres de l’application en une base de connaissances interrogeable, nous la vectorisons, et nous l’exposons par un serveur **MCP** (Model Context Protocol). **Le logiciel cesse d’être un outil muet pour devenir un assistant capable de s’expliquer**, auquel les chercheurs peuvent simplement poser la question.',
    },
    { type: 'heading', level: 2, text: 'Le cas d’étude : ce que les paramètres commandent réellement' },
    {
      type: 'paragraph',
      text: 'Le DDF Pipeline transforme les observations de LOFAR en relevés du ciel à grand champ. Ses sorties sont les images qui illustrent les articles d’astronomie — et chacune porte l’empreinte des décisions prises en amont sur les paramètres : échelle de pixels, faisceau de restauration, masquage, compression, allocation de processeurs. Les figures ci-dessous proviennent de **LoTSS-DR3**, une publication de données produite avec le logiciel même dont nous voulons expliquer les paramètres.',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/ddf-survey.webp',
      alt: 'Reprojection des images mosaïques de LoTSS-DR3 et image RMS correspondante',
      caption:
        'En haut : reprojection des images mosaïques de LoTSS-DR3. En bas : l’image RMS correspondante. Les contours jaunes et bleus délimitent les zones LoTSS-DR1 et LoTSS-DR2, soit respectivement 2 % et 27 % du ciel boréal ; le contour noir montre la couverture de LoTSS-DR3, 88 %. Les petits points gris marquent les 3168 pointés LoTSS, dont 2551 figurent dans cette publication. Source : [LoTSS Data Release 3](https://ui.adsabs.harvard.edu/abs/2026A%26A...707A.198S/abstract)',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/ddf-image.webp',
      alt: 'Exemple de région de 45 deg² du ciel extragalactique issu de LoTSS-DR3',
      caption:
        'Exemple de région de 45 deg² du ciel extragalactique issu de LoTSS-DR3 — typiquement environ 30 000 sources détectées au-dessus de 4,5×RMS. On y remarque les radiogalaxies NGC 315 (en bas) et 3C 31 (en bas au centre-gauche), ainsi que la galaxie spirale M 31 (en haut).',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/ddf-supernova.webp',
      alt: 'Région du plan galactique où la densité de restes de supernova connus est la plus élevée dans LoTSS-DR3',
      caption:
        'Région du plan galactique où la densité de restes de supernova connus est la plus élevée dans LoTSS-DR3 : 190 deg² centrés sur une longitude galactique de 43,5°, incluant G054.4-00.3, G049.2-00.7, G043.9+01.6, G039.7-02.0 et G034.7-00.4.',
    },
    {
      type: 'paragraph',
      text: 'Ces images sont l’enjeu. Chaque pixel y est conditionné par des paramètres que seuls quelques mainteneurs maîtrisent aujourd’hui entièrement.',
    },
    { type: 'heading', level: 2, text: 'La solution : donner une voix au logiciel' },
    {
      type: 'paragraph',
      text: 'Comment apprendre un logiciel à une intelligence artificielle ? Nous ne lui donnons pas simplement du code brut. Nous construisons une carte de connaissances structurée (ou ontologie) de l’espace des paramètres. Voyez cela comme offrir à l’IA une **table des matières** précise et un **glossaire technique** du logiciel. Chaque réponse s’appuie ainsi sur la base de code réelle, ce qui l’empêche d’inventer un paramètre qui n’existe pas.',
    },
    { type: 'heading', level: 3, text: 'Première étape — structurer la connaissance' },
    {
      type: 'paragraph',
      text: 'Construire cette carte structurée est un **exercice multidisciplinaire**. Nous travaillons avec les développeurs pour représenter l’application fidèlement, et avec les utilisateurs finaux pour qu’elle reste lisible. L’information utile est extraite de la base de code puis convertie dans un format normalisé (Turtle/TTL) que les machines savent comprendre.',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/ddf-ontology.webp',
      alt: 'Visualisation de la structure de connaissances du DDF Pipeline',
      caption:
        'Visualisation de la structure de connaissances du DDF Pipeline : paramètres regroupés en sections, avec leurs types de données, valeurs par défaut, unités et descriptions.',
    },
    {
      type: 'paragraph',
      text: 'Ces données structurées deviennent ensuite une **base de données vectorielle** — une représentation qu’un modèle de plongement léger (ici all-MiniLM-L6-v2) sait interroger en langage naturel.',
    },
    { type: 'heading', level: 3, text: 'Deuxième étape — l’exposer par MCP' },
    {
      type: 'paragraph',
      text: '**MCP**, le Model Context Protocol, est le standard ouvert qui permet à des assistants comme Claude Code et OpenCode de se connecter à des outils et à des sources de données externes. Il devient le pont entre les chercheurs et cette base de connaissances : le serveur héberge le modèle de plongement, dialogue avec la base de données et expose une API REST qui répond à des questions en langage naturel avec les principaux nœuds de la structure.',
    },
    {
      type: 'figure',
      image: '/images/mathis/mcp-server-software-ontology/mcp-swagger.webp',
      alt: 'Documentation d’API du serveur MCP exposant la base de connaissances',
      caption:
        'La documentation d’API du serveur MCP : interroger la base de connaissances en langage naturel, recevoir en retour des nœuds structurés.',
    },
    {
      type: 'paragraph',
      text: 'Demandez « comment changer la taille de l’image en pixels ? » et le serveur répond par des nœuds classés, issus de la structure :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**image.imsize** — section **image**, type de donnée **int**, défaut **20000**, « taille de l’image en pixels », unité **pixel**.',
        '**image.cellsize** — type de donnée **float**, défaut **1.5**, « taille du pixel en arcsec », unité **arcsec**.',
        '**machine.NCPU_DDF** — « nombre de processeurs à utiliser pour DDF », **sélectionné automatiquement** si laissé vide.',
        '**masking.tgss_radius** — « rayon du masque TGSS en pixels », défaut **8.0**, unité **pixel**.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Aucune approximation et aucun paramètre inventé : chaque réponse est ancrée dans la base de code réelle, par cette connaissance structurée.',
    },
    { type: 'heading', level: 3, text: 'Troisième étape — une interface conversationnelle souveraine' },
    {
      type: 'paragraph',
      text: 'La dernière pièce est l’interface où les chercheurs posent réellement leurs questions. Nous utilisons **Ragarenn**, une plateforme souveraine hébergeant des grands modèles de langue accessibles par la fédération d’identité **eduGAIN** — un dispositif pensé pour la **confidentialité des données**, où rien ne sort d’un périmètre de confiance. Elle expose une API compatible avec le standard d’OpenAI, et nous connectons **OpenCode** (ou Claude Code) à la fois au modèle et au serveur MCP, pour que la conversation ait lieu dans l’interface de développement que les chercheurs utilisent déjà.',
    },
    { type: 'heading', level: 2, text: 'Le résultat : de la documentation au dialogue' },
    {
      type: 'paragraph',
      text: 'Connectez le serveur MCP à l’interface de votre choix et le logiciel finit par répondre de lui-même. Sa force décisive est la **modularité**.',
    },
    {
      type: 'paragraph',
      text: 'Vous pouvez fonctionner en **mode strict**, où le modèle ne répond qu’à partir des informations réelles contenues dans la base de connaissances structurée. Dans ce mode, si un paramètre n’y est pas défini, l’IA ne l’inventera pas : chaque paramètre qu’elle mentionne existe vraiment dans le code.',
    },
    {
      type: 'paragraph',
      text: 'Vous pouvez aussi enrichir ces réponses ancrées avec un **modèle connecté au web**, pour y ajouter un contexte externe (par exemple les bonnes pratiques de projets similaires). Les deux modes partagent la même garantie essentielle : **la source de vérité est le logiciel lui-même, pas les données d’entraînement de l’IA.**',
    },
    {
      type: 'paragraph',
      text: 'La documentation suppose un lecteur prêt à creuser des pages de texte. Ce système suppose une conversation. En exposant l’espace caché des paramètres d’un logiciel scientifique comme une matière qu’une IA peut lire et expliquer, nous transformons un outil muet en un collègue qui connaît la base de code — et laissons les scientifiques regarder le ciel plutôt que les paramètres.',
    },
    { type: 'heading', level: 3, text: 'Où trouver la documentation et ses points d’entrée pour agents' },
    {
      type: 'paragraph',
      text: 'La documentation du DDF Pipeline est publiée sur [le site de documentation du DDF Pipeline](https://ddf.mathiscertenais.com/fr), et le site expose ses pages par MCP sur [le serveur MCP de la documentation](https://ddf.mathiscertenais.com/mcp) — un serveur de documentation, distinct du serveur de la base de connaissances des paramètres décrit dans cet article. Les pages techniques sont en anglais. Voici les points d’entrée :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '[Serveur MCP](https://ddf.mathiscertenais.com/mcp) — la documentation exposée par le Model Context Protocol (Streamable HTTP).',
        '[skill.md](https://ddf.mathiscertenais.com/skill.md) — la compétence d’agent qui décrit comment utiliser la documentation.',
        '[llms.txt](https://ddf.mathiscertenais.com/llms.txt) — l’index lisible par machine des pages publiées ; [llms-full.txt](https://ddf.mathiscertenais.com/llms-full.txt) les concatène.',
        '[Page d’accueil de la documentation](https://ddf.mathiscertenais.com/ddf-pipeline) — le pilote, DDFacet, killMS, les notes machines et le glossaire.',
        'Chaque page est aussi disponible en Markdown en ajoutant .md à son URL — par exemple [ddf-pipeline/index.md](https://ddf.mathiscertenais.com/ddf-pipeline/index.md).',
      ],
    },
  ],
  youngpex: [
    {
      type: 'paragraph',
      text: 'YoungPEx est le groupe de travail des jeunes chercheurs au sein de **NumPEx**, le programme de recherche français pour le calcul exascale. Avec **53 membres sur son serveur Discord** et **27 participants à sa première assemblée générale**, il rassemble des stagiaires, des doctorants, des postdoctorants, des ingénieurs, de jeunes contractuels et des permanents — toute personne, à n’importe quelle étape de son parcours, qui souhaite s’impliquer. Ses membres y discutent des questions qui comptent pour leur génération : l’impact environnemental du calcul, l’interdisciplinarité et l’usage de l’IA dans la recherche scientifique.',
    },
    {
      type: 'paragraph',
      text: 'NumPEx — « Numérique pour l’Exascale » — a été lancé en 2023 pour développer les compétences et les infrastructures nécessaires au calcul exascale, à l’échelle du quintillion (10¹⁸) d’opérations par seconde. Sa recherche s’organise en cinq projets ciblés :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**Exa-MA (PC1)** — méthodes et algorithmes pour le calcul exascale',
        '**Exa-SofT (PC2)** — logiciels et outils pour le calcul intensif',
        '**Exa-DoST (PC3)** — outils et logiciels orientés données',
        '**Exa-AToW (PC4)** — outils et architectures pour les workflows à grande échelle',
        '**Exa-DI (PC5)** — développement et intégration d’outils par les applications',
      ],
    },
    { type: 'heading', level: 2, text: 'Qu’est-ce que YoungPEx ?' },
    {
      type: 'paragraph',
      text: 'Réunir de jeunes chercheurs dans un groupe de travail est une initiative novatrice au sein du programme. L’objectif est de leur donner l’espace d’exprimer leurs propres idées : en créant un réseau de jeunes chercheurs, de nouvelles dynamiques de recherche émergent à travers tout NumPEx. Les buts sont de **stimuler les échanges entre les différents projets ciblés**, de **créer des synergies entre chercheurs** et de **préparer les collaborations à venir**.',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '**Rencontrer ses pairs** de tout le programme, au-delà de son propre projet et de son laboratoire.',
        '**Discuter des défis scientifiques**, pour que les échanges et les collaborations entre centres et projets se nouent plus facilement.',
        '**Parler du monde académique** — son fonctionnement, et à quoi ressemblent les carrières.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Le groupe aborde tout ce que ses membres souhaitent apporter : l’impact environnemental de la recherche, l’impact sociétal et l’acceptabilité du calcul intensif, les inégalités sociales et de genre dans le monde académique, la vie académique et les carrières, et l’IA.',
    },
    {
      type: 'paragraph',
      text: 'Le groupe de travail a tenu une session de lancement lors de l’assemblée générale de NumPEx en mars, sa première assemblée générale à Toulouse en novembre, participé aux événements Trans’Numériques à Rennes et publié une présentation dans la revue Matapli.',
    },
    { type: 'heading', level: 2, text: 'La première assemblée générale, à Toulouse' },
    {
      type: 'paragraph',
      text: 'L’événement phare de 2025 pour le groupe a été sa première assemblée générale. **Vingt-sept jeunes chercheurs** de laboratoires de toute la France se sont réunis du **12 au 14 novembre 2025** à l’INP-ENSEEIHT de Toulouse. Sur quatre demi-journées, le programme a combiné un atelier sur l’impact environnemental du calcul intensif, une assemblée générale pour discuter des prochaines actions du groupe, et un atelier sur les inégalités sociales et de genre dans la recherche.',
    },
    { type: 'heading', level: 3, text: 'L’impact environnemental du calcul intensif' },
    {
      type: 'paragraph',
      text: 'L’atelier était animé par **Georges Da Costa** (IRIT, Exa-SofT), professeur d’informatique à l’Université de Toulouse, en réponse à un vif intérêt des jeunes chercheurs pour l’impact environnemental de leur travail.',
    },
    {
      type: 'paragraph',
      text: 'L’introduction a rappelé que la production et la consommation d’énergie sont une question **collective** plutôt qu’individuelle. La consommation et les émissions françaises sont liées à celles de ses voisins : les ressources énergétiques européennes forment un réseau interconnecté. Les émissions attribuées à une personne ne se limitent pas à sa consommation directe — elles incluent celles générées par les services publics dont elle bénéficie, par les importations, et par les usages numériques comme les services en nuage, dont l’empreinte carbone est souvent sous-estimée. Les enjeux géopolitiques pèsent aussi sur Internet lui-même : des infrastructures stratégiques comme les câbles sous-marins conditionnent la souveraineté numérique et la sécurité des États, et la dépendance au lithium produit hors d’Europe illustre la vulnérabilité des chaînes d’approvisionnement pour les matériaux critiques des technologies de transition énergétique.',
    },
    {
      type: 'paragraph',
      text: 'Le logiciel n’est pas épargné. La complexité croissante des applications rend l’optimisation globale de la consommation d’énergie plus difficile, tandis que l’absence d’architecture claire génère du code mort et des coûts superflus. Retirer les fonctionnalités obsolètes et documenter rigoureusement le code permet de le « recycler » — le réécrire plus efficacement, ce qui réduit à la fois le temps de débogage et les ressources consommées par les chaînes d’intégration continue. La conclusion était qu’une **approche systémique** est nécessaire : optimiser les ressources, sécuriser les infrastructures et repenser la conception logicielle pour un avenir plus durable.',
    },
    { type: 'heading', level: 3, text: 'Mise en pratique : mesurer la consommation d’énergie' },
    {
      type: 'paragraph',
      text: 'Les doctorants du programme travaillant sur la consommation énergétique des supercalculateurs ont suscité une vraie curiosité chez leurs pairs ; Georges Da Costa a donc prolongé l’atelier par une présentation d’outils pour **mesurer** la consommation d’énergie des calculs dans les centres de calcul.',
    },
    {
      type: 'paragraph',
      text: '**MOJITO/S** est un ensemble d’outils libres pour surveiller l’usage de l’énergie et du réseau au niveau du système d’exploitation, disponible sur [gitlab.irit.fr](https://gitlab.irit.fr/sepia-pub/mojitos). La session a aussi rappelé que la communauté scientifique française dispose de l’environnement **Grid’5000** ([grid5000.fr](https://www.grid5000.fr)) pour mener des recherches en calcul parallèle distribué, calcul intensif, données massives et IA — un ensemble de plateformes expérimentales offrant une grande liberté à ses utilisateurs, en particulier un accès essentiel aux wattmètres attachés aux ressources de calcul.',
    },
    {
      type: 'paragraph',
      text: 'Mathis Certenais a clos l’atelier par une présentation d’**Impacts-HPC**, un outil développé dans le projet Exa-AToW avec le groupe de recherche EcoInfo. C’est une [bibliothèque Python](https://impacthpc-cc8227.pages.in2p3.fr/index.html) qui évalue l’impact à l’usage pour les phases d’extraction, de production et de distribution, une analyse complète du cycle de vie étant prévue. L’outil calcule l’impact environnemental selon trois critères : le potentiel de réchauffement global, l’épuisement des ressources abiotiques et la consommation d’énergie primaire. Impacts-HPC complète les indicateurs fournis par le portail web DARI utilisé pour allouer des ressources sur les centres de calcul de l’IDRIS, du CINES et du TGCC ; les informations du portail s’appuient sur la méthode du collectif [Labos 1point5](https://labos1point5.org/les-rapports/estimation-empreinte-calcul).',
    },
    { type: 'heading', level: 3, text: 'Questions et idées des participants' },
    {
      type: 'paragraph',
      text: 'L’atelier s’est achevé sur les questions des participants à propos de l’usage du calcul intensif — des questions que les outils ci-dessus peuvent aider à trancher :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'Obtenir des **mesures de l’impact environnemental** des simulations réalisées — qui dépend de l’origine de l’électricité au moment de l’exécution, nucléaire ou charbon par exemple — à travers une information parlante comme le coût financier.',
        'Avoir une idée de **la façon de dimensionner les tâches** en fonction des besoins réels (nombre de nœuds, etc.).',
        'Trouver un **équilibre entre le coût de calcul et l’impact de la recherche**, avec l’avis d’experts d’autres disciplines.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Les diapositives utilisées pendant l’atelier sont disponibles sur le site de NumPEx ([numpex.org](https://numpex.org/the-first-youngpex-general-meeting/)).',
    },
    { type: 'heading', level: 2, text: 'Activités de la communauté' },
    { type: 'heading', level: 3, text: 'Retour de YoungPEx sur l’usage des grands modèles de langue pour la programmation' },
    {
      type: 'paragraph',
      text: 'Pour la 55ᵉ édition du forum ORAP, sur le thème « IA générative pour le HPC : une nouvelle rupture ? », le comité de YoungPEx a interrogé le groupe de travail sur son usage des grands modèles de langue en programmation. Les résultats ont été présentés le **28 novembre 2025**, et la session est décrite sur [orap.irisa.fr](https://orap.irisa.fr/les-grands-modeles-de-langage-une-rupture-de-pratique-pour-le-developpement-de-codes-hpc/).',
    },
    {
      type: 'paragraph',
      text: 'Un questionnaire de 12 questions, envoyé par courriel, a montré que **18 personnes sur 25** utilisent ces modèles. Parmi ces 18 utilisateurs, **16 utilisent les modèles GPT** et **72 % combinent des modèles de fournisseurs différents** ; la moitié les utilisent quotidiennement, principalement pour comprendre, générer et déboguer du code. Sur ces 18, **16 estiment que les grands modèles améliorent leur productivité** et **7 constatent une amélioration de leurs compétences en programmation**. La satisfaction sur la qualité du code généré est plus mitigée : seuls **7 s’en déclarent satisfaits**, 6 la jugent moyenne et 4 insuffisante. Les principaux obstacles identifiés sont **des résultats inconstants** et **un manque de compréhension du contexte**.',
    },
    {
      type: 'figure',
      image: '/images/mathis/youngpex/ai-models.webp',
      alt: 'Extrait de la présentation YoungPEx sur l’usage des grands modèles de langue pour la programmation, portant sur les modèles utilisés par les membres.',
      caption:
        'Extrait de la présentation YoungPEx sur l’usage des grands modèles de langue pour la programmation : les modèles utilisés par les membres.',
    },
    {
      type: 'figure',
      image: '/images/mathis/youngpex/ai-challenges.webp',
      alt: 'Extrait de la présentation YoungPEx sur l’usage des grands modèles de langue pour la programmation, portant sur les difficultés rapportées par les membres.',
      caption:
        'Extrait de la présentation YoungPEx sur l’usage des grands modèles de langue pour la programmation : les difficultés rapportées par les membres.',
    },
    { type: 'heading', level: 3, text: 'Inégalités sociales et de genre dans le monde académique' },
    {
      type: 'paragraph',
      text: 'Longtemps réservée à un cercle social étroit, la recherche académique s’est progressivement ouverte, notamment aux femmes et aux minorités de genre. Conscient qu’il reste du chemin, le groupe a consacré une matinée à la sensibilisation aux inégalités sociales et de genre, avec l’espoir de contribuer, à son échelle, à un milieu de travail plus inclusif.',
    },
    {
      type: 'paragraph',
      text: 'Yasmina Asso a présenté les résultats d’études de l’**Observatoire des inégalités** ([inegalites.fr](https://www.inegalites.fr/)). L’organisme propose une adaptation du célèbre jeu Monopoly qui rend les inégalités réelles tangibles : il est construit sur les données de ses études sur les inégalités en France, liées notamment au genre, au handicap, aux ressources et aux origines. L’activité s’est conclue par une discussion collective sur ce que les participants avaient observé, et sur la façon dont les règles économiques façonnent les positions sociales et les inégalités de départ.',
    },
    {
      type: 'figure',
      image: '/images/mathis/youngpex/general-assembly-monopoly.webp',
      alt: 'Participants jouant au Monopoly des inégalités pendant l’assemblée générale de YoungPEx.',
      caption: 'Une session du Monopoly des inégalités pendant l’assemblée générale.',
    },
    {
      type: 'paragraph',
      text: 'Les échanges se sont ensuite tournés vers le monde académique — les mathématiques et l’informatique en particulier. Julie Lesthelle (Université de Bordeaux) a présenté son mémoire de master, [« Les études en licence de mathématiques sous le prisme du genre »](https://inria.hal.science/hal-05368894), qui fonde la définition du **leaky pipeline** : les minorités sont moins représentées dans les postes à responsabilité que dans les autres — moins de directrices et directeurs de recherche que de chargés et chargées de recherche, par exemple.',
    },
    {
      type: 'paragraph',
      text: 'Son travail met en évidence deux freins chez les jeunes femmes en science : la **peur de se tromper** — dans des domaines où l’expérimentation et l’expression du doute sont essentielles à l’apprentissage — et la socialisation genrée, comme un contact plus tardif avec l’informatique que leurs pairs masculins. Les enseignants jouent un rôle décisif : lire le langage corporel des étudiants permet de valoriser l’erreur comme une étape constructive et d’anticiper des questions implicites. Pour les jeunes chercheurs présents, **la lutte contre les inégalités est une responsabilité collective qui demande une mobilisation continue**.',
    },
    {
      type: 'figure',
      image: '/images/mathis/youngpex/general-assembly-back.webp',
      alt: 'Julie Lesthelle s’exprimant devant le groupe YoungPEx pendant l’assemblée générale.',
      caption: 'Julie Lesthelle s’exprimant devant YoungPEx.',
    },
    { type: 'heading', level: 2, text: 'Publications' },
    {
      type: 'paragraph',
      text: 'YoungPEx écrit aussi. Le groupe a contribué à une présentation dans **MATAPLI**, la revue de la Société de Mathématiques Appliquées et Industrielles, dans le [numéro 139](https://www.ceremade.dauphine.fr/~chupin/Matapli/139/Matapli139.pdf).',
    },
    {
      type: 'figure',
      image: '/images/mathis/youngpex/matapli.webp',
      alt: 'Couverture de la présentation YoungPEx dans la revue MATAPLI, numéro 139.',
      caption: 'La présentation de YoungPEx dans MATAPLI, numéro 139.',
    },
    {
      type: 'paragraph',
      text: 'Un poster présentant le groupe — son contexte et ses enjeux, ses objectifs et ses avancées actuelles — a été exposé à l’événement [Trans’Numériques 2026](https://numpex.org/trans-numeriques-2026/), du 2 au 5 février 2026.',
    },
    { type: 'heading', level: 2, text: 'Pour aller plus loin' },
    {
      type: 'paragraph',
      text: 'La page officielle de YoungPEx est sur [numpex.org/youngpex](https://numpex.org/youngpex/), et la première assemblée générale dispose de son propre compte rendu et de ses diapositives sur [numpex.org/the-first-youngpex-general-meeting](https://numpex.org/the-first-youngpex-general-meeting/).',
    },
  ],
  'autonomous-science-agentic-ai': [
    { type: 'paragraph', text: 'La science autonome se raconte comme une boucle : un agent propose une expérience, un robot l’exécute, un modèle lit le résultat et propose le suivant. Des morceaux existent : des agents qui décomposent une expérience, des ordonnanceurs qui acceptent un plan produit par une machine, des installations avec une API. La question n’est plus si la boucle se ferme, mais qui répond.' },
    { type: 'paragraph', text: 'Le laboratoire n’est pas une salle : EOSC, quelques grappes locales, trois supercalculateurs français — Adastra au CINES, Jean Zay à l’IDRIS, Joliot-Curie au TGCC. Sur EOSC et les grappes, un agent planifie, soumet et lit ; sur les trois machines françaises, il s’arrête sur une invite qui demande à un humain de confirmer, afin de prendre la responsabilité de l’exécution.' },
    { type: 'heading', level: 2, text: 'Ce que veut dire autonome quand la machine est un actif national' },
    { type: 'paragraph', text: 'En France, un supercalculateur est un actif stratégique national. Les centres relèvent du cadre de protection du potentiel scientifique et technique de la Nation, le PPST, et leurs parties sensibles sont classées en zones à régime restrictif, les ZRR. L’accès est nominatif, la responsabilité personnelle et non délégable, la circulation dans la zone est tracée.' },
    { type: 'paragraph', text: 'Un agent n’a pas d’existence dans ce régime : il agit avec les droits du compte qui l’a lancé et ne peut pas être la personne nommée qui répond d’un job. « Autonome » y fait donc deux métiers : sur EOSC ou une grappe locale, une boucle sans personne dans la salle ; sur les trois machines françaises, une autonomie plus étroite.' },
    { type: 'heading', level: 2, text: 'L’agent écrit le tableau des tâches' },
    { type: 'paragraph', text: 'Le premier artefact demandé à un agent n’est ni du code ni un prompt, mais un tableau de tâches. Prenez une expérience — [SIESTA](https://docs.siesta-project.org/projects/siesta/), un code de structure électronique et de dynamique moléculaire ab initio ; [GROMACS](https://www.gromacs.org/), un code de dynamique moléculaire ; [CP2K](https://www.cp2k.org/), un code de chimie quantique et de simulation atomistique ; ou le [DDF Pipeline](https://github.com/mhardcastle/ddf-pipeline), la chaîne d’imagerie radio de LOFAR : l’agent la décompose en tâches, avec entrées, sorties, ressources, centre et déplacements de données.' },
    { type: 'paragraph', text: 'Les dépendances sont explicites : une tâche qui a besoin de la sortie d’une autre ne peut pas être ordonnancée avant que cette sortie existe, et une tâche qui déplace des données nomme le sens. La sortie est un plan, pas un prompt : chaque ligne s’y vérifie contre une ressource, un chemin ou un script.' },
    { type: 'paragraph', text: 'Un prompt se lit ; un tableau s’audite. La revue vérifie que le graphe se referme, que chaque transfert a un outil et un initiateur conformes à son sens, et qu’aucune tâche n’exige des droits absents du compte. Le tableau est l’unité de revue, le plan l’unité d’approbation.' },
    { type: 'heading', level: 2, text: 'Une signature pour le plan' },
    { type: 'paragraph', text: 'Le scientifique signe une fois, pour le plan ; le framework exécute. Cette bibliothèque utilise [remotemanager](https://gitlab.com/ljbeal/remotemanager) pour permettre à l’agent d’exécution de lancer des tâches sur une machine distante, via SSH. Une signature est demandée par l’utilisateur lorsque la tâche est exécutée sur un des supercalculateurs français, via un TTY — TeleTypeWriter, c’est-à-dire un terminal interactif.' },
    { type: 'paragraph', text: 'Le parallèle avec [le laboratoire d’IA](/fr/insights/ai-lab-virtual-running-coach) est exact : l’agent qualité ne peut pas modifier de fichier, parce qu’un relecteur qui peut corriger ce qu’il trouve cesse d’être un relecteur. Ici, le planificateur ne peut pas approuver son propre plan.' },
    { type: 'heading', level: 2, text: 'Le framework compile, puis exécute' },
    { type: 'paragraph', text: 'L’approbation couvre le plan ; l’exécution réclame un job. Le compilateur traduit chaque tâche dans la forme acceptée par son centre : centre, ordonnanceur, file ou partition, modules, déplacement des données. Jean Zay et Adastra prennent sbatch ; Irene, ccc_msub avec SLURM en dessous. Le même plan, deux scripts de soumission selon le centre.' },
    { type: 'paragraph', text: 'Trois garde-fous bornent l’exécution autonome : un refus par défaut, dont la liste d’autorisation recalcule chaque commande et la compare à l’identique ; une analyse du corps des scripts pour repérer les formes destructrices ; un niveau de risque par action — lecture seule (read_only), modification (mutating), soumission (job_submitting). Un plan qui ne fait qu’inspecter ne peut donc pas soumettre.' },
    { type: 'paragraph', text: 'Autour de la porte, des sous-agents se partagent des rôles distincts : exécution, contrôle, sécurité, qualité. L’humain approuve ; il n’opère pas. C’est la séparation des pouvoirs du laboratoire d’IA, transposée à un ordonnanceur plutôt qu’à un dépôt.' },
    { type: 'heading', level: 2, text: 'Pourquoi les supercalculateurs français sont la limite' },
    { type: 'paragraph', text: 'Sur une machine française, je garde un humain dans la boucle deux fois : avant l’exécution pour le plan, pendant pour le contrôle qualité et la surveillance. La première est la signature ; la seconde vérifie que le job fait ce que le plan annonçait — seule façon d’honorer la traçabilité dans la file.' },
    { type: 'paragraph', text: 'Sur EOSC et les grappes locales, le régime diffère, et l’autonomie peut être plus complète : le plan tourne sans personne éveillée, parce que les règles qui rendent une personne nommée responsable de chaque soumission ne sont pas les mêmes. Question de gouvernance, pas de capacité.' },
    { type: 'paragraph', text: 'Pour les machines françaises, je n’emploie pas le mot autonome. Je parle d’autonomie supervisée : la porte contrôle ce qui est soumis, pas ce que le job fait une fois lancé. Un job soumis tourne avec tous les droits de l’utilisateur, et aucune invite d’approbation ne le suit dans la file.' },
    { type: 'heading', level: 2, text: 'Ce que déplace réellement une exécution inter-sites' },
    { type: 'paragraph', text: 'Un workflow sur une seule machine est un problème d’ordonnancement ; le mien traverse des centres, et la difficulté devient la liaison : les données passent par CCFR, et le transfert n’est pas symétrique.' },
    { type: 'paragraph', text: 'L’outil et l’initiateur appartiennent au sens du transfert. Quand le CINES est la source, le CINES tire avec rsync ; quand l’IDRIS envoie vers le CINES, l’IDRIS pousse avec ccfr_cp. Le script soumis est celui de la destination ; dans l’autre sens, le transfert ne fonctionne pas.' },
    { type: 'paragraph', text: 'Un transfert vérifié consigne une arrivée. Le workflow en sept étapes — envoi, lancement, suivi, transfert, lancement, suivi, rapatriement — donne un plan et une approbation par étape.' },
    { type: 'heading', level: 2, text: 'Étude de cas : exécution intercentre avec l’application SIESTA' },
    { type: 'paragraph', text: 'Un workflow réparti entre plusieurs centres (cross-facility workflow), selon [la littérature](https://ieeexplore.ieee.org/document/9671421/), est un ensemble de tâches issues d’une expérimentation, exécutées sur une infrastructure hétérogène et distribuée.' },
    { type: 'paragraph', text: 'J’ai mené une expérimentation avec SIESTA, où le processus d’exécution a été opéré sur les trois supercalculateurs. Une exécution de référence a été effectuée sur un seul centre de calcul pour certifier la qualité du produit final.' },
    { type: 'paragraph', text: 'Cela permet de découper l’expérimentation en tâches plus petites, et donc d’être plus flexible vis-à-vis des temps d’allocation machine. Il faut garder en tête que cela s’applique bien dans un contexte où il n’y a pas un grand volume de données à déplacer.' },
    { type: 'heading', level: 2, text: 'Le dernier kilomètre est une signature' },
    { type: 'paragraph', text: 'Le dernier kilomètre de la science autonome est une signature, et un laboratoire autonome a encore besoin d’un conducteur nommé. L’agent doit rendre le plan assez lisible pour être signé : dépendances refermées, ressources justifiées, transferts nommés avec leur sens. L’humain signe, puis surveille. Entre ces deux actes, tout peut être automatisé. Les actes, non.' },
  ],
  'astra-ddf-pipeline': [
    { type: 'heading', level: 2, text: 'Une application, un cas d’usage' },
    {
      type: 'paragraph',
      text: '[ECLAT](https://eclat-lab.fr/en/), l’Extreme Computing Lab for Astronomical Telescopes, est un laboratoire commun et un centre d’excellence du calcul haute performance et de l’intelligence artificielle appliqués à l’instrumentation astronomique. Il réunit seize laboratoires et équipes, parmi lesquels le CNRS, Inria, Eviden, l’OCA et l’Observatoire de Paris.',
    },
    {
      type: 'paragraph',
      text: '[ASTRA](https://numpex-astra-e5d484.padcpages.obspm.fr/), le projet ANR–NumPEx « Alliance for Scalable Techniques in Radio Astronomy », se situe un niveau au-dessus du logiciel. Dirigé par Marc-Antoine Miville-Deschênes au LPENS, il prépare les fondations technologiques du centre régional SKA français. Le DDF Pipeline est une application scientifique à l’intérieur d’un cas d’usage d’ASTRA — celui des relevés radio du continuum à grand champ, « Widefield Radio Continuum Surveys ».',
    },
    { type: 'heading', level: 2, text: 'Le workflow, lu comme de la logistique de données' },
    {
      type: 'paragraph',
      text: 'Les cinq étapes qui transforment un pointé LOFAR en catalogue exploitable forment, lues par un informaticien, une chaîne de volumes de données qui circulent entre les sites :',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**La calibration indépendante de la direction et le flagging** s’exécutent sur les sites de l’archive à long terme de LOFAR — Amsterdam, Jülich et Poznań — où vivent les données brutes. La compression Dysco réduit un pointé de 8 heures à environ 50 Go.',
        '**La calibration et l’imagerie dépendantes de la direction (DDE)** exécutent le [DDF Pipeline](https://github.com/mhardcastle/ddf-pipeline) — [killMS](https://github.com/saopicc/killMS) pour la calibration, [DDFacet](https://github.com/saopicc/DDFacet) pour l’imagerie — principalement à l’University of Hertfordshire, avec des volumes plus faibles à Bologne, Leyde et Hambourg.',
        '**Les produits archivés** totalisent environ 120 Go par jeu de données de 8 heures, conservés sur le stockage SURF aux Pays-Bas.',
        '**La polarisation et la synthèse RM** font tourner [pyrmsynth](https://github.com/mrbell/pyrmsynth) sur environ 35 Go de FITS Stokes Q et U par champ de 16 deg². Le signal de polarisation est transformé de Fourier le long de l’axe des fréquences pour retrouver, pour chaque ligne de visée, la mesure de rotation de Faraday — le champ magnétique entre la source et le télescope.',
        '**Les catalogues de sources** recensent 4 millions de sources.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Le cas grand champ est celui où les volumes cessent d’être une séquence pour devenir un débit. Le projet ASTRA annonce 250 Po de données brutes accumulées sur 25 000 heures d’observation à travers 3 168 centres de pointé, chacun observé 8 à 12 heures, nourrissant 250 publications sur cinq ans — et, pour l’ère SKA qu’il prépare, un débit attendu d’environ 2 To par heure d’observation. Le DDF Pipeline traite LoTSS en routine depuis 2016.',
    },
    { type: 'heading', level: 2, text: 'Ce qu’une exécution consomme et produit' },
    {
      type: 'paragraph',
      text: 'Le profilage de [arXiv 2509.03075](https://arxiv.org/abs/2509.03075) lit le pipeline comme un budget de ressources. Une exécution représentative part de 24 archives tar de Measurement Sets : 38,72 Go compressés, 134,4 Go une fois décompressés. Elle produit 594 Go au total, dont les 15 images représentent environ 17,92 Go — 11 en pleine résolution à 1,575 Go chacune et 4 en basse résolution à 0,148 Go chacune.',
    },
    {
      type: 'paragraph',
      text: 'La boucle compte deux étages : 120 appels à killMS et 19 appels à DDFacet, pour une sortie par défaut de 20 000×20 000 pixels à 1,5 seconde d’arc. Sur la machine de profilage — un HPE ProLiant DL385 Gen10 Plus doté de deux processeurs AMD EPYC 7543 à 32 cœurs, de 512 Go de RAM et de 50 % de mémoire partagée — un seul nœud met 68,87 heures. Ce temps se répartit à 53,40 % pour killMS, 33,87 % pour DDFacet, et les 12,09 % restants dans des étapes que le profileur n’a pas étiquetées — probablement des sous-étapes de DDFacet ou de killMS plutôt qu’un temps mort.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'L’exécution parallèle mesurée',
    },
    {
      type: 'paragraph',
      text: 'La version parallèle a tourné sur la partition cpu de Jean Zay — 24 nœuds, 960 CPU — sur un jeu de données LOFAR de 8 heures d’intégration, comme le rapporte [l’article SC26](https://doi.ieeecomputersociety.org/10.1109/SCW72768.2026.00093). Elle s’est achevée en 8,7 heures, soit environ 7,9× plus vite que les 68,8 heures sur un seul nœud, à 31 % d’utilisation CPU moyenne et 24,3 % d’utilisation mémoire.',
    },
    {
      type: 'paragraph',
      text: 'Huit heures d’observation traitées en 8,7 heures, c’est un ratio proche de 1:1 entre le temps d’observation du radiotélescope et son traitement. Ce ratio compte pour le SKA : à mesure que les volumes grossissent, le traitement doit suivre le rythme de l’observation, et le stockage devient lui-même un budget.',
    },
    { type: 'paragraph', text: 'Le passage à l’échelle, d’un nœud à vingt-quatre :' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**1 nœud** — 68,8 heures.',
        '**24 nœuds** — 8,7 heures, à 31 % de CPU et 24,3 % de mémoire en moyenne.',
        '**Accélération** — ≈ 7,9×.',
      ],
    },
    {
      type: 'figure',
      image: '/images/mathis/astra-ddf-pipeline/cpu-usage-24-nodes.webp',
      alt: 'Utilisation CPU de l’exécution MPI du DDF Pipeline sur 24 nœuds (960 CPU), partition cpu de Jean Zay.',
      caption: 'Utilisation CPU sur l’exécution de 8,7 heures et 24 nœuds, partition cpu de Jean Zay — 31 % en moyenne.',
    },
    {
      type: 'figure',
      image: '/images/mathis/astra-ddf-pipeline/power-usage-24-nodes.webp',
      alt: 'Consommation électrique de l’exécution MPI du DDF Pipeline sur 24 nœuds (960 CPU), partition cpu de Jean Zay.',
      caption: 'Consommation électrique sur l’exécution de 8,7 heures et 24 nœuds, partition cpu de Jean Zay.',
    },
    {
      type: 'figure',
      image: '/images/mathis/astra-ddf-pipeline/cpu-mem-usage-24-nodes.webp',
      alt: 'Utilisation CPU et mémoire de l’exécution MPI du DDF Pipeline sur 24 nœuds (960 CPU), partition cpu de Jean Zay.',
      caption: 'Utilisation CPU et mémoire sur l’exécution de 8,7 heures et 24 nœuds, partition cpu de Jean Zay.',
    },
    { type: 'heading', level: 2, text: 'Vers la production' },
    {
      type: 'paragraph',
      text: 'Pour rendre le DDF Pipeline prêt pour la production du traitement des données du SKA, des efforts ont été menés sur la documentation, des corrections de robustesse multi-nœuds, des tests unitaires et des tests d’intégration sur les supercalculateurs français. La documentation est publiée sur [le site de documentation du DDF Pipeline](https://ddf.mathiscertenais.com/fr), à partir de la [page d’accueil de la documentation](https://ddf.mathiscertenais.com/ddf-pipeline) ; un [rapport d’exécution LoTSS L234026](https://ddf.mathiscertenais.com/fr/reports/lotss-big) distinct publie les mesures assainies des exécutions sur Adastra à 6 nœuds.',
    },
    { type: 'heading', level: 3, text: 'Où trouver la documentation' },
    {
      type: 'paragraph',
      text: 'Les pages de documentation sont en anglais. Voici les points d’entrée :',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        '[Page d’accueil de la documentation](https://ddf.mathiscertenais.com/ddf-pipeline) — le pilote, DDFacet, killMS, les notes machines et le glossaire.',
        '[Rapport d’exécution LoTSS L234026](https://ddf.mathiscertenais.com/fr/reports/lotss-big) — mesures assainies d’exécutions distinctes de LoTSS L234026 sur Adastra à 6 nœuds, comparant un et deux rangs MPI par nœud ; le résultat sur 24 nœuds à Jean Zay cité plus haut vient de l’article SC26.',
        '[llms.txt](https://ddf.mathiscertenais.com/llms.txt) — l’index lisible par machine des pages publiées, pour les humains et les agents d’IA ; [llms-full.txt](https://ddf.mathiscertenais.com/llms-full.txt) les concatène.',
        '[skill.md](https://ddf.mathiscertenais.com/skill.md) — la compétence d’agent qui décrit comment utiliser la documentation.',
        '[Serveur MCP](https://ddf.mathiscertenais.com/mcp) — la documentation exposée par le Model Context Protocol (Streamable HTTP).',
        'Chaque page est aussi disponible en Markdown en ajoutant .md à son URL — par exemple [ddf-pipeline/index.md](https://ddf.mathiscertenais.com/ddf-pipeline/index.md).',
      ],
    },
  ],
})

/**
 * L'article de cybersécurité est long et se traduit par morceaux : les blocs
 * traduits ouvrent le texte, le reste vient encore de l'anglais. La
 * bibliographie, elle, reste en anglais pour de bon — traduire des titres de
 * citations les rendrait introuvables.
 */
const cybersecurityTranslated: ArticleBlock[] = [
  {
    type: 'paragraph',
    text: 'Les radiotélescopes de nouvelle génération, comme le **Square Kilometre Array** (SKA) [1], produiront des **volumes de données exascale** qu’aucune grappe locale ne peut absorber. Les traiter exige les architectures parallèles des systèmes nationaux de calcul haute performance (HPC) — et en France, cela signifie les machines coordonnées par **GENCI** [2] : Adastra au **CINES** [3], Jean Zay à l’**IDRIS** [4] et Joliot-Curie au **TGCC** [5], où le premier supercalculateur exascale français, Alice Recoque, est en cours d’installation.',
  },
  {
    type: 'figure',
    image: '/images/mathis/exascale-astronomy/ska.webp',
    alt: 'Le radiotélescope Square Kilometre Array. Crédit : SKAO.',
    caption: 'Le radiotélescope Square Kilometre Array. Crédit : SKAO.',
  },
  {
    type: 'paragraph',
    text: 'Pour la communauté de la radioastronomie, l’accès à ces machines est bloqué — non par un manque de matériel, mais par un conflit systémique entre la collaboration scientifique et la sécurité nationale. C’est la tension que le travail présenté aux **ateliers SC26** entreprend de résoudre : comment permettre à une communauté scientifique de partager une application commune sur les systèmes français de calcul intensif sans enfreindre les règles de responsabilité sur lesquelles ces systèmes reposent. L’article complet est publié à l’adresse [DOI 10.1109/SCW72768.2026.00093](https://doi.ieeecomputersociety.org/10.1109/SCW72768.2026.00093).',
  },
  {
    type: 'paragraph',
    text: 'Le problème n’est pas nouveau. Le **Low-Frequency Array (LOFAR)** [6] est un réseau européen de radiotélescopes et un précurseur du SKA ; la plateforme **LOFAR as a service** [7] a démontré la viabilité d’une approche par portail pour l’accès à la demande aux ressources de calcul. Elle permet à la communauté radioastronomique de traiter des données LOFAR par des workflows dédiés, déployés sur des infrastructures de données et de calcul distribuées co-localisées avec les sites de l’archive à long terme de LOFAR, dont **SURFsara**, l’e-infrastructure nationale néerlandaise [8]. Mais ce modèle a été conçu pour des environnements de grille et ne tenait pas compte des exigences de responsabilité imposées par la réglementation de cybersécurité liée au statut ZRR.',
  },
  {
    type: 'paragraph',
    text: 'Des travaux empiriques récents [9] identifient les obstacles à l’usage du calcul intensif en radioastronomie — accessibilité limitée, systèmes hétérogènes, lacunes dans l’expertise du calcul avancé et complexité logicielle croissante. Bien que cette étude porte sur le calcul commercial dans un contexte australien, ces obstacles valent aussi pour les infrastructures nationales financées publiquement ; et dans l’écosystème français, les règles de cybersécurité supplémentaires imposées par la ZRR creusent encore l’écart entre la pratique de la radioastronomie et les modèles d’exploitation du calcul intensif.',
  },
  { type: 'heading', level: 2, text: 'La friction : la science face à la ZRR' },
  {
    type: 'paragraph',
    text: 'En France, parce que les supercalculateurs sont classés **actifs stratégiques nationaux**, les centres de calcul qui les hébergent opèrent dans le cadre français de protection du potentiel scientifique et technique de la Nation (**PPST**) [10]. Établi par la réglementation française et détaillé dans des recommandations publiées par l’**ANSSI** [11], ce cadre vise à prévenir la perte, le sabotage ou l’appropriation de connaissances et de technologies sensibles par des puissances étrangères ou des acteurs malveillants. Les **règles d’accès de GENCI** [12] précisent comment ces exigences se traduisent dans les conditions générales d’accès aux ressources nationales de calcul intensif.',
  },
  {
    type: 'paragraph',
    text: 'Pour appliquer le PPST, un centre de calcul — ou une partie de son infrastructure — est classé **zone à régime restrictif (ZRR)** par arrêté ministériel [13]. La ZRR place des barrières d’accès physiques et logiques autour des ressources sensibles et impose un ensemble de restrictions opérationnelles à leur usage :',
  },
  {
    type: 'list',
    ordered: true,
    items: [
      '**Accès nominatif** — l’accès est accordé individuellement à une personne nommée, ce qui signifie que chaque utilisateur du calcul intensif doit déployer, configurer et maintenir sa propre pile applicative.',
      '**Responsabilité personnelle** — l’accès est lié à une personne précise, si bien qu’un usage délégué ou partagé d’un même compte est incompatible avec le régime.',
      '**Traçabilité** — les accès physiques et logiques, ainsi que toute circulation à l’intérieur de la ZRR, doivent être réglementés et tracés.',
      '**Transferts de données contrôlés** — la divulgation ou le transfert d’informations à des tiers non autorisés doit être évalué et traçable.',
    ],
  },
  {
    type: 'paragraph',
    text: 'À ces contraintes réglementaires s’ajoutent les contraintes ordinaires des supercalculateurs partagés : l’ordonnancement SLURM [14], des limites de temps d’exécution de **24 heures sur Adastra, 100 heures sur Jean Zay et 72 heures sur Joliot-Curie**, et un accès à Internet restreint aux nœuds de connexion. Ensemble, elles rendent les applications portées par la communauté — un workflow unique, maintenu par quelques experts et utilisé par des dizaines de chercheurs — très difficiles à exploiter sur les machines françaises.',
  },
  {
    type: 'paragraph',
    text: '**Le résultat est un cauchemar de passage à l’échelle.** Là où un modèle communautaire repose sur quelques experts pour maintenir un workflow destiné à des dizaines de chercheurs, la règle du nominatif oblige **chaque chercheur** à déployer, configurer et maintenir lui-même toute la pile sur chaque supercalculateur qu’il utilise. Chaque centre exigeant sa propre inscription nominative, la charge se multiplie à chaque machine.',
  },
  {
    type: 'figure',
    image: '/images/mathis/exascale-astronomy/jean-zay.webp',
    alt: 'Le supercalculateur Jean Zay. Crédit : CNRS, Cyril Frésillon.',
    caption: 'Le supercalculateur Jean Zay. Crédit : CNRS, Cyril Frésillon.',
  },
  { type: 'heading', level: 2, text: 'Pourquoi les solutions existantes ne conviennent pas' },
  {
    type: 'paragraph',
    text: 'Plusieurs familles d’outils répondent déjà à une partie de ce problème, mais aucune ne satisfait l’exigence de responsabilité personnelle de la ZRR tout en servant une communauté entière :',
  },
  {
    type: 'list',
    ordered: false,
    items: [
      '**Les systèmes de gestion de workflows** comme Pegasus [15], Nextflow [16] ou Snakemake [17] orchestrent des graphes acycliques dirigés sur le nuage et le calcul intensif, et savent soumettre via un ordonnanceur local. Mais ils restent, par nature, des **moteurs par utilisateur** : chacun installe, configure et maintient sa propre instance sous un compte nominatif, et le déploiement n’est jamais exposé comme un service partagé et exploité.',
      '**Les portails web et les passerelles scientifiques** [18], [19] masquent la complexité du calcul intensif derrière une interface et satisfont l’accès nominatif en associant chaque utilisateur du portail à son propre compte — mais ils ne suppriment pas la charge opérationnelle : chaque utilisateur déploie et maintient toujours la pile applicative scientifique.',
      '**Les intergiciels de l’ère des grilles** comme GlideinWMS [20], PanDA [21] ou DIRAC [22] combinent une exécution pilotée par des pilotes avec des identités d’organisation virtuelle — des certificats mandataires à durée limitée émis par VOMS [23]. L’incompatibilité avec la ZRR tient à l’**identité exécutante** — une accréditation collective — et non au mode de distribution par tirage lui-même.',
      '**Les couches d’accès programmatique** comme Globus Compute (à l’origine funcX) [24] et FirecREST [25] sont les plus proches de notre approche : elles exposent des API pour soumettre et surveiller des tâches sur des supercalculateurs distants. Dans leurs déploiements standard, cependant, elles authentifient les utilisateurs individuellement et associent chaque tâche à l’identité de calcul de l’utilisateur demandeur — et n’offrent aucun catalogue centralisé d’applications scientifiques validées, exposé comme un service communautaire.',
    ],
  },
  {
    type: 'paragraph',
    text: 'La ZRR exige **la responsabilité personnelle et la traçabilité de chaque action** effectuée sur le système. La règle selon laquelle l’utilisateur et l’exécutant doivent être la même identité est une façon de satisfaire cette exigence — et elle interdit aujourd’hui à un compte de calcul intensif d’exécuter des tâches pour le compte d’un tiers.',
  },
  { type: 'heading', level: 2, text: 'La « question Globus » : pourquoi ne pas utiliser les standards existants ?' },
  {
    type: 'paragraph',
    text: 'Pour de nombreux chercheurs, surtout aux États-Unis, Globus est la référence pour le transfert de données et la gestion des identités en calcul intensif, et il semble être la réponse évidente. Alors pourquoi Globus n’est-il pas utilisé dans les centres français soumis au PPST et au régime ZRR ?',
  },
  {
    type: 'paragraph',
    text: 'La réponse tient à l’externalisation des métadonnées opérationnelles.',
  },
  {
    type: 'list',
    ordered: true,
    items: [
      '**L’infrastructure** : les services Globus sont hébergés sur Amazon Web Services et exploités par Globus, tandis que les points de stockage et de calcul restent exploités par les organisations abonnées.',
      '**Ce qui est stocké** [26] : les fichiers de recherche ne sont pas partagés avec Globus, mais ses services conservent des informations liées aux tâches, des accréditations temporaires, des noms de fichiers et des chemins de répertoires.',
      '**Le mandat français** : tout accès logique à des informations protégées par le régime PPST est strictement soumis à autorisation du ministère de tutelle. Externaliser ces métadonnées opérationnelles peut soulever des questions de conformité PPST et ZRR — y compris une exposition potentielle à des procédures judiciaires américaines au titre du **18 U.S.C. § 2713** [27]. Au moment de la rédaction, nous n’avons trouvé aucun point de terminaison Globus Compute exploité par un centre national français de calcul intensif qui soit documenté publiquement.',
    ],
  },
  {
    type: 'paragraph',
    text: 'En bref : là où Globus offre la commodité d’une orchestration dans le nuage, la ZRR exige un contrôle souverain sur les données opérationnelles. C’est précisément pourquoi notre approche ne repose pas sur Globus : elle s’appuie sur un cadre existant pour les applications scientifiques comme service, composé de **microservices applicatifs** (AM) pour le déploiement des applications et de **tampons éphémères** (EB) pour la logistique de données transitoires — offrant des fonctionnalités comparables à Globus tout en restant conforme au droit français de sécurité nationale.',
  },
  { type: 'heading', level: 2, text: 'La solution : les applications scientifiques comme service' },
  {
    type: 'paragraph',
    text: 'Pour combler cet écart, nous proposons de **découpler l’identité de l’utilisateur de l’identité de l’exécutant**, dans un cadre qui expose les applications scientifiques comme un service [28]. Plutôt que de forcer chaque astronome à devenir administrateur de système de calcul intensif, nous mutualisons l’usage des supercalculateurs autour d’un petit ensemble de rôles précis :',
  },
  {
    type: 'list',
    ordered: false,
    items: [
      '**Les utilisateurs** sont identifiés par une fédération d’authentification reconnue (par exemple **EduGAIN**), peuvent être temporaires et n’ont pas besoin de connaître les systèmes de calcul intensif.',
      '**Les mainteneurs** sont des experts du calcul intensif issus de la communauté scientifique : ils déploient les applications scientifiques et leur environnement d’exécution sur un supercalculateur cible et assument la responsabilité opérationnelle des tâches qui y sont exécutées. Leur responsabilité est découplée du développement : ils n’ont pas besoin d’appartenir au projet qui écrit le logiciel, mais ils valident chaque version qu’ils déploient.',
      '**Un compte de service nommé** est un compte de calcul intensif détenu par un mainteneur, par lequel les utilisateurs soumettent des tâches sans détenir d’accréditation individuelle. Le limiter à une seule application scientifique prédéfinie simplifie l’audit pour le service de cybersécurité du centre.',
      '**Une liste blanche d’utilisateurs** est définie pour chaque compte de service nommé. Tenue par le mainteneur, elle recense les utilisateurs autorisés à utiliser les ressources du compte, ce qui satisfait l’exigence de la ZRR en matière de transferts de données contrôlés.',
      '**Une tâche** est la soumission de données à traiter avec un logiciel fixe et préinstallé. Une fois soumise, elle est tirée et exécutée automatiquement par l’environnement d’exécution du mainteneur, ce qui attribue la responsabilité de l’exécution au mainteneur et satisfait ainsi l’exigence de responsabilité personnelle de la ZRR.',
    ],
  },
  {
    type: 'paragraph',
    text: 'La dérogation nécessaire est étroite : autoriser le mainteneur à exécuter des tâches qui traitent des données soumises par un tiers, ce tiers étant identifié par une fédération d’authentification. Cette proposition est actuellement en discussion avec les acteurs français de la sécurité du calcul intensif.',
  },
  { type: 'heading', level: 3, text: 'L’architecture : comment cela fonctionne' },
  {
    type: 'paragraph',
    text: 'Le cadre constitue un **point d’entrée unique** pour lancer des tâches d’applications scientifiques sur les supercalculateurs, sans accès direct aux centres sous-jacents. Il enveloppe des workflows complexes dans un service fluide :',
  },
  {
    type: 'list',
    ordered: false,
    items: [
      '**Microservices applicatifs (AM)** [29] — le catalogue des applications scientifiques disponibles, exposées comme des microservices. AM orchestre l’exécution via des entités de tâche et d’environnement d’exécution ; la soumission et l’exécution étant découplées, les utilisateurs n’ont pas besoin d’une connexion permanente, ce qui permet une expérience **de type « lancer et oublier »** pour des tâches qui peuvent durer plusieurs jours.',
      '**Tampons éphémères (EB)** [30] — une couche de logistique de données transitoire offrant un stockage temporaire et un point d’échange entre les utilisateurs et les systèmes de calcul intensif. Ils ne sont pas obligatoires, mais facilitent les transferts et sont accessibles avec une simple identité d’utilisateur.',
      '**L’exécutant** — un script Python (runner.py), lancé par un mainteneur, qui interroge périodiquement AM pour les tâches en attente et les exécute sur le système cible par SSH [31], [32]. Cette conception **par tirage** — plutôt qu’un service web poussant les tâches dans la zone sécurisée — satisfait les exigences de responsabilité et de traçabilité, et fait respecter la liste blanche avant toute exécution.',
    ],
  },
  {
    type: 'figure',
    image: '/images/mathis/exascale-astronomy/architecture.webp',
    alt: 'L’architecture des applications scientifiques comme service : utilisateurs et développeurs, l’API avec ses microservices applicatifs et ses tampons éphémères, les mainteneurs, et les centres de calcul, chacun sous son propre domaine de gouvernance.',
    caption:
      'Architecture des applications scientifiques comme service. Chaque acteur opère sous un domaine de gouvernance distinct — les utilisateurs et développeurs sous la politique de leur laboratoire, l’API sous celle de l’IRISA, et les centres de calcul sous leur politique interne et la réglementation ZRR — tandis que les mainteneurs se situent à l’intersection de l’API et de chaque centre.',
  },
  { type: 'heading', level: 3, text: 'Le cycle de vie d’une tâche' },
  {
    type: 'paragraph',
    text: 'Du point de vue de l’utilisateur, une tâche globale est un objet unique à suivre de la soumission à l’achèvement :',
  },
  {
    type: 'list',
    ordered: true,
    items: [
      '**Authentification** — l’utilisateur s’authentifie auprès de l’API AM et reçoit en retour un client authentifié.',
      '**Choix de l’application** — l’utilisateur liste les applications disponibles, éventuellement filtrées par nom, puis demande le contrat de l’application choisie, qui décrit les entrées et sorties attendues.',
      '**Soumission d’une tâche globale** — à partir de ce contrat, l’utilisateur prépare la tâche localement, décrit ses entrées en JSON et la soumet. L’API l’enregistre pour exécution.',
      '**Boucle de suivi** — l’utilisateur interroge l’état de la tâche globale après la soumission, sans attendre le début de l’exécution.',
      '**Tâche de l’exécutant** — pendant ce temps, l’exécutant du mainteneur prend la tâche en attente, la marque comme en cours, prépare le répertoire de travail, met en place les entrées et soumet une tâche à SLURM.',
      '**Tâche SLURM** — la tâche globale et la tâche SLURM sont distinctes : la première est gérée par l’API AM, la seconde par l’ordonnanceur qui exécute le calcul. L’exécutant surveille la tâche SLURM jusqu’à sa fin, puis collecte les résultats.',
      '**Récupération des sorties** — l’exécutant réécrit les résultats collectés dans l’API et marque la tâche globale comme achevée ; l’utilisateur télécharge alors les sorties par l’API, sans jamais se connecter au système de calcul.',
    ],
  },
  {
    type: 'paragraph',
    text: 'Les quatre durées de vie sont **imbriquées** : la tâche SLURM s’exécute dans la tâche de l’exécutant, elle-même dans la tâche globale, que l’utilisateur suit.',
  },
  { type: 'heading', level: 2, text: 'Preuve de concept : le DDF Pipeline sur Jean Zay' },
  {
    type: 'paragraph',
    text: 'Nous avons instancié cette architecture avec le **DDF Pipeline** [33], [34], une application de radioastronomie portée par la communauté, dont l’empreinte mémoire, les exécutions de plusieurs jours et la dépendance à des jeux de données LOFAR externes en font un cas de test exigeant pour les supercalculateurs français soumis au régime ZRR. La documentation du DDF Pipeline est publiée sur [le site de documentation du DDF Pipeline](https://ddf.mathiscertenais.com/fr).',
  },
  {
    type: 'paragraph',
    text: 'Le DDF Pipeline est une application composite intégrant **DDFacet** [35], un logiciel d’imagerie par facettes dépendant de la direction, et **killMS** [36], un logiciel de calibration pour l’interférométrie radio. Elle traite des Measurement Sets (MS), un format normalisé pour les visibilités d’interféromètre, et produit des images du ciel au format FITS. À l’origine application à mémoire partagée sur processeurs, elle requiert environ **400 Go de RAM** pour traiter des jeux de données LOFAR : une exécution représentative sur 24 fichiers MS d’entrée — 38,72 Go compressés — a produit **594 Go de sortie** après **68,8 heures** sur un seul nœud [37].',
  },
  {
    type: 'paragraph',
    text: 'La mémoire par nœud détermine ce qui peut tourner où : **Adastra** [38] offre 768 Go par nœud et convient bien au pipeline, **Jean Zay** [39] dispose de 192 Go par nœud et impose de limiter la taille de l’image du ciel générée (les partitions GPU dotées d’au moins 512 Go peuvent aussi être utilisées), et **Joliot-Curie** [40] offre 228 Go par nœud — avec seulement 7 nœuds à grande mémoire suffisants. Une configuration qui tient sur une machine peut être impossible sur une autre.',
  },
  {
    type: 'paragraph',
    text: 'Pour nous préparer aux volumes de données du SKA, nous avons co-développé une **version parallèle** du DDF Pipeline avec des partenaires du **laboratoire commun ECLAT** [41], en intégrant la parallélisation multi-cœur et multi-nœud de DDFacet [42] à une implémentation parallèle de killMS. C’est la version utilisée pour les résultats ci-dessous.',
  },
  {
    type: 'figure',
    image: '/images/mathis/exascale-astronomy/ddf-workflow.webp',
    alt: 'Le workflow du DDF Pipeline : télécharger les données, exécuter le pipeline, déposer les résultats',
    caption: 'Le workflow du DDF Pipeline — trois étapes, chacune exposée comme un microservice distinct.',
  },
  {
    type: 'paragraph',
    text: 'Une expérience complète s’exprime en trois étapes, chacune étant un microservice spécifique :',
  },
  {
    type: 'list',
    ordered: true,
    items: [
      '**Télécharger les données** — les entrées sont des fichiers MS donnés par chemin local ou URL, un supercalculateur cible et son identifiant. Le microservice vérifie la compatibilité avec le supercalculateur en s’assurant que le domaine de l’URL figure dans la liste blanche attribuée au compte de service nommé ; les chemins locaux sont mis en place par les tampons éphémères. La sortie est un identifiant de tâche globale.',
      '**Exécuter le DDF Pipeline** — les entrées sont un fichier de configuration ou des options précises (par exemple la taille de l’image) et l’identifiant de tâche globale. Le microservice valide la configuration et l’accès aux données d’entrée, prépare le répertoire d’exécution et soumet une tâche à SLURM, en renvoyant l’identifiant de tâche globale pour que l’utilisateur puisse suivre son état.',
      '**Déposer les résultats** — les entrées sont la destination (chemin local ou URL) et l’identifiant de tâche globale. Le microservice dépose les données par les tampons éphémères pour un chemin local, ou par l’API pour un dépôt distant.',
    ],
  },
  { type: 'heading', level: 3, text: 'Les résultats' },
  {
    type: 'paragraph',
    text: 'Le workflow a été mis à l’épreuve sur le supercalculateur Jean Zay pour valider l’architecture. Nous avons mesuré trois choses : où les données peuvent résider, comment le pipeline passe à l’échelle, et ce que coûte la couche de service.',
  },
  {
    type: 'list',
    ordered: false,
    items: [
      '**Accès aux données** — pour le jeu de données d’intégration de 8 heures LOFAR LoTSS L234026, **SURFsara** a offert le meilleur débit de téléchargement moyen (**137,9 Mo/s**, mais avec la variabilité la plus forte), devant **EOSC** [43] (51,85 Mo/s) et **CNRS Drive** (52,36 Mo/s). Le dépôt a favorisé EOSC (**28,73 Mo/s**, coefficient de variation 34,3 %) face à CNRS Drive (13,81 Mo/s, 84,7 %), ce qui fait de SURFsara et EOSC les points de terminaison viables pour cette expérience.',
      '**Passage à l’échelle** — le temps écoulé est passé de **68,8 heures sur 1 nœud à 8,7 heures sur 24 nœuds** (≈7,9× d’accélération), en passant par 14,4 heures sur 6 nœuds et 10,2 heures sur 12 nœuds. L’utilisation moyenne des processeurs a chuté de 63,5 % à 31 %, principalement parce que les étapes de déconvolution de DDFacet, non parallélisées, limitent l’efficacité du passage à l’échelle — leur parallélisation est en cours.',
      '**Surcoût du service** — la soumission d’une tâche par l’API n’a ajouté que **0,25 à 0,96 seconde** pour des configurations de 0 (référence), 1 et 5 tampons éphémères. C’est négligeable face à des exécutions qui vont de plusieurs heures à plusieurs jours.',
    ],
  },
  {
    type: 'figure',
    image: '/images/mathis/exascale-astronomy/sequence-diagram.webp',
    alt: 'Diagramme de séquence d’une tâche globale : l’utilisateur s’authentifie, choisit une application, soumet la tâche et la suit, tandis que l’exécutant du mainteneur la tire, la soumet à SLURM et récupère les résultats.',
    caption:
      'Diagramme de séquence de la soumission d’une tâche. Les quatre durées de vie sont imbriquées : la tâche SLURM (gris) s’exécute dans la tâche de l’exécutant (jaune), elle-même dans la tâche globale (bleu) suivie par l’utilisateur (violet).',
  },
  { type: 'heading', level: 2, text: 'La suite : au-delà de la preuve de concept' },
  {
    type: 'paragraph',
    text: 'La limitation centrale de ce travail n’est pas technique mais **réglementaire** : le découplage proposé exige une dérogation formelle à une interdiction explicite de la ZRR, et son acceptation par les autorités françaises de sécurité du calcul intensif reste la prochaine étape vers un déploiement complet.',
  },
  {
    type: 'paragraph',
    text: 'Exploiter le DDF Pipeline comme un service sur une infrastructure nationale a également fait apparaître trois conséquences pratiques :',
  },
  {
    type: 'list',
    ordered: false,
    items: [
      '**Qualité de service** — SLURM priorise les comptes dont l’usage récent est faible. Tous les utilisateurs accédant aux ressources par un compte unique, cela crée des délais d’allocation importants : la politique de partage équitable du compte de service nommé devra donc être adaptée.',
      '**Stockage** — une seule exécution génère des centaines de gigaoctets, alors que les quotas des supercalculateurs sont limités. Les résultats doivent être transférés vers une source externe et les répertoires de travail nettoyés après chaque exécution, ce qui limite aussi le nombre de tâches menées en parallèle et motive la répartition des tâches entre plusieurs systèmes de calcul.',
      '**Reproductibilité** — la reproductibilité étape par étape est irréaliste pour des pipelines qui produisent des centaines de gigaoctets de produits intermédiaires par exécution. Nous visons plutôt la **reproductibilité du workflow entier**, en conservant les références des entrées, les paramètres d’exécution et les spécifications de l’environnement.',
    ],
  },
  {
    type: 'paragraph',
    text: 'Des exécutions du DDF Pipeline entre centres, **entre Jean Zay et Adastra**, ont été validées, ce qui motive l’intégration future d’un déploiement inter-sites [44] dans le cadre EB/AM. Le modèle du compte de service nommé reste en discussion avec les acteurs français du calcul intensif, et les travaux à venir étendront le déploiement à d’autres supercalculateurs français — **Adastra et Joliot-Curie**.',
  },
  { type: 'heading', level: 2, text: 'Conclusion' },
  {
    type: 'paragraph',
    text: 'La sécurité devrait être un levier pour la science, pas une barrière. En passant d’un modèle d’« accès utilisateur » à un modèle d’« accès par service » — et en séparant l’identité de l’utilisateur de celle de l’exécutant — nous pouvons concilier les exigences de responsabilité de la ZRR avec la façon dont les communautés scientifiques travaillent réellement, et ouvrir les supercalculateurs français à la communauté de radioastronomie qui en a le plus besoin.',
  },
  { type: 'heading', level: 2, text: 'Références' },
]

/**
 * Le corps de l'article de cybersécurité se compose : les blocs traduits ouvrent
 * le texte, le reste vient encore de l'anglais, et cette part diminue à chaque
 * passage. La bibliographie ferme l'article en anglais, comme demandé.
 */
const cybersecurityBody = (() => {
  const source = englishArticles.find(
    (article) => article.id === 'exascale-astronomy-cybersecurity',
  )
  const translated = cybersecurityTranslated.length
  return [...cybersecurityTranslated, ...(source?.body.slice(translated) ?? [])]
})()

export const articleItems: ArticleItem[] = englishArticles.map((article) => ({
  ...article,
  ...(articleTranslations[article.id] ?? {}),
  ...(articleBodies[article.id] ? { body: articleBodies[article.id] } : {}),
  ...(article.id === 'exascale-astronomy-cybersecurity' ? { body: cybersecurityBody } : {}),
}))

export const profileTimeline = [
  {
    label: 'Recherche actuelle',
    title: 'Doctorant · IRISA et Université de Rennes',
    detail:
      'Systèmes de systèmes collaboratifs pour la logistique des données scientifiques, développés dans le cadre de NumPEx et du laboratoire commun ECLAT.',
  },
  {
    label: 'Ingénierie de recherche',
    title: 'Intelligence artificielle · IRISA',
    detail:
      'Travaux d’ingénierie sur des sujets d’intelligence artificielle, notamment les grands modèles de langue et la génération augmentée par recherche.',
  },
  {
    label: 'Formation d’ingénieur',
    title: 'ESIR · Rennes',
    detail:
      'Parcours d’école d’ingénieurs complété par un double diplôme d’un an à l’UQAC, au Canada.',
  },
  {
    label: 'Double diplôme international',
    title: 'UQAC · Canada',
    detail:
      'Cours couvrant l’intelligence artificielle, les objets connectés, l’informatique en nuage et la programmation pour architectures parallèles.',
  },
] as const

export const expertise = [
  'Calcul haute performance',
  'Logistique des données scientifiques',
  'Workflows inter-sites',
  'Systèmes distribués et fédérés',
  'Calcul pour la radioastronomie',
  'Recherche exascale',
  'Entrées-sorties rapides et parallélisme massif',
  'Applications de calcul intensif comme service',
] as const

export const aboutPage = {
  eyebrow: 'À propos',
  title: 'Construire des infrastructures par la collaboration.',
  intro:
    'Un informaticien breton qui travaille à la croisée du calcul haute performance, de la logistique des données et de la radioastronomie.',
  story: {
    heading: 'Des architectures parallèles à la logistique des données scientifiques.',
    label: 'Profil de recherche',
    paragraphs: [
      'Mathis étudie les méthodes et les outils des workflows inter-sites à l’IRISA et à l’Université de Rennes. Sa recherche doctorale s’inscrit dans le programme français exascale NumPEx et prend appui sur les collaborations d’ECLAT en radioastronomie comme contexte pratique exigeant.',
      'Son parcours couvre des études d’ingénieur à l’ESIR, un double diplôme d’un an à l’UQAC au Canada, et des travaux antérieurs d’ingénierie de recherche en intelligence artificielle, notamment sur les grands modèles de langue et la génération augmentée par recherche.',
      'Le fil conducteur : rendre une infrastructure informatique complexe utile à des personnes extérieures à la recherche en systèmes — relier scientifiques, logiciels, données et centres de calcul sans perdre la reproductibilité ni le sens scientifique.',
    ],
  },
  principles: {
    label: 'Principes de travail',
    items: [
      {
        number: '01',
        title: 'Multidisciplinaire par construction',
        text: 'Informaticiens, astrophysiciens, ingénieurs et équipes d’infrastructure résolvent de meilleurs problèmes ensemble.',
      },
      {
        number: '02',
        title: 'La complexité appartient à l’arrière d’une interface utile',
        text: 'Des services de haut niveau réduisent la friction opérationnelle tout en gardant les exigences scientifiques visibles.',
      },
      {
        number: '03',
        title: 'La recherche doit rester responsable',
        text: 'Les échanges de YoungPEx portent sur l’empreinte énergétique, l’interdisciplinarité et une recherche respectueuse de l’environnement.',
      },
    ],
  },
} as const

export const resumePage = {
  eyebrow: 'Profil de recherche',
  intro:
    'Informations professionnelles et académiques vérifiées, issues du site fourni par Mathis, de son profil LinkedIn et des pages publiques de recherche institutionnelles.',
  profile: {
    heading: 'Chercheur en informatique, spécialisé en calcul haute performance et workflows scientifiques.',
    label: 'Profil',
    text: 'Chercheur doctoral à l’IRISA et à l’Université de Rennes, travaillant sur la logistique des données et les systèmes de systèmes collaboratifs dans le contexte de NumPEx et d’ECLAT.',
  },
  cv: {
    label: 'CV',
    items: [
      { label: 'CV — ingénieur HPC et IA (PDF, en anglais)', href: '/files/cv/cv-industrial.pdf' },
      { label: 'CV — chercheur doctoral, académique (PDF, en anglais)', href: '/files/cv/cv-academic.pdf' },
    ],
  },
  reports: {
    label: 'Rapports de stage',
    items: [
      {
        date: '2021 · IRISA',
        title: 'Rapport de synthèse projet Covoitu’Rennes — Année universitaire 2020-2021',
        detail:
          'Rapport du premier stage de six mois à l’IRISA : génération de trajectoires de covoiturage, intégration des lignes de métro de Rennes et création d’équipages à partir de données rennaises.',
        href: '/files/reports/mathis_certenais_report_2021.pdf',
        linkLabel: 'Télécharger le rapport (PDF, 14 pages, en français, non accessible)',
      },
      {
        date: '2022 · IRISA (LogicA)',
        title: 'Summer internship report: Implementation of an Android collection application and GPS track analysis',
        detail:
          'Rapport de stage d’été dans l’équipe LogicA de l’IRISA : une application Android de collecte de données et l’analyse des traces GPS pour le projet BMDec de covoiturage (en anglais).',
        href: '/files/reports/mathis_certenais_report_2022.pdf',
        linkLabel: 'Télécharger le rapport (PDF, 30 pages, en anglais, non accessible)',
      },
      {
        date: '2024 · Astek',
        title: 'Concevoir un modèle de création d’équipage dans le cadre de covoiturage — Groupe ASTEK',
        detail:
          'Rapport de stage chez Astek : un modèle d’apprentissage automatique pour créer des équipages de covoiturage (réseaux de neurones sur graphes, auto-encodeurs, en français).',
        href: '/files/reports/stage-astek.pdf',
        linkLabel: 'Télécharger le rapport (PDF accessible, 8 pages, en français)',
      },
    ],
  },
  experienceLabel: 'Expérience et formation',
  certifications: [
    {
      date: 'Octobre 2025 · EOSC Association',
      title: 'Bulk Data Transfer Service · attestation de suivi',
    },
    {
      date: 'Octobre 2025 · EOSC Association',
      title: 'Starting Guide · attestation de suivi',
    },
  ],
  presentations: [
    {
      date: 'Février 2026 · webinaire ECLAT',
      text: 'Une étude de cas pratique avec le logiciel DDF.',
      title: 'Le calcul haute performance comme service pour la radioastronomie',
    },
    {
      date: 'Décembre 2025 · atelier technique ECLAT',
      text: 'Une approche de logistique des données avec le DDF Pipeline comme scénario de déploiement concret.',
      title: 'Le logiciel de calcul intensif comme service',
    },
  ],
  publication: {
    authors: 'Mathis Certenais, François Bodin et Laurent Morin.',
    date: '2025 · prépublication',
    href: 'https://arxiv.org/abs/2509.03075',
    label: 'Publication sélectionnée',
    linkLabel: 'arXiv:2509.03075',
    title: 'A description of the radio astronomy data processing tool DDF Pipeline',
  },
} as const

export const contactPage = {
  intro:
    'Mathis est basé à Rennes, en France, et travaille à la croisée de l’informatique, du calcul haute performance et de la radioastronomie.',
} as const

export const accessibilityPage = {
  eyebrow: 'Accessibilité',
  title: 'Déclaration d’accessibilité',
  intro:
    'Ce site vise le niveau AA des WCAG 2.2 et du RGAA 4.1. Il a fait l’objet d’un audit en octobre 2026, réaudité le 19 décembre 2026, combinant des outils automatiques et des vérifications manuelles. Cette page décrit ce qui a été vérifié, ce qui reste à tester, et comment signaler un problème.',
  approach: {
    label: 'Notre approche',
    heading: 'L’accessibilité fait partie du travail, elle n’est pas un ajout.',
    paragraphs: [
      'Le site repose sur du HTML sémantique, un focus visible, un lien d’évitement et des landmarks. Les couleurs ont été choisies pour respecter le contraste AA dans les thèmes clair et sombre.',
      'Les vidéos proposent des sous-titres synchronisés lorsque la source le permet, des versions audiodécrites lorsque l’image porte un contenu que la parole ne dit pas, et une alternative textuelle pour la démonstration muette. Les sous-titres ajoutés pour le site sont relus ou traduits à la main à partir de transcriptions automatiques ou de sous-titres sources. Les animations sont réduites si le visiteur le demande.',
    ],
  },
  verified: {
    label: 'Vérifié',
    heading: 'Ce qui a été contrôlé.',
    items: [
      'Contraste du texte sur son fond, en thèmes clair et sombre (WCAG 1.4.3, AA).',
      'Un seul h1 par page, aucune rupture de niveau de titre, et des landmarks étiquetés (WCAG 1.3.1, 2.4.1).',
      'Accès au clavier, focus visible, lien d’évitement, page actuelle marquée par aria-current, et gestion du focus dans les menus et les dialogues (WCAG 2.1.1, 2.4.3, 2.4.7).',
      'Champs de formulaire étiquetés, obligatoires indiqués, messages d’erreur en ligne et région de statut, avec des textes alternatifs descriptifs pour les images (WCAG 1.1.1, 3.3.1, 3.3.2, 3.3.3).',
      'Reflow sans défilement horizontal à 320 px, texte à 200 % et espacement du texte WCAG (WCAG 1.4.10, 1.4.12).',
      'Sous-titres et transcriptions pour l’entretien, le hackathon, le webinaire et les deux vidéos SC26, avec des sous-titres en anglais et en français pour l’entretien et les deux vidéos SC26 ; alternative textuelle pour la démo MCP muette ; et sous-titres natifs du lecteur PeerTube (WCAG 1.2.2).',
      'Versions audiodécrites de la conférence SC26 (anglais et français), du webinaire ECLAT (français) et de la démo MCP muette (anglais et français) ; l’audiodescription n’est pas nécessaire pour le pitch SC26, l’entretien ECLAT et le hackathon, dont la parole porte le contenu (WCAG 1.2.5 AA ; RGAA 4.5, 4.6).',
      'Avertissement avant l’ouverture d’un nouvel onglet (RGAA 13.2).',
      'CV en PDF tagués proposés au téléchargement, avec leur langue déclarée et validation PDF/UA-2 réussie (veraPDF 1.30 ; WCAG 1.3.1, 3.1.1 ; RGAA 13.3, 13.4).',
      'Le rapport de stage ASTEK est proposé en PDF accessible, ré-exporté depuis sa source en mode PDF/UA et conforme à la validation PDF/UA-1 (veraPDF 1.30 ; RGAA 13.3).',
    ],
  },
  limitations: {
    label: 'Limites connues',
    heading: 'Ce qui reste à tester ou à améliorer.',
    items: [
      'Le zoom navigateur à 200 % et une revue complète avec lecteur d’écran restent à valider manuellement.',
      'Les contenus tiers (LinkedIn, PeerTube) ont leur propre accessibilité, que ce site ne maîtrise pas.',
      'La transcription du webinaire est automatique ; les noms propres et termes techniques ont été relus, mais une validation humaine reste recommandée.',
      'Les sous-titres et transcriptions SC26 sont relus ou traduits à la main à partir de transcriptions automatiques ; les passages inaudibles sont signalés par [inaudible].',
      'La lecture par lecteur d’écran a été vérifiée via l’arbre d’accessibilité de Chromium et l’ordre de la structure taguée, pas avec un vrai lecteur d’écran : la structure du CV industriel répète sa ligne de titre et aucun des deux CV ne balise ses titres de section comme des titres.',
      'Les rapports de stage IRISA 2021 et 2022 (PDF, 14 et 30 pages, en français et en anglais) n’ont pas de version accessible : les fichiers non tagués sont proposés tels quels, le critère 13.3 n’est donc pas satisfait.',
    ],
  },
  audit: {
    label: 'Audit',
    heading: 'Méthode et périmètre.',
    paragraphs: [
      'Octobre 2026, réaudité le 19 décembre 2026 et mis à jour les 21 et 22 décembre 2026 (CV PDF tagués, rapports de stage) — audit automatique avec axe-core (WCAG 2.2 A/AA) sur les 40 routes canoniques, thèmes clair et sombre, desktop et mobile, et les états vidéo et transcription : aucune violation. HTML validé avec Nu : aucune erreur.',
      'Les vérifications manuelles ont porté sur le contraste (y compris les indicateurs de focus sur fonds sombres), la structure des titres, la navigation, les formulaires (champs obligatoires, erreurs en ligne, focus), les images, la langue, le reflow et l’espacement du texte à 320 px, le texte à 200 %, la taille des cibles, l’avertissement de nouvel onglet et les parcours au clavier. Il s’agit d’un audit partiel, pas d’une certification RGAA complète.',
      'Sur les 80 critères applicables du RGAA 4.1.2, 79 sont conformes : taux de conformité de 98,75 %. 1 n’est pas conforme ; 26 critères ne s’appliquent pas.',
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'Signaler un problème d’accessibilité.',
    text: 'Si vous rencontrez un obstacle, écrivez à',
  },
} as const

export const researchFeature = {
  heading: 'Recherche',
  leads: [
    'Les instruments scientifiques produisent plus de données qu’aucun site ne peut en recevoir, en traiter ou en conserver. Transformer ces flux en produits exploitables suppose des workflows qui traversent des instruments, des supercalculateurs, des plateformes de stockage et des réseaux de recherche — chacun sous une administration différente et une loi différente.',
    'C’est un problème de gouvernance avant d’être un problème de bande passante. La thèse modélise cette logistique des données, l’optimise selon des critères concurrents, spécifie les métadonnées nécessaires et l’expose aux scientifiques sans masquer les exigences qui garantissent des résultats sûrs et reproductibles.',
  ],
  context: {
    label: 'Radioastronomie',
    text: 'Ancré dans le DDF Pipeline pour LOFAR, précurseur du SKA, exécutée sur les supercalculateurs nationaux français et le stockage de recherche européen.',
  },
} as const

export const writingPage = {
  eyebrow: 'Articles',
  intro:
    'Notes et moments enregistrés d’une recherche à la croisée du calcul haute performance, des workflows scientifiques et de la radioastronomie.',
  sectionHeading: 'Derniers articles',
  title: 'Expliquer les systèmes par leur usage.',
} as const

export const videosPage = {
  eyebrow: 'Vidéos',
  intro:
    'Entretiens, webinaires, conférences, pitchs et événements de recherche collaboratifs issus du travail de Mathis avec ECLAT et la communauté radioastronomique.',
  sectionHeading: 'À regarder et à écouter',
  title: 'La recherche, expliquée en contexte.',
} as const
