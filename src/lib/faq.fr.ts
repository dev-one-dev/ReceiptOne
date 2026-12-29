import { ACCOUNT_FAQ_IDS, ACCOUNTING_FAQ_IDS, type QA } from "@/components/site/Faq";
import { formatPriceFr, getPlan, TRIAL_DAYS } from "@/lib/pricing";
import { FAQ_VIDEOS_FR } from "@/lib/faq-videos";

const prixCa = (id: "week" | "month" | "year") => formatPriceFr(getPlan("ca", id));

/**
 * French (fr-CA) translation of the Canadian FAQ in components/site/Faq.tsx:
 * the same 39 entries in the same order, so CATEGORIZED_FAQ_FR can use the
 * same indexes. Keep the two lists in step -- add, change or remove an entry
 * in both.
 *
 * Tax vocabulary is the web portal's own fr locale (exports.fr.json,
 * taxForms.fr.json, fr.json): TPS/TVH, TVP, TVQ, CTI, RTI, ARC, "Tableau A –
 * Dépenses relatives aux véhicules à moteur", "pourcentage d'utilisation
 * professionnelle", "Partie 7 – Calcul des frais d'utilisation de la
 * résidence aux fins de l'entreprise", and its read-only and Telegram labels.
 *
 * Links to pages that are still English-only carry `en: true` and say
 * "(en anglais)" in the label.
 */
export const faqItemsFR: QA[] = [
  {
    q: "Comment fonctionne la numérisation des reçus?",
    a: "Ouvrez l'application, pointez votre appareil photo vers n'importe quel reçu et touchez l'écran. ReceiptOne lit automatiquement le nom du commerçant, la date, le total et les montants de TPS/TVH/TVP, et vous pouvez corriger tout ce qui a été mal lu. Reçus papier, photos et factures PDF\u00a0: tout fonctionne. Sur un ordinateur, ajoutez vos reçus dans l'application Web\u00a0: choisissez Ajouter un reçu → Choisir un fichier, puis sélectionnez un fichier JPG, PNG ou PDF.",
    videos: [FAQ_VIDEOS_FR["upload-receipt"], FAQ_VIDEOS_FR["add-receipt-manual"]],
  },
  {
    q: "ReceiptOne calcule-t-il mon remboursement d'impôt?",
    a: "Non, et nous le disons franchement. ReceiptOne organise vos reçus, votre kilométrage et les dépenses de votre bureau à domicile avec les renseignements fiscaux que l'ARC demande, comme la TPS/TVH et la TVP, pour que vos dossiers soient exacts et prêts. Votre remboursement réel dépend de l'ensemble de votre situation fiscale, que calcule votre comptable ou votre logiciel d'impôt.",
  },
  {
    q: "Combien de TPS/TVH puis-je récupérer?",
    a: "La tuile Récupération TPS/TVH de votre tableau de bord additionne la TPS/TVH que vous pouvez demander sur vos reçus d'entreprise. La TVQ, s'il y a lieu, figure sur sa propre ligne. La taxe compte seulement si vous avez indiqué dans Paramètres que vous êtes inscrit. Sinon, la tuile affiche 0\u00a0$ et la taxe reste dans vos dépenses. C'est un chiffre de travail, pas un remboursement garanti.",
  },
  {
    q: "Pourquoi la TVP est-elle marquée comme non remboursable?",
    a: "La taxe de vente provinciale (TVP — perçue en Colombie-Britannique, en Saskatchewan et au Manitoba) n'est généralement pas récupérable sous forme de crédit de taxe sur les intrants, contrairement à la TPS/TVH. Nous l'indiquons séparément pour que vos dossiers soient exacts au moment de produire votre déclaration.",
  },
  {
    q: "Et si mon reçu ne comporte aucune taxe?",
    a: "Aucun problème. Le reçu est quand même conservé, daté et classé correctement. Les champs de taxe restent simplement vides dans vos rapports — ce qui est exact, puisque tous les achats ne sont pas taxables.",
  },
  {
    q: "Puis-je exporter mes rapports de dépenses?",
    a: "Oui. Exportez en PDF et en CSV en tout temps — dans un format adapté à votre comptable, à votre teneur de livres ou à votre propre déclaration à l'ARC. Vos données, votre format, sans dépendance.",
  },
  {
    q: "Que signifie «\u00a0Remboursable\u00a0»?",
    a: "Marquez une dépense comme remboursable lorsqu'un client ou un employeur doit vous la rembourser. Filtrez vos dépenses remboursables dans un rapport distinct et envoyez-le directement — plus besoin de fouiller dans vos reçus au moment de facturer.",
  },
  {
    q: "Qu'est-ce qui est inclus dans le forfait payant?",
    a: "Tous les forfaits comprennent tout\u00a0: numérisation de reçus illimitée (jusqu'à 300 numérisations par jour et 120 à l'heure), téléversement groupé, transfert des reçus par courriel, suivi des dépenses et du kilométrage, suivi de la TPS/TVH/TVP/TVQ, rapports de dépenses prêts pour l'ARC en PDF et en CSV, synchronisation multiappareil, assistance dans l'application, applications iOS, Android et Web, bot Telegram pour des rapports rapides, dépenses de bureau à domicile, feuille de travail de déclaration de TPS/TVH, calendrier des échéances fiscales et envoi vers QuickBooks, Xero et FreshBooks.",
  },
  {
    q: "ReceiptOne est-il un service de production de déclarations?",
    a: "Non. ReceiptOne organise vos reçus et vos dépenses pour que la production de votre déclaration — que vous la fassiez vous-même ou la confiiez à un comptable — soit rapide, exacte et sans stress. Nous ne produisons pas de déclarations en votre nom.",
  },
  {
    q: "Comment fonctionne le suivi du kilométrage?",
    a: "Activez le suivi des trajets une seule fois et l'application mobile enregistre vos trajets professionnels par GPS, en arrière-plan. Ou ajoutez un trajet en entrant ses adresses de départ et d'arrivée, sur mobile ou sur le Web, et ReceiptOne calcule l'itinéraire et la distance au moyen de Google Maps. Dans les deux cas, le trajet apparaît dans votre liste Kilométrage. Indiquez si chaque trajet est professionnel ou personnel\u00a0: seuls les trajets professionnels figurent dans votre registre de kilométrage, votre rapport de kilométrage et votre rapport T2125, et les trajets personnels restent dans votre liste Kilométrage sans être comptés dans aucun total. Dans le Tableau A de votre rapport T2125, le pourcentage d'utilisation professionnelle correspond aux kilomètres parcourus pour gagner un revenu d'entreprise divisés par le total des kilomètres parcourus par le véhicule dans l'année, selon les relevés de son odomètre au début et à la fin de l'année. Vous saisissez ces relevés pour chaque véhicule dans l'application Web, sous Kilométrage → Véhicules. La ligne 9281 correspond aux dépenses du véhicule multipliées par ce pourcentage; la valeur par kilomètre d'un trajet n'est pas le montant du T2125.",
    videos: [FAQ_VIDEOS_FR["add-trip"]],
  },
  {
    q: "Quels documents de kilométrage l'ARC accepte-t-elle?",
    a: "Selon l'ARC, un registre exact tenu pour toute l'année est la meilleure preuve de l'utilisation à des fins professionnelles. Pour chaque trajet professionnel, il indique la date, la destination, le motif et les kilomètres parcourus, ainsi que les relevés de l'odomètre au début et à la fin de l'année. Dans ReceiptOne, l'application mobile enregistre vos trajets par GPS une fois le suivi des trajets activé, ou vous entrez les adresses de départ et d'arrivée; ajoutez une note sur le motif et l'application enregistre le trajet avec sa date et sa distance.",
    link: {
      to: "/fr/articles/$slug",
      slug: "deduction-frais-vehicule-kilometrage",
      label: "Lire le guide complet sur la déduction pour frais de véhicule",
    },
  },
  {
    q: "Comment la déduction pour bureau à domicile est-elle calculée?",
    a: "Selon la superficie de votre espace de travail par rapport à la superficie habitable totale de votre domicile, appliquée à vos dépenses du domicile selon les règles de l'ARC sur les frais d'utilisation de la résidence aux fins de l'entreprise\u00a0: loyer ou intérêts hypothécaires, assurance habitation, services publics (chauffage, électricité, eau) et entretien. La déduction ne peut ni créer ni augmenter une perte d'entreprise. ReceiptOne applique cette limite une fois que vous avez entré votre revenu brut de l'année et reporte le reste aux années suivantes. D'ici là, le bureau à domicile est compté en entier, et le tableau de bord vous l'indique.",
    videos: [FAQ_VIDEOS_FR["home-office"]],
  },
  {
    q: "Puis-je demander à la fois la déduction pour kilométrage et celle pour bureau à domicile?",
    a: "Oui. Les deux sont suivies séparément dans l'application, et toutes deux figurent dans votre rapport T2125.",
  },
  {
    q: "Puis-je transférer mes reçus par courriel?",
    a: "Oui. Chaque compte a sa propre adresse de reçus. Transférez-y un reçu envoyé par courriel\u00a0: il attend dans votre file de vérification jusqu'à ce que vous le vérifiiez et l'enregistriez avec vos autres reçus.",
  },
  {
    id: "faq-telegram",
    q: "Y a-t-il une intégration Telegram?",
    a: "Oui. Notre robot Telegram est @ReceiptOne_bot. Pour le connecter, ouvrez une session dans l'application Web ReceiptOne, ouvrez Intégrations, choisissez Connecter Telegram et scannez le code QR avec l'appareil photo de votre téléphone, ou touchez Ouvrir dans Telegram si vous êtes sur votre téléphone. Le code ne fonctionne qu'une fois et expire après 15 minutes. Envoyez ensuite au robot la photo d'un reçu, ou un fichier image ou PDF\u00a0: il lit le reçu, l'enregistre dans votre compte et vous répond avec le commerçant, le montant, la date et un lien vers le reçu. Si vous envoyez un reçu que vous avez déjà, il vous le signale au lieu d'en enregistrer une copie. Vous pouvez aussi poser une question à l'assistant ReceiptOne en texte libre, envoyer /report pour recevoir votre rapport fiscal annuel en PDF ou en CSV, ou envoyer /support pour ouvrir une demande d'assistance; notre équipe vous répond dans la conversation et par courriel. Le robot écrit en anglais ou en français, selon votre paramètre de langue ReceiptOne. L'ajout de reçus nécessite un essai ou un abonnement actif. Pour le déconnecter, ouvrez Intégrations → Telegram → Déconnecter dans l'application Web.",
    link: { to: "https://t.me/ReceiptOne_bot", label: "Ouvrir @ReceiptOne_bot", external: true },
    videos: [FAQ_VIDEOS_FR["telegram-connect"]],
  },
  {
    q: "Combien de temps dois-je conserver mes reçus?",
    a: "L'ARC exige que les registres d'entreprise, y compris les reçus et les registres de kilométrage, soient conservés au moins six ans après la fin de la dernière année d'imposition à laquelle ils se rapportent.",
  },
  {
    q: "Quels rapports puis-je exporter pour mon formulaire T2125?",
    a: "Depuis l'application Web ReceiptOne, vous pouvez exporter un rapport T2125, en PDF et en CSV, présenté comme le formulaire T2125 de l'ARC, État des résultats des activités d'une entreprise ou d'une profession libérale\u00a0: Partie 1 – Identification, vos dépenses par ligne de la partie 4, Partie 7 – Calcul des frais d'utilisation de la résidence aux fins de l'entreprise, et le Tableau A – Dépenses relatives aux véhicules à moteur\u00a0: kilomètres parcourus dans l'exercice pour gagner un revenu d'entreprise, total des kilomètres parcourus dans l'exercice et pourcentage d'utilisation professionnelle. Le Tableau A indique aussi les frais de véhicule tirés de vos reçus, comme le carburant et l'huile, les assurances ou l'entretien et la réparation, et calcule le montant de la ligne 9281 une fois les relevés d'odomètre saisis. Vous pouvez aussi exporter un rapport de kilométrage, en PDF et en CSV, qui liste vos trajets professionnels de l'année avec leur date, leurs adresses de départ et d'arrivée, leur motif et leur distance. Ce sont des documents de travail pour vous ou votre comptable; ReceiptOne ne produit pas le formulaire.",
    videos: [FAQ_VIDEOS_FR.report],
  },
  {
    q: "Comment fonctionne le suivi automatique des trajets?",
    a: "Activez le suivi automatique des trajets dans l'application mobile ReceiptOne, ou dans l'application Web sous Paramètres → Suivi des trajets; le réglage s'applique sur votre téléphone à la prochaine synchronisation. Votre téléphone enregistre alors vos déplacements en arrière-plan, et chaque trajet arrive avec le statut À vérifier. Indiquez si vos trajets sont professionnels ou personnels sur votre téléphone ou dans l'application Web sous Kilométrage → À vérifier, un à la fois ou une journée entière d'un coup. Vos lieux enregistrés et les itinéraires que vous avez déjà parcourus suggèrent un statut, et si l'option Appliquer les règles automatiquement est activée, cette suggestion est appliquée aux trajets que vous n'avez pas encore vérifiés. Vous pouvez limiter le suivi à vos heures de travail ou le mettre en pause. Seuls les trajets professionnels figurent dans votre registre de kilométrage et dans les kilomètres professionnels du Tableau A de votre T2125; les trajets personnels ne sont pas comptés.",
  },
  {
    q: "Puis-je téléverser plusieurs reçus à la fois?",
    a: "Oui. Dans l'application Web, allez dans Reçus → Téléversement groupé et glissez-y des images, des PDF ou une archive ZIP. Chaque fichier est lu séparément.",
    videos: [FAQ_VIDEOS_FR["upload-receipt"]],
  },
  {
    q: "Que peut faire l'assistant IA?",
    a: "L'assistant est un clavardage dans l'application Web ReceiptOne, et vous pouvez aussi le joindre dans le robot Telegram. Il explique le fonctionnement de ReceiptOne et répond aux questions sur vos propres dossiers\u00a0: dépenses par période ou par catégorie, TPS/TVH récupérable, principaux commerçants, kilométrage et pourcentage d'utilisation professionnelle, et total de votre T2125. Les chiffres proviennent de vos données et sont calculés par l'application. Il ne modifie pas les reçus et ne décide pas si une dépense est déductible. Il répond en anglais ou en français.",
  },
  {
    q: "Pourquoi mon total n'inclut-il pas mon auto?",
    a: "Les frais de véhicule comptent une fois que vous avez entré un relevé d'odomètre de début et un relevé de fin pour l'auto, dans l'application Web sous Kilométrage → Véhicules. ReceiptOne applique ensuite votre pourcentage d'utilisation professionnelle. Tant que le relevé du 31 décembre n'est pas entré, il utilise le plus récent\u00a0: le montant peut donc encore changer.",
  },
  {
    q: "ReceiptOne peut-il associer mon relevé bancaire à mes reçus?",
    a: "Oui. Dans l'application Web, ouvrez Rapprochement bancaire et téléversez un relevé en PDF, CSV, OFX, QFX ou QBO. ReceiptOne suggère le reçu de chaque paiement et montre les paiements qui n'en ont pas. Il ne se connecte pas à votre banque\u00a0: c'est vous qui choisissez le fichier.",
  },
  {
    q: "Puis-je suivre mon équipement et son amortissement?",
    a: "Oui. Inscrivez votre équipement et vos véhicules à la page Immobilisations. ReceiptOne estime la déduction pour amortissement (DPA) par catégorie pour la ligne 9936 de votre T2125. Faites-la vérifier par votre comptable avant de produire votre déclaration.",
  },
  {
    q: "Comment changer ma langue ou ma province?",
    a: "Dans l'application Web, ouvrez Paramètres. Un changement de langue de l'interface s'applique tout de suite. Votre pays et votre province déterminent les règles fiscales et les catégories qui s'appliquent\u00a0: réglez-les avant d'ajouter des reçus. Les options de suivi des trajets se trouvent aussi dans Paramètres.",
    videos: [FAQ_VIDEOS_FR.settings],
  },
  {
    q: "Puis-je envoyer mon rapport à mon comptable?",
    a: "Oui. Dans l'application Web, ouvrez le Rapport fiscal annuel dans Rapports, choisissez Envoyer au comptable et entrez son adresse courriel\u00a0: ReceiptOne lui envoie le rapport en PDF. Vous pouvez aussi l'inviter sous Mon comptable pour lui donner un accès gratuit, en lecture seule, à vos rapports enregistrés.",
    videos: [FAQ_VIDEOS_FR.accountant],
  },
  {
    q: "ReceiptOne peut-il m'aider à préparer ma déclaration de TPS/TVH?",
    a: "Oui, si vous êtes inscrit à la TPS/TVH. Indiquez votre inscription dans Paramètres, puis ouvrez Déclarations de TPS/TVH et choisissez une période de déclaration\u00a0: mensuelle, trimestrielle ou annuelle. ReceiptOne remplit la ligne 106, vos crédits de taxe sur les intrants (CTI), à partir de vos reçus et affiche chaque reçu demandé avec le numéro de TPS/TVH du fournisseur. Vous entrez vos ventes et la TPS/TVH perçue, et la feuille de travail calcule les lignes de la déclaration GST34 jusqu'à la ligne 113A, soit votre solde à payer ou votre remboursement. Si la TVQ s'applique, elle ajoute les lignes de TVQ du formulaire FPZ-500 de Revenu Québec, et elle prend en charge la méthode rapide. Avant de produire votre déclaration, la liste À vérifier avant de produire signale les points à corriger, comme un numéro de TPS/TVH du fournisseur manquant. Exportez la déclaration en PDF ou en CSV, et marquez-la comme produite une fois que vous l'avez produite. ReceiptOne ne transmet rien à l'ARC ni à Revenu Québec. Pour commencer une nouvelle déclaration, il faut un essai ou un abonnement actif.",
  },
  {
    q: "ReceiptOne me rappelle-t-il mes échéances fiscales?",
    a: "Oui. Le Calendrier fiscal affiche vos échéances de l'ARC pour les 12 prochains mois, selon votre inscription à la TPS/TVH et votre fréquence de déclaration, vos acomptes provisionnels et le fait que vous soyez un particulier ou non. Vous pouvez marquer une échéance comme faite, ouvrir Comment payer sur canada.ca, ajouter une échéance à Google Agenda ou télécharger toutes les échéances à venir dans un fichier .ics. L'application mobile ReceiptOne peut aussi vous envoyer un rappel avant chaque échéance, une fois les rappels activés.",
    link: { to: "/fr/echeances-fiscales", label: "Voir toutes les échéances de l'ARC" },
  },
  {
    q: "Où puis-je trouver mes fichiers de reçus originaux?",
    a: "Dans le Gestionnaire de fichiers de l'application Web ReceiptOne. Il regroupe au même endroit vos images et PDF de reçus originaux et vos rapports enregistrés, classés par dossier et par année. Vous pouvez rechercher, prévisualiser, télécharger ou supprimer un fichier, et téléverser des images ou des PDF. Supprimer un fichier supprime aussi le reçu ou le rapport auquel il appartient.",
  },
  // Appended so the first three stay the same; the same three, in English, close faqItems.
  {
    id: ACCOUNTING_FAQ_IDS[0],
    q: "ReceiptOne fonctionne-t-il avec QuickBooks Online, Xero ou FreshBooks?",
    a: "Oui. Connectez votre logiciel comptable sous Intégrations dans l'application Web ReceiptOne. Chaque reçu est envoyé avec son image ou son PDF joint\u00a0: dans QuickBooks Online comme dépense ou facture à payer (Bill), dans Xero comme dépense payée (Spend Money) ou facture à payer (Bill), et dans FreshBooks comme dépense. Par défaut, les reçus personnels ne sont pas envoyés. Les reçus vont dans un seul sens, de ReceiptOne vers votre logiciel comptable. La connexion et l'envoi nécessitent un essai ou un abonnement actif.",
    link: {
      to: "/fr/integrations/quickbooks",
      label: "Comment fonctionne l'intégration QuickBooks Online",
    },
  },
  {
    id: ACCOUNTING_FAQ_IDS[1],
    q: "La TPS/TVH est-elle conservée quand mes reçus vont dans mon logiciel comptable?",
    a: "Oui. Dans QuickBooks Online, la TPS, la TVH et la TVQ récupérables sont inscrites sous le code de taxe QuickBooks correspondant, et la TVP est comptée dans le coût. Dans Xero, le reçu est inscrit au taux de taxe que vous avez associé; si ce taux ne donne pas la taxe imprimée sur le reçu, le reçu est séparé en deux lignes pour que le montant de taxe reste le même. Dans FreshBooks, les taxes du reçu sont envoyées telles qu'elles y figurent, sur au plus deux lignes de taxe.",
  },
  {
    id: ACCOUNTING_FAQ_IDS[2],
    q: "Les reçus peuvent-ils être envoyés automatiquement?",
    a: "Oui, pour les trois, une fois l'envoi automatique activé dans les paramètres de l'intégration; il reste désactivé tant que vous ne l'activez pas. ReceiptOne envoie les reçus nouveaux et modifiés à QuickBooks Online toutes les 15 minutes, et à Xero et FreshBooks environ une fois l'heure. Vous pouvez aussi choisir des reçus et les envoyer vous-même en tout temps. Modifier un reçu déjà envoyé met à jour la même écriture dans vos livres au lieu d'en créer une deuxième, sauf si cette écriture est rapprochée ou payée dans Xero. Supprimer un reçu dans ReceiptOne ne le supprime pas de vos livres.",
  },
  // Account and data: the same eight, in English, close faqItems (facts noted there).
  {
    id: ACCOUNT_FAQ_IDS.cancel,
    q: "Comment annuler mon abonnement ReceiptOne?",
    a: "Vous pouvez l'annuler en tout temps dans la boutique qui vous facture\u00a0: les réglages d'abonnement de l'App Store ou de Google Play, sans appel téléphonique et sans frais d'annulation. Supprimer votre compte ReceiptOne n'annule pas l'abonnement. Vous gardez l'accès complet jusqu'à la fin de la période payée. Ensuite, votre compte passe en mode limité\u00a0: vos données restent consultables et modifiables, vous pouvez télécharger vos rapports enregistrés et ajouter des reçus à la main, mais la numérisation et les autres nouveaux éléments exigent un abonnement actif.",
  },
  {
    id: ACCOUNT_FAQ_IDS.trial,
    q: "Peut-on essayer ReceiptOne gratuitement, et comment payer ensuite?",
    a: `Oui. Chaque nouveau compte commence par un essai gratuit de ${TRIAL_DAYS} jours dès votre inscription, sur le Web ou dans l'application iPhone ou Android. Nous ne demandons ni carte de crédit ni autre renseignement de paiement pour le démarrer. Pour continuer à numériser vos reçus ensuite, abonnez-vous dans l'application ReceiptOne pour iPhone ou Android\u00a0: ${prixCa("week")} par semaine, ${prixCa("month")} par mois ou ${prixCa("year")} par année. Les abonnements sont vendus par l'App Store et Google Play, pas sur notre site ni dans l'application Web, et vous gérez le vôtre dans les réglages de votre compte de la boutique. Si votre essai ou votre abonnement prend fin, votre compte passe en mode limité\u00a0: vos données restent consultables et modifiables et vous pouvez ajouter des reçus à la main, mais la numérisation et les autres nouveaux éléments exigent un abonnement actif.`,
    link: { to: "/fr#pricing", label: "Comparer les forfaits et tarifs de ReceiptOne" },
  },
  {
    id: ACCOUNT_FAQ_IDS.switchPlan,
    q: "Puis-je passer d'un forfait hebdomadaire à un forfait mensuel ou annuel?",
    a: "Oui. Changez de forfait dans la boutique où vous vous êtes abonné, sous les abonnements de l'App Store ou de Google Play. Ce changement ne se fait ni sur notre site ni dans l'application Web. Les trois forfaits offrent les mêmes fonctions, de la numérisation des reçus au suivi du kilométrage\u00a0: seuls le prix et la période de facturation changent.",
    link: { to: "/fr#pricing", label: "Voir les tarifs par semaine, par mois et par année" },
  },
  {
    id: ACCOUNT_FAQ_IDS.dataLocation,
    q: "Où mes données sont-elles stockées? Sont-elles au Canada?",
    a: "Vos données ne sont pas stockées au Canada. Elles sont stockées et traitées aux États-Unis, sur Google Cloud et Firebase\u00a0: votre compte, vos reçus et vos trajets dans la multirégion nam5 (Iowa et Caroline du Sud), vos images, PDF et autres fichiers dans Cloud Storage aux États-Unis. Nos serveurs sont dans us-central1 (Iowa). L'IA de Google, qui lit vos reçus, peut utiliser d'autres régions de Google, et certains de nos autres fournisseurs de services traitent aussi des renseignements à l'extérieur du Canada. Notre politique de confidentialité en donne la liste complète. Vous pouvez télécharger vos rapports et vos fichiers de reçus.",
    link: {
      to: "/fr/privacy#section-6",
      label: "Lieux de stockage dans notre politique de confidentialité",
    },
  },
  {
    id: ACCOUNT_FAQ_IDS.exportDelete,
    q: "Comment exporter mes données ou supprimer mon compte ReceiptOne?",
    a: "Pour exporter, ouvrez Rapports dans l'application Web et téléchargez un rapport en PDF, en CSV ou en archive ZIP avec vos fichiers de reçus. Pour supprimer votre compte et ses données, allez dans Paramètres → Compte → Zone de danger. Vos reçus, vos dépenses et vos autres dossiers sont supprimés dans les 7 jours, sauf si nous devons en conserver plus longtemps pour des raisons juridiques, fiscales ou de sécurité. La suppression est irréversible\u00a0: exportez d'abord vos données. Certains fournisseurs d'infrastructure peuvent garder des copies hachées ou en cache pendant une période limitée, généralement jusqu'à 30 jours, pour prévenir la fraude et assurer la sécurité, avant de les supprimer aussi.",
    link: {
      to: "https://app.receipt-one.com/delete-account",
      label: "Ce qui est supprimé et ce qui est conservé",
      external: true,
    },
  },
  {
    id: ACCOUNT_FAQ_IDS.accountant,
    q: "Mon comptable peut-il voir mes reçus?",
    a: "Oui. Invitez-le sous Mon comptable dans l'application Web\u00a0: il obtient un accès gratuit, en lecture seule, à vos rapports et photos de reçus, et peut télécharger des PDF, des CSV et un ZIP de reçus. Vous choisissez ce qu'il voit et pouvez révoquer l'accès en tout temps. L'invitation exige un essai ou un abonnement actif.",
    link: { to: "/fr/comptables", label: "Comment fonctionne l'accès comptable gratuit" },
  },
  {
    id: ACCOUNT_FAQ_IDS.quebec,
    q: "ReceiptOne fonctionne-t-il au Québec, avec la TPS et la TVQ?",
    a: "Oui. ReceiptOne lit la TPS et la TVQ sur vos reçus et les suit séparément. L'application Web, l'application mobile et le robot Telegram sont offerts en français. Si vous êtes inscrit aux deux taxes, la feuille de travail de TPS/TVH ajoute les lignes de TVQ du formulaire FPZ-500 de Revenu Québec. ReceiptOne ne produit pas la déclaration pour vous.",
    link: {
      to: "/fr/articles/$slug",
      slug: "taxes-de-vente-par-province-travailleurs-autonomes",
      label: "Lire le guide des taxes de vente par province",
    },
  },
  {
    id: ACCOUNT_FAQ_IDS.lostPhone,
    q: "Que deviennent mes reçus si je perds mon téléphone?",
    a: "Ils restent dans votre compte ReceiptOne, pas seulement sur votre téléphone. Vos reçus sont enregistrés dans le nuage\u00a0: connectez-vous sur un nouveau téléphone ou dans l'application Web pour les retrouver, avec vos trajets et vos rapports. Une exception\u00a0: un reçu ajouté hors ligne se synchronise au retour du réseau et pourrait être perdu avant.",
  },
];

/** Same groups and indexes as CATEGORIZED_FAQ in components/site/Faq.tsx. */
export const CATEGORIZED_FAQ_FR: { category: string; items: QA[] }[] = [
  {
    category: "Général",
    items: [
      faqItemsFR[0],
      faqItemsFR[4],
      faqItemsFR[5],
      faqItemsFR[6],
      faqItemsFR[18],
      faqItemsFR[19],
      faqItemsFR[21],
      faqItemsFR[23],
      faqItemsFR[27],
    ],
  },
  {
    category: "Impôts et ARC",
    items: [
      faqItemsFR[1],
      faqItemsFR[2],
      faqItemsFR[3],
      faqItemsFR[8],
      faqItemsFR[15],
      faqItemsFR[16],
      faqItemsFR[22],
      faqItemsFR[24],
      faqItemsFR[25],
      faqItemsFR[26],
      faqItemsFR[36],
      faqItemsFR[37],
    ],
  },
  {
    category: "Tarifs et forfaits",
    items: [faqItemsFR[7], faqItemsFR[32], faqItemsFR[31], faqItemsFR[33]],
  },
  {
    category: "Kilométrage et bureau à domicile",
    items: [
      faqItemsFR[9],
      faqItemsFR[20],
      faqItemsFR[17],
      faqItemsFR[10],
      faqItemsFR[11],
      faqItemsFR[12],
    ],
  },
  {
    category: "Intégrations",
    items: [faqItemsFR[28], faqItemsFR[29], faqItemsFR[30], faqItemsFR[13], faqItemsFR[14]],
  },
  {
    category: "Données et sécurité",
    items: [faqItemsFR[34], faqItemsFR[35], faqItemsFR[38]],
  },
];
