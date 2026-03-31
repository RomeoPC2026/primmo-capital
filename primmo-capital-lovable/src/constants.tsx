import { Program, BlogPost, KPI, Testimonial, FiscalDevice } from './types';

export const KPIS: KPI[] = [
  { label: 'Promoteurs partenaires', value: '+220' },
  { label: "Logements à l'offre", value: '+46 000' },
  { label: 'Programmes', value: '+5 200' },
];

export const PROGRAMS: Program[] = [
  {
    id: '1',
    slug: 'residence-azur',
    name: 'Résidence Azur',
    city: 'Nice',
    region: 'PACA',
    image: 'https://picsum.photos/seed/p1/800/600',
    typologies: ['T2', 'T3', 'T4'],
    priceFrom: 245000,
    description: "Une résidence d'exception face à la Méditerranée, offrant des prestations haut de gamme et de larges terrasses.",
    advantages: ['Éligible PTZ', 'Normes RE2020', 'Vue Mer'],
    deliveryDate: 'Q4 2026',
  },
  {
    id: '2',
    slug: 'le-domaine-vert',
    name: 'Le Domaine Vert',
    city: 'Rueil-Malmaison',
    region: 'Île-de-France',
    image: 'https://picsum.photos/seed/p2/800/600',
    typologies: ['T1', 'T2', 'T3', 'T5'],
    priceFrom: 310000,
    description: "Au cœur d'un parc boisé, une architecture contemporaine respectueuse de l'environnement.",
    advantages: ['Frais de notaire réduits', 'RE2020', 'Proche RER'],
    deliveryDate: 'Q2 2025',
  },
  {
    id: '3',
    slug: 'lumina-park',
    name: 'Lumina Park',
    city: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    image: 'https://picsum.photos/seed/p3/800/600',
    typologies: ['T2', 'T3', 'T4'],
    priceFrom: 195000,
    description: "Idéal pour investir, proche des pôles universitaires et des transports.",
    advantages: ['LMNP possible', 'Déficit Foncier', 'Cœur de ville'],
    deliveryDate: 'Q1 2026',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Yannick Moreau',
    city: 'Asnières-sur-Seine',
    date: 'Mars 2025',
    rating: 5,
    text: "Paul et Roméo ont été parfaits de bout en bout. Nous avons trouvé notre T3 en moins de 3 semaines. Disponibilité, transparence et bienveillance. Merci Primmo Capital !",
    profile: 'Primo-accédant',
  },
  {
    name: 'Amina Benali',
    city: 'Rueil-Malmaison',
    date: 'Février 2025',
    rating: 5,
    text: "J'avais peur de me lancer dans le neuf, mais l'équipe m'a rassurée à chaque étape. Le PTZ a été un vrai accélérateur pour mon projet.",
    profile: 'Résidence principale',
  },
  {
    name: 'Djibril Niang',
    city: 'Paris',
    date: 'Janvier 2025',
    rating: 5,
    text: "Merci à Paul et Roméo pour leur accompagnement ! Du premier contact jusqu'à la signature, tout est clair, carré et surtout rassurant. Les conseils sont pertinents et personnalisés.",
    profile: 'Investisseur',
  },
];

// ========== DISPOSITIFS FISCAUX ==========

export const FISCAL_DEVICES: FiscalDevice[] = [
  {
    slug: 'ptz-pret-a-taux-zero',
    name: 'PTZ – Prêt à Taux Zéro',
    shortDesc: "Financez jusqu'à 50% de votre achat sans intérêts.",
    icon: '🏠',
    principle: "Le PTZ est un prêt aidé par l'État, sans intérêts ni frais de dossier, destiné aux primo-accédants pour l'achat de leur résidence principale neuve.",
    advantage: "Jusqu'à 50% du montant de l'opération financé à taux zéro",
    profile: 'Primo-accédants, sous plafonds de ressources',
    eligibility: [
      "Ne pas avoir été propriétaire de sa résidence principale dans les 2 dernières années",
      "Respecter les plafonds de ressources selon la zone géographique",
      "Acheter un logement neuf (VEFA ou construction)",
      "Le logement doit être la résidence principale de l'emprunteur",
    ],
    content: `
      <h2>Comment fonctionne le PTZ en 2026 ?</h2>
      <p>Le Prêt à Taux Zéro est l'un des dispositifs les plus puissants pour les primo-accédants. Renforcé en 2025 et prolongé en 2026, il permet de financer une part significative de votre acquisition sans payer aucun intérêt.</p>
      
      <h2>Les montants selon les zones</h2>
      <p>Le PTZ peut couvrir jusqu'à <strong>50% du coût de l'opération</strong> en zone A bis et A, et jusqu'à 40% en zones B1, B2 et C. Le montant maximum du prêt dépend de la composition du foyer et de la localisation du bien.</p>
      
      <h2>Remboursement différé</h2>
      <p>Un avantage majeur du PTZ est la possibilité de différer le remboursement de 5 à 15 ans selon vos revenus. Pendant cette période, vous ne remboursez que votre prêt principal, ce qui allège considérablement vos mensualités.</p>
      
      <h2>Cumulable avec d'autres aides</h2>
      <p>Le PTZ se combine parfaitement avec d'autres dispositifs : prêt Action Logement, prêt bancaire classique, aides locales à l'accession… Nos conseillers optimisent votre plan de financement pour maximiser votre pouvoir d'achat.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Vérifiez votre éligibilité au PTZ</h3>
        <p class="mb-6 opacity-80">Simulation gratuite et personnalisée en moins de 5 minutes.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Tester mon éligibilité</a>
      </div>
    `,
  },
  {
    slug: 'lmnp-loueur-meuble-non-professionnel',
    name: 'LMNP',
    shortDesc: 'Amortissez votre bien et percevez des revenus quasi non imposables.',
    icon: '📈',
    principle: "Le statut LMNP permet de louer un bien meublé tout en amortissant comptablement le prix d'acquisition, réduisant drastiquement la fiscalité sur les loyers perçus.",
    advantage: 'Revenus locatifs quasi non imposables pendant 15 à 20 ans',
    profile: 'Investisseur long terme, TMI ≥ 30%',
    eligibility: [
      "Louer le bien meublé (liste de meubles obligatoires)",
      "Revenus locatifs < 23 000€/an ou < 50% des revenus globaux",
      "Opter pour le régime réel (amortissement comptable)",
      "Faire appel à un expert-comptable spécialisé",
    ],
    content: `
      <h2>Le LMNP : le dispositif roi de l'investissement locatif</h2>
      <p>Le statut de Loueur Meublé Non Professionnel est aujourd'hui le dispositif le plus plébiscité par les investisseurs immobiliers. Contrairement aux dispositifs de défiscalisation classiques, le LMNP agit directement sur la fiscalité de vos revenus locatifs.</p>
      
      <h2>Le mécanisme d'amortissement</h2>
      <p>Le principe est simple mais redoutablement efficace : en optant pour le régime réel, vous pouvez amortir comptablement le prix du bien (hors terrain), le mobilier et les frais d'acquisition. Ces amortissements viennent en déduction de vos revenus locatifs, les rendant quasi non imposables pendant 15 à 20 ans.</p>
      
      <h2>Pourquoi le neuf est idéal pour le LMNP</h2>
      <p>Un logement neuf offre une base d'amortissement plus élevée (pas de décote pour vétusté), des charges réduites grâce aux garanties constructeur, et un DPE excellent qui attire des locataires de qualité.</p>
      
      <h2>Exemple chiffré</h2>
      <p>Pour un T2 neuf acheté 200 000€ et loué meublé 750€/mois :<br/>
      Loyers annuels : 9 000€<br/>
      Amortissements et charges déductibles : ~9 500€/an<br/>
      Résultat fiscal : <strong>0€ d'impôt</strong> sur les revenus locatifs pendant environ 20 ans.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Simulez votre investissement LMNP</h3>
        <p class="mb-6 opacity-80">Nos experts calculent votre rentabilité nette après impôts.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Étude personnalisée gratuite</a>
      </div>
    `,
  },
  {
    slug: 'dispositif-jeanbrun',
    name: 'Dispositif Jeanbrun',
    shortDesc: "Facilitez votre accession à la propriété dans le neuf.",
    icon: '🔑',
    principle: "Le dispositif Jeanbrun soutient les ménages souhaitant devenir propriétaires d'une résidence principale dans le neuf grâce à des aides spécifiques ciblées.",
    advantage: "Amélioration significative de la solvabilité des acquéreurs",
    profile: 'Primo-accédants en zones tendues',
    eligibility: [
      "Acheter un logement neuf performant énergétiquement",
      "Respecter les plafonds de ressources en vigueur",
      "Se situer dans une zone à forte demande immobilière",
      "Le logement doit constituer la résidence principale",
    ],
    content: `
      <h2>Un levier pour devenir propriétaire</h2>
      <p>Le dispositif Jeanbrun constitue un outil clé pour faciliter l'accession à la propriété. Il améliore significativement la solvabilité des acquéreurs et réduit le coût global d'acquisition via des mécanismes d'aides ciblées.</p>
      
      <h2>Des conditions adaptées aux zones tendues</h2>
      <p>Le dispositif cible en priorité les zones à forte demande immobilière où l'écart entre les revenus des ménages et les prix de l'immobilier est le plus important. Il permet souvent de débloquer des dossiers de financement complexes.</p>
      
      <h2>Cumulable avec le PTZ</h2>
      <p>Dans la plupart des cas, le dispositif Jeanbrun est cumulable avec le Prêt à Taux Zéro, ce qui démultiplie le pouvoir d'achat des primo-accédants.</p>
      
      <h2>Une opportunité en 2026</h2>
      <p>Dans un contexte de reprise du marché, le dispositif Jeanbrun accompagne les primo-accédants pour sécuriser leur premier achat immobilier avec visibilité et sérénité.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Testez votre éligibilité</h3>
        <p class="mb-6 opacity-80">Découvrez si vous pouvez bénéficier du dispositif Jeanbrun.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Faire le test</a>
      </div>
    `,
  },
  {
    slug: 'denormandie',
    name: 'Denormandie',
    shortDesc: "Investissez dans l'ancien rénové avec une réduction d'impôt significative.",
    icon: '🏗️',
    principle: "Le dispositif Denormandie offre une réduction d'impôt pour l'achat d'un bien ancien nécessitant des travaux de rénovation dans certaines villes.",
    advantage: "Réduction d'IR jusqu'à 21% du prix sur 12 ans",
    profile: 'Investisseur sensible à la revalorisation patrimoniale',
    eligibility: [
      "Acheter dans une commune éligible (cœur de ville, ORT)",
      "Réaliser des travaux représentant au moins 25% du coût total",
      "Louer le bien nu pendant 6, 9 ou 12 ans",
      "Respecter les plafonds de loyers et de ressources des locataires",
    ],
    content: `
      <h2>Le Denormandie : investir dans la rénovation urbaine</h2>
      <p>Le dispositif Denormandie est une alternative intéressante pour les investisseurs souhaitant participer à la revitalisation des centres-villes tout en bénéficiant d'un avantage fiscal conséquent.</p>
      
      <h2>Fonctionnement de la réduction d'impôt</h2>
      <p>La réduction varie selon la durée d'engagement de location :<br/>
      6 ans → 12% du prix total<br/>
      9 ans → 18% du prix total<br/>
      12 ans → 21% du prix total</p>
      
      <h2>Zones éligibles</h2>
      <p>Le Denormandie s'applique dans les communes ayant signé une convention d'opération de revitalisation de territoire (ORT) ou situées en zone Action cœur de ville. De nombreuses villes moyennes sont éligibles.</p>
      
      <h2>Primmo Capital vous accompagne</h2>
      <p>Nous identifions les meilleures opportunités Denormandie et coordonnons l'ensemble du projet : acquisition, travaux, mise en location.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Trouvez votre bien Denormandie</h3>
        <p class="mb-6 opacity-80">Nos experts sélectionnent les meilleurs emplacements éligibles.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Étude gratuite</a>
      </div>
    `,
  },
  {
    slug: 'deficit-foncier',
    name: 'Déficit Foncier',
    shortDesc: "Déduisez vos travaux de rénovation de vos revenus fonciers et globaux.",
    icon: '📉',
    principle: "Le déficit foncier permet de déduire les charges et travaux de rénovation de vos revenus fonciers, et jusqu'à 10 700€/an de votre revenu global.",
    advantage: "Réduction de la base imposable jusqu'à 10 700€/an",
    profile: 'Propriétaire bailleur avec revenus fonciers existants',
    eligibility: [
      "Être propriétaire d'un bien locatif nu (non meublé)",
      "Réaliser des travaux d'entretien, de réparation ou d'amélioration",
      "Les travaux doivent être supérieurs aux revenus fonciers",
      "S'engager à louer le bien pendant au moins 3 ans après imputation",
    ],
    content: `
      <h2>Le déficit foncier : un mécanisme fiscal puissant</h2>
      <p>Le déficit foncier est un dispositif fiscal de droit commun (non plafonné par le plafonnement des niches fiscales) qui permet aux propriétaires bailleurs de déduire les charges excédentaires de leurs revenus globaux.</p>
      
      <h2>Comment ça marche ?</h2>
      <p>Lorsque vos charges (travaux, intérêts d'emprunt, assurances, gestion…) dépassent vos revenus fonciers, la différence constitue un déficit foncier. Ce déficit est imputable sur votre revenu global dans la limite de 10 700€/an. Le surplus est reportable sur vos revenus fonciers des 10 années suivantes.</p>
      
      <h2>Un avantage hors plafonnement</h2>
      <p>Contrairement à la plupart des dispositifs de défiscalisation, le déficit foncier <strong>n'entre pas dans le plafonnement global des niches fiscales</strong> (10 000€/an). C'est un avantage considérable pour les contribuables fortement imposés.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Optimisez votre fiscalité foncière</h3>
        <p class="mb-6 opacity-80">Analyse gratuite de votre situation patrimoniale.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Prendre rendez-vous</a>
      </div>
    `,
  },
  {
    slug: 'loi-malraux',
    name: 'Loi Malraux',
    shortDesc: "Restaurez un immeuble historique et bénéficiez d'une forte réduction d'impôt.",
    icon: '🏛️',
    principle: "La loi Malraux offre une réduction d'impôt de 22% à 30% du montant des travaux de restauration d'immeubles situés en secteur sauvegardé.",
    advantage: "Réduction d'IR de 22% à 30% des travaux (plafond 400 000€ sur 4 ans)",
    profile: 'Forte TMI, sensibilité au patrimoine architectural',
    eligibility: [
      "Investir dans un immeuble situé en secteur sauvegardé ou ZPPAUP",
      "Réaliser une restauration complète supervisée par un Architecte des Bâtiments de France",
      "Louer le bien nu à usage d'habitation pendant au moins 9 ans",
      "Les travaux doivent être déclarés d'utilité publique ou faire l'objet d'une autorisation spéciale",
    ],
    content: `
      <h2>La loi Malraux : investir dans le patrimoine français</h2>
      <p>Créé en 1962, le dispositif Malraux est l'un des plus anciens et des plus puissants outils de défiscalisation immobilière. Il récompense les investisseurs qui participent à la sauvegarde du patrimoine architectural français.</p>
      
      <h2>Taux de réduction selon la zone</h2>
      <p><strong>30%</strong> pour les immeubles situés en Site Patrimonial Remarquable avec PSMV (Plan de Sauvegarde et de Mise en Valeur)<br/>
      <strong>22%</strong> pour les immeubles en SPR avec PVAP (Plan de Valorisation de l'Architecture et du Patrimoine)</p>
      
      <h2>Un plafond généreux</h2>
      <p>Le plafond de travaux éligibles est de 400 000€ sur 4 ans, soit une réduction maximale de 120 000€ sur 4 ans (30 000€/an). De plus, le dispositif Malraux n'entre pas dans le plafonnement global des niches fiscales.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Découvrez nos opportunités Malraux</h3>
        <p class="mb-6 opacity-80">Des programmes sélectionnés dans les plus beaux centres historiques de France.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Être contacté</a>
      </div>
    `,
  },
  {
    slug: 'nue-propriete',
    name: 'Nue-Propriété',
    shortDesc: "Achetez un bien avec une décote de 30 à 40% et récupérez la pleine propriété à terme.",
    icon: '⏳',
    principle: "L'acquisition en nue-propriété consiste à acheter un bien immobilier avec une décote importante, en cédant temporairement l'usufruit à un bailleur institutionnel.",
    advantage: 'Décote de 30 à 40% sur le prix, aucune fiscalité pendant la période',
    profile: 'Investisseur patrimonial, préparation retraite, TMI élevée',
    eligibility: [
      "Acquérir la nue-propriété via un démembrement temporaire (15-20 ans)",
      "L'usufruit est cédé à un bailleur social ou institutionnel",
      "Aucune gestion locative ni fiscalité pendant la durée du démembrement",
      "Récupération automatique de la pleine propriété à l'échéance",
    ],
    content: `
      <h2>La nue-propriété : investir malin à prix réduit</h2>
      <p>L'investissement en nue-propriété est une stratégie patrimoniale de plus en plus prisée par les investisseurs avertis. Le principe est simple : vous achetez un bien avec une décote de 30 à 40% en cédant l'usufruit (le droit de louer ou d'occuper) à un bailleur institutionnel pour une durée déterminée.</p>
      
      <h2>Les avantages uniques</h2>
      <p>Pendant toute la durée du démembrement, vous ne payez aucune taxe foncière, aucun frais de gestion, et le bien n'entre pas dans votre base imposable à l'IFI. C'est un investissement 100% passif avec une visibilité totale.</p>
      
      <h2>La reconstitution automatique</h2>
      <p>À l'issue de la période de démembrement, vous récupérez automatiquement la pleine propriété du bien, sans frais ni formalité. Vous pouvez alors l'occuper, le louer, ou le revendre à sa valeur de marché.</p>
      
      <h2>Idéal pour préparer sa retraite</h2>
      <p>Un investissement en nue-propriété réalisé à 45 ans avec un démembrement de 17 ans vous permet de récupérer un bien libre à 62 ans, pile pour votre retraite. Le tout avec un effort d'épargne réduit de 35%.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Découvrez la nue-propriété</h3>
        <p class="mb-6 opacity-80">Nos experts vous présentent les meilleures opportunités en démembrement.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Étude personnalisée</a>
      </div>
    `,
  },
  {
    slug: 'lli-logement-locatif-intermediaire',
    name: 'LLI – Logement Locatif Intermédiaire',
    shortDesc: "Investissez avec une TVA réduite et un cadre locatif sécurisé.",
    icon: '🏢',
    principle: "Le LLI est un dispositif permettant d'acquérir un logement neuf avec une TVA réduite à 10%, destiné à être loué à des loyers intermédiaires, entre le social et le marché libre.",
    advantage: 'TVA à 10% au lieu de 20%, soit une économie de ~10% sur le prix',
    profile: 'Investisseur recherchant sécurité locative et prix réduit',
    eligibility: [
      "Acheter un logement neuf éligible au LLI (défini par le promoteur)",
      "S'engager à louer le bien à un loyer plafonné (loyer intermédiaire)",
      "Les locataires doivent respecter des plafonds de ressources",
      "Le bien doit être situé en zone tendue (A bis, A, B1)",
    ],
    content: `
      <h2>Le LLI : le nouveau levier de l'investissement locatif</h2>
      <p>Le Logement Locatif Intermédiaire (LLI) est un dispositif qui monte en puissance depuis 2024. Il offre aux investisseurs la possibilité d'acheter un logement neuf avec une TVA réduite à 10% (au lieu de 20%), en contrepartie d'un engagement de location à loyer modéré.</p>
      
      <h2>Un avantage prix immédiat</h2>
      <p>La TVA réduite représente une économie d'environ 10% sur le prix d'acquisition. Sur un bien à 300 000€ TTC, cela représente une économie de près de 25 000€. Cet avantage améliore mécaniquement la rentabilité de votre investissement.</p>
      
      <h2>Un cadre locatif sécurisé</h2>
      <p>Les loyers LLI sont positionnés entre le logement social et le marché libre, attirant une population de locataires solvables (classes moyennes) dans des zones où la demande locative est très forte. Le risque de vacance est minimal.</p>
      
      <h2>Cumulable avec d'autres avantages du neuf</h2>
      <p>L'investisseur en LLI bénéficie également des avantages classiques du neuf : frais de notaire réduits, garanties constructeur, normes RE2020, et absence de travaux pendant 10 ans minimum.</p>
      
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Découvrez les programmes LLI disponibles</h3>
        <p class="mb-6 opacity-80">Nos conseillers identifient les meilleures opportunités LLI en Île-de-France.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Être contacté</a>
      </div>
    `,
  },
];

// ========== BLOG POSTS (originaux + 8 nouveaux pour SEO) ==========

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'pourquoi-investir-immobilier-neuf-2026',
    title: "Pourquoi investir dans l'immobilier neuf en 2026 ?",
    metaTitle: "Investir dans le neuf en 2026 : avantages, fiscalité et opportunités",
    metaDescription: "Découvrez pourquoi investir en VEFA en 2026 est une stratégie gagnante.",
    excerpt: "Investir dans l'immobilier neuf en 2026 représente une opportunité stratégique pour sécuriser son patrimoine et réduire ses charges.",
    category: 'Investir',
    date: '15 Mai 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Investir dans l'immobilier neuf en 2026 représente une opportunité stratégique pour sécuriser son patrimoine, réduire ses charges et bénéficier d'un bien conforme aux dernières normes environnementales.</p>
      <h2>Un marché porté par une forte demande</h2>
      <p>La tension immobilière dans les zones urbaines soutient la valorisation des logements neufs et leur attractivité locative.</p>
      <h2>Des frais de notaire réduits</h2>
      <p>Dans le neuf, les frais de notaire sont compris entre <strong>2 et 3 %</strong>, contre 7 à 8 % dans l'ancien. Sur un bien à 300 000€, l'économie réalisée dépasse les 15 000€.</p>
      <h2>Une performance énergétique optimale</h2>
      <p>Les logements neufs répondent aux exigences <strong>RE2020</strong>, réduisant drastiquement les consommations énergétiques.</p>
      <h2>Un investissement patrimonial sécurisé</h2>
      <p>Acheter en VEFA, c'est bénéficier des garanties constructeur, de l'absence de travaux et d'une meilleure liquidité à la revente.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Besoin d'une étude personnalisée ?</h3>
        <p class="mb-6 opacity-80">Nos conseillers analysent votre situation pour optimiser votre investissement 2026.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Contacter un expert</a>
      </div>
    `,
  },
  {
    id: '2',
    slug: 'tout-comprendre-norme-re2020',
    title: 'Tout comprendre sur la norme RE2020',
    metaTitle: "Norme RE2020 : définition, avantages et impact sur l'immobilier neuf",
    metaDescription: "La réglementation RE2020 améliore la performance énergétique et le confort des logements neufs.",
    excerpt: "La RE2020 est la réglementation environnementale qui encadre les constructions neuves et vise à réduire l'empreinte carbone.",
    category: 'Marché',
    date: '10 Mai 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>La RE2020 est la réglementation environnementale qui encadre les constructions neuves et vise à réduire l'empreinte carbone du secteur du bâtiment.</p>
      <h2>Les objectifs de la RE2020</h2>
      <p>Réduction de la consommation énergétique, baisse des émissions carbone et amélioration du confort d'été.</p>
      <h2>Les avantages pour les acquéreurs</h2>
      <p>Factures d'énergie divisées par 2 ou 3, valorisation du bien à la revente, confort thermique optimal.</p>
      <h2>Un critère essentiel</h2>
      <p>Les biens RE2020 sont plus attractifs, plus durables et conformes aux futures législations sur la location.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Votre projet est-il conforme ?</h3>
        <p class="mb-6 opacity-80">Nos experts vérifient la conformité RE2020 de vos futurs achats.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Vérifier mon projet</a>
      </div>
    `,
  },
  {
    id: '3',
    slug: 'focus-dispositif-jeanbrun',
    title: 'Focus sur le dispositif Jeanbrun',
    metaTitle: "Dispositif Jeanbrun : fonctionnement et avantages pour acheter dans le neuf",
    metaDescription: "Le dispositif Jeanbrun facilite l'accession à la propriété dans le neuf.",
    excerpt: "Le dispositif Jeanbrun soutient les ménages souhaitant devenir propriétaires dans le neuf.",
    category: 'Acheter',
    date: '05 Mai 2025',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Le dispositif Jeanbrun constitue un outil clé pour faciliter l'accession à la propriété dans le neuf.</p>
      <h2>Un levier pour devenir propriétaire</h2>
      <p>Ce dispositif améliore significativement la solvabilité des acquéreurs et réduit le coût global d'acquisition.</p>
      <h2>Des conditions adaptées</h2>
      <p>Le dispositif cible les zones à forte demande immobilière et les ménages respectant certains plafonds de ressources.</p>
      <h2>Une opportunité en 2026</h2>
      <p>Dans un contexte de reprise du marché, le dispositif Jeanbrun accompagne les primo-accédants.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Testez votre éligibilité</h3>
        <p class="mb-6 opacity-80">Gratuit et sans engagement.</p>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Faire le test</a>
      </div>
    `,
  },
  {
    id: '4',
    slug: 'achat-ancien-vs-neuf-comparatif',
    title: "Achat dans l'ancien vs achat dans le neuf : le comparatif",
    metaTitle: "Immobilier neuf vs ancien : comparatif complet pour bien choisir",
    metaDescription: "Comparez objectivement les avantages du neuf et de l'ancien.",
    excerpt: "Choisir entre neuf et ancien dépend du budget, du confort et de la stratégie patrimoniale.",
    category: 'Acheter',
    date: '01 Mai 2025',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800',
    content: `
      <p>Choisir entre neuf et ancien dépend de votre budget, du confort recherché et de votre stratégie patrimoniale à long terme.</p>
      <h2>Les frais d'acquisition</h2>
      <p>Neuf : 2-3% de frais de notaire. Ancien : 7-8%. Sur un bien à 300 000€, l'écart dépasse 15 000€.</p>
      <h2>Les travaux et l'entretien</h2>
      <p>Le neuf est couvert par les garanties constructeur (décennale, biennale, parfait achèvement). L'ancien implique souvent des travaux de rénovation importants.</p>
      <h2>La performance énergétique</h2>
      <p>DPE A ou B pour le neuf (RE2020) vs D, E ou pire pour la majorité de l'ancien. L'impact sur les factures est considérable.</p>
      <h2>Notre verdict</h2>
      <p>Pour un primo-accédant ou un investisseur, le neuf offre un meilleur rapport qualité/prix à long terme.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Besoin d'un avis expert ?</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Contacter un conseiller</a>
      </div>
    `,
  },
  // ===== NOUVEAUX ARTICLES SEO =====
  {
    id: '5',
    slug: 'ptz-2026-guide-complet-primo-accedants',
    title: 'PTZ 2026 : le guide complet pour les primo-accédants',
    metaTitle: 'PTZ 2026 : conditions, montants, zones éligibles – Guide complet',
    metaDescription: 'Tout savoir sur le Prêt à Taux Zéro en 2026 : conditions, plafonds, zones et simulation.',
    excerpt: "Le PTZ 2026 a été renforcé pour aider davantage de ménages à devenir propriétaires. Découvrez les nouvelles conditions et comment en profiter.",
    category: 'Acheter',
    date: '25 Avril 2025',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Le Prêt à Taux Zéro reste en 2026 le dispositif phare pour les primo-accédants. Renforcé par la loi de finances, il ouvre désormais ses portes à davantage de ménages.</p>
      <h2>Les nouveautés du PTZ 2026</h2>
      <p>Élargissement des zones éligibles, relèvement des plafonds de ressources et possibilité de financer jusqu'à 50% du bien en zone tendue. Le PTZ n'a jamais été aussi accessible.</p>
      <h2>Qui peut en bénéficier ?</h2>
      <p>Tout primo-accédant (ou assimilé) dont les revenus ne dépassent pas les plafonds définis par zone géographique. La condition de primo-accession peut être remplie après 2 ans de location.</p>
      <h2>Comment optimiser son PTZ ?</h2>
      <p>Combiner le PTZ avec un prêt bancaire classique et éventuellement un prêt Action Logement permet de maximiser votre capacité d'achat tout en maintenant des mensualités confortables.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Simulez votre PTZ gratuitement</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Simulation PTZ</a>
      </div>
    `,
  },
  {
    id: '6',
    slug: 'lmnp-2026-guide-investisseur',
    title: 'LMNP en 2026 : pourquoi c'est toujours le meilleur statut fiscal',
    metaTitle: 'LMNP 2026 : guide complet du Loueur Meublé Non Professionnel',
    metaDescription: 'Le LMNP reste en 2026 le statut le plus avantageux pour les investisseurs locatifs. Guide complet.',
    excerpt: "Malgré les réformes successives, le LMNP reste en 2026 le dispositif le plus avantageux pour les investisseurs locatifs. Voici pourquoi.",
    category: 'Investir',
    date: '20 Avril 2025',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Le statut LMNP (Loueur Meublé Non Professionnel) traverse les réformes fiscales sans perdre de son attractivité. En 2026, il reste le choix numéro un des investisseurs avisés.</p>
      <h2>Régime réel vs micro-BIC</h2>
      <p>Le régime réel permet l'amortissement comptable du bien et la déduction de toutes les charges. Le micro-BIC offre un abattement forfaitaire de 50%. Pour un investissement dans le neuf, le régime réel est presque toujours plus avantageux.</p>
      <h2>L'amortissement : la clé du LMNP</h2>
      <p>L'amortissement du bien (hors terrain), du mobilier et des frais d'acquisition permet de réduire à zéro l'imposition sur vos revenus locatifs pendant 15 à 20 ans.</p>
      <h2>LMNP et immobilier neuf : le combo gagnant</h2>
      <p>Le neuf offre une base d'amortissement maximale, des charges de copropriété réduites et un DPE excellent. C'est l'alliance parfaite avec le LMNP.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Simulez votre investissement LMNP</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Étude gratuite</a>
      </div>
    `,
  },
  {
    id: '7',
    slug: 'frais-notaire-neuf-vs-ancien',
    title: 'Frais de notaire : neuf vs ancien, combien économisez-vous vraiment ?',
    metaTitle: 'Frais de notaire neuf vs ancien : comparatif chiffré 2026',
    metaDescription: 'Comparaison détaillée des frais de notaire entre immobilier neuf et ancien. Économies réelles chiffrées.',
    excerpt: "Les frais de notaire représentent une différence majeure entre le neuf et l'ancien. Découvrez les économies réelles avec des exemples chiffrés.",
    category: 'Acheter',
    date: '15 Avril 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Les frais de notaire sont souvent sous-estimés dans un projet immobilier. Pourtant, l'écart entre le neuf et l'ancien peut représenter plusieurs dizaines de milliers d'euros.</p>
      <h2>Neuf : 2 à 3% du prix</h2>
      <p>Dans le neuf, les frais de notaire (ou frais d'acquisition) sont réduits car la TVA est déjà incluse dans le prix de vente. Ils se composent principalement des émoluments du notaire et de la taxe de publicité foncière réduite.</p>
      <h2>Ancien : 7 à 8% du prix</h2>
      <p>Dans l'ancien, les droits de mutation sont nettement plus élevés (5,80% dans la plupart des départements) auxquels s'ajoutent les émoluments et divers frais.</p>
      <h2>Exemples concrets</h2>
      <p>Pour un bien à 250 000€ :<br/>Neuf : ~6 250€ de frais<br/>Ancien : ~18 750€ de frais<br/><strong>Économie : 12 500€</strong></p>
      <p>Pour un bien à 400 000€ :<br/>Neuf : ~10 000€<br/>Ancien : ~30 000€<br/><strong>Économie : 20 000€</strong></p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Calculez vos frais de notaire</h3>
        <a href="#/acheter-immobilier-neuf" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Utiliser nos simulateurs</a>
      </div>
    `,
  },
  {
    id: '8',
    slug: 'vefa-guide-complet-achat-sur-plan',
    title: 'VEFA : tout comprendre sur l'achat sur plan en 2026',
    metaTitle: 'VEFA 2026 : guide complet de l'achat sur plan immobilier neuf',
    metaDescription: 'La VEFA (Vente en État Futur d'Achèvement) sécurise votre achat dans le neuf. Guide complet des étapes et garanties.',
    excerpt: "La VEFA est le mode d'acquisition standard dans le neuf. Découvrez comment elle sécurise votre achat et les étapes clés du processus.",
    category: 'Acheter',
    date: '10 Avril 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>La VEFA (Vente en l'État Futur d'Achèvement) est le cadre juridique qui encadre l'achat d'un logement neuf sur plan. Elle offre un niveau de protection exceptionnel pour l'acquéreur.</p>
      <h2>Le paiement échelonné</h2>
      <p>En VEFA, vous ne payez pas tout d'un coup. Le paiement est échelonné selon l'avancement des travaux : 35% à l'achèvement des fondations, 70% à la mise hors d'eau, 95% à l'achèvement, et 5% à la livraison.</p>
      <h2>Les garanties protectrices</h2>
      <p>Garantie de parfait achèvement (1 an), garantie biennale (2 ans), garantie décennale (10 ans), garantie financière d'achèvement (GFA). Vous êtes protégé à chaque étape.</p>
      <h2>Les étapes clés</h2>
      <p>Réservation → Signature chez le notaire → Suivi de chantier → Pré-livraison → Remise des clés. Primmo Capital vous accompagne à chacune de ces étapes.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Un projet d'achat en VEFA ?</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Être accompagné</a>
      </div>
    `,
  },
  {
    id: '9',
    slug: 'defiscalisation-immobiliere-2026-alternatives-pinel',
    title: 'Défiscalisation immobilière 2026 : les meilleures alternatives au Pinel',
    metaTitle: 'Défiscalisation 2026 : LMNP, Denormandie, Malraux, déficit foncier',
    metaDescription: 'Le Pinel est terminé. Découvrez les meilleurs dispositifs de défiscalisation immobilière en 2026.',
    excerpt: "Fin du Pinel ? Pas de panique. Plusieurs dispositifs fiscaux puissants restent disponibles pour optimiser votre investissement en 2026.",
    category: 'Investir',
    date: '05 Avril 2025',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>La fin du dispositif Pinel au 31 décembre 2024 a marqué un tournant pour l'investissement locatif. Mais loin d'être une impasse, le marché offre en 2026 des alternatives souvent plus avantageuses.</p>
      <h2>LMNP : le champion toutes catégories</h2>
      <p>Le statut LMNP avec amortissement au régime réel permet de percevoir des revenus locatifs quasi non imposables pendant 15 à 20 ans. C'est le successeur naturel du Pinel pour les investisseurs.</p>
      <h2>Denormandie : le Pinel de l'ancien</h2>
      <p>Pour les investisseurs qui préfèrent l'ancien avec travaux, le Denormandie offre une réduction d'impôt pouvant aller jusqu'à 21% du prix total.</p>
      <h2>Déficit foncier et Malraux</h2>
      <p>Ces deux dispositifs sont hors plafonnement des niches fiscales, un avantage considérable pour les contribuables fortement imposés.</p>
      <h2>LLI : le nouveau venu prometteur</h2>
      <p>Le Logement Locatif Intermédiaire offre une TVA à 10% et un cadre locatif sécurisé dans les zones tendues.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Quelle stratégie pour vous ?</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Bilan patrimonial gratuit</a>
      </div>
    `,
  },
  {
    id: '10',
    slug: 'primo-accedant-2026-toutes-les-aides',
    title: 'Primo-accédant en 2026 : toutes les aides pour acheter votre premier logement',
    metaTitle: 'Primo-accédant 2026 : PTZ, aides locales, TVA réduite – guide complet',
    metaDescription: 'Toutes les aides disponibles pour les primo-accédants en 2026 : PTZ, TVA réduite, prêt Action Logement.',
    excerpt: "Devenir propriétaire pour la première fois en 2026, c'est possible grâce à de nombreuses aides. Tour d'horizon complet.",
    category: 'Acheter',
    date: '01 Avril 2025',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Devenir propriétaire pour la première fois peut sembler intimidant, mais les dispositifs d'aide aux primo-accédants n'ont jamais été aussi nombreux et accessibles en 2026.</p>
      <h2>Le PTZ renforcé</h2>
      <p>Jusqu'à 50% du bien financé sans intérêts, avec un différé de remboursement pouvant aller jusqu'à 15 ans. C'est le pilier du financement primo-accédant.</p>
      <h2>La TVA réduite à 5,5%</h2>
      <p>Dans les zones ANRU et les quartiers prioritaires, la TVA passe de 20% à 5,5%, soit une économie considérable sur le prix d'achat.</p>
      <h2>Le prêt Action Logement</h2>
      <p>Si vous êtes salarié d'une entreprise de plus de 10 personnes, vous pouvez bénéficier d'un prêt à taux préférentiel pouvant aller jusqu'à 40 000€.</p>
      <h2>Les aides locales</h2>
      <p>De nombreuses collectivités proposent des aides complémentaires : prêts à taux zéro locaux, subventions, décote sur le foncier…</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Découvrez toutes vos aides</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Bilan aides gratuit</a>
      </div>
    `,
  },
  {
    id: '11',
    slug: 'immobilier-neuf-ile-de-france-ou-acheter-2026',
    title: 'Immobilier neuf en Île-de-France : où acheter en 2026 ?',
    metaTitle: 'Immobilier neuf Île-de-France 2026 : les villes où investir',
    metaDescription: 'Les meilleures villes pour acheter dans le neuf en Île-de-France en 2026.',
    excerpt: "Le marché du neuf en Île-de-France offre des opportunités variées. Découvrez les villes les plus attractives pour acheter ou investir en 2026.",
    category: 'Marché',
    date: '28 Mars 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>L'Île-de-France reste le marché immobilier le plus dynamique de France. En 2026, plusieurs communes se distinguent par leur potentiel de valorisation et leur accessibilité.</p>
      <h2>Les Hauts-de-Seine : valeur sûre</h2>
      <p>Asnières-sur-Seine, Rueil-Malmaison, Colombes, Boulogne-Billancourt… Le 92 offre un excellent compromis entre prix, accessibilité et cadre de vie.</p>
      <h2>La Seine-Saint-Denis : le potentiel du Grand Paris</h2>
      <p>Saint-Denis, Saint-Ouen, Aubervilliers… Les lignes du Grand Paris Express transforment ces communes et dopent leur attractivité.</p>
      <h2>Le Val-de-Marne : des prix encore accessibles</h2>
      <p>Ivry-sur-Seine, Villejuif, Créteil… Le 94 reste une alternative accessible avec de nombreux programmes neufs en cours.</p>
      <h2>Les Yvelines et l'Essonne : qualité de vie</h2>
      <p>Pour les familles qui cherchent de l'espace, les programmes neufs en grande couronne offrent des surfaces plus généreuses à budget équivalent.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Trouvez votre programme idéal</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Recherche personnalisée</a>
      </div>
    `,
  },
  {
    id: '12',
    slug: 'garanties-immobilier-neuf-guide',
    title: 'Les garanties de l'immobilier neuf : votre protection pendant 10 ans',
    metaTitle: 'Garanties immobilier neuf : décennale, biennale, parfait achèvement',
    metaDescription: 'Tout savoir sur les garanties qui protègent votre achat immobilier neuf pendant 10 ans.',
    excerpt: "L'un des atouts majeurs du neuf, ce sont les garanties constructeur. Découvrez comment elles vous protègent pendant 10 ans.",
    category: 'Acheter',
    date: '20 Mars 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    content: `
      <p>Acheter dans le neuf, c'est bénéficier d'un ensemble de garanties légales qui vous protègent pendant 10 ans. Un avantage considérable que l'ancien ne peut pas offrir.</p>
      <h2>La garantie de parfait achèvement (1 an)</h2>
      <p>Pendant un an après la livraison, le promoteur est tenu de réparer tous les désordres signalés, quelle que soit leur nature ou leur importance.</p>
      <h2>La garantie biennale (2 ans)</h2>
      <p>Elle couvre pendant 2 ans les éléments d'équipement dissociables du bâti : robinetterie, volets, radiateurs, interphones…</p>
      <h2>La garantie décennale (10 ans)</h2>
      <p>La plus importante : elle couvre pendant 10 ans tous les dommages qui compromettent la solidité de l'ouvrage ou le rendent impropre à sa destination.</p>
      <h2>La GFA : Garantie Financière d'Achèvement</h2>
      <p>En VEFA, cette garantie assure que l'immeuble sera achevé même en cas de défaillance du promoteur. Votre investissement est protégé.</p>
      <div class="bg-navy p-8 rounded-2xl text-white text-center">
        <h3 class="text-xl font-bold mb-4">Achetez en toute sérénité</h3>
        <a href="#/contact" class="inline-block bg-beige text-navy px-8 py-3 rounded-lg font-bold">Parler à un expert</a>
      </div>
    `,
  },
];
