import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BulletList,
  DataTable,
  PrivacyDocument,
  Section,
  SubSection,
  type PrivacySectionMeta,
} from "@/components/site/legal/PrivacyDocument";
import type { SummaryItem } from "@/components/site/legal/shared";
import { FrenchPrecedenceNote } from "@/components/site/legal/FrenchPrecedenceNote";
import { pageSEO, breadcrumbJsonLd, regionHreflang } from "@/lib/seo";
import { openConsentSettings } from "@/lib/consent";

/**
 * French (fr-CA) translation of routes/privacy.tsx: the same sections,
 * numbering, lists, tables, links and "Last updated" date. Keep the two in
 * step -- any change to the English policy must be made here too, and vice
 * versa.
 */

/* ----------------------------- Section catalog ---------------------------- */

const SECTIONS: PrivacySectionMeta[] = [
  { number: "1", title: "Portée" },
  {
    number: "2",
    title: "Renseignements que nous recueillons",
    subsections: [
      { id: "2.1", title: "2.1 Renseignements que vous nous fournissez directement" },
      { id: "2.2", title: "2.2 Données relatives aux reçus, aux dépenses et à l’impôt" },
      { id: "2.3", title: "2.3 Renseignements de paiement" },
      { id: "2.4", title: "2.4 Renseignements recueillis automatiquement" },
      { id: "2.5", title: "2.5 Autorisations de l’appareil" },
      { id: "2.6", title: "2.6 Renseignements de localisation et localisation en arrière-plan" },
      {
        id: "2.7",
        title: "2.7 Catégories de renseignements personnels pour les résidents de la Californie",
        region: "us",
      },
      { id: "2.8", title: "2.8 Comptes de courriel connectés (Gmail et Outlook)" },
      { id: "2.9", title: "2.9 Paiements par téléphone et montre (accès aux notifications)" },
    ],
  },
  { number: "3", title: "Comment nous utilisons les renseignements personnels" },
  { number: "4", title: "Traitement automatisé et assisté par l’IA" },
  { number: "5", title: "Comment nous communiquons les renseignements personnels" },
  { number: "6", title: "Traitement international et transfrontalier" },
  { number: "7", title: "Conservation des données" },
  {
    number: "8",
    title: "Vos droits en matière de protection des renseignements personnels",
    subsections: [
      { id: "8.1", title: "8.1 Canada (LPRPDE et Loi 25 du Québec)", region: "ca" },
      { id: "8.2", title: "8.2 États-Unis (Californie et autres États)", region: "us" },
      { id: "8.3", title: "8.3 Comment présenter une demande" },
      { id: "8.4", title: "8.4 Vérification et appels" },
      { id: "8.5", title: "8.5 Suppression du compte" },
    ],
  },
  {
    number: "9",
    title: "Consentement",
    subsections: [
      { id: "9.1", title: "9.1 Consentement général" },
      {
        id: "9.2",
        title:
          "9.2 Consentement exprès pour les résidents du Québec et les renseignements sensibles",
        region: "ca",
      },
      { id: "9.3", title: "9.3 Retrait du consentement" },
    ],
  },
  { number: "10", title: "Mesures de sécurité" },
  { number: "11", title: "Protection des renseignements personnels des enfants" },
  { number: "12", title: "Modifications de la présente politique de confidentialité" },
  { number: "13", title: "Coordonnées" },
];

const PRIVACY_SUMMARY: SummaryItem[] = [
  {
    title: "Ce que nous recueillons",
    body: "Renseignements de compte, reçus et dépenses que vous téléversez, données extraites par ROC, relevés bancaires que vous téléversez, registres provenant des services bancaires, comptables ou de placement que vous choisissez de connecter, votre nom et votre adresse courriel dans Google Drive ou Dropbox si vous en connectez un, paiements par carte faits avec votre téléphone ou votre montre si vous activez cette fonction (sur Android, lus dans les notifications de vos applications de portefeuille), position de l’appareil pendant l’enregistrement d’un trajet, diagnostics d’appareil et d’utilisation, et métadonnées d’abonnement limitées provenant d’Apple et de Google.",
  },
  {
    title: "Localisation",
    body: "Recueillie uniquement pendant l’enregistrement d’un trajet, y compris en arrière-plan, et utilisée uniquement pour vos registres de kilométrage. Jamais vendue ni utilisée à des fins publicitaires.",
  },
  {
    title: "Utilisation",
    body: "Pour exploiter les Services, traiter les reçus par ROC et IA, produire des rapports, sécuriser les comptes et respecter la loi. Aucune vente de renseignements personnels.",
  },
  {
    title: "Traitement par l’IA",
    body: "Les fonctions de ROC et d’assistance par l’IA, qui reposent sur les services d’IA de Google, extraient et classent les données pour vous. Vous pouvez vérifier et corriger les résultats. À partir de la version 1.0.3, l’application mobile vous demande votre autorisation avant d’envoyer un reçu à ces services.",
  },
  {
    title: "Communication",
    body: "Limitée aux fournisseurs de services énumérés à la section 5 (hébergement, traitement par l’IA, cartographie, abonnements, courriel, messagerie), situés pour la plupart aux États-Unis, aux services que vous choisissez de connecter (Plaid, QuickBooks, Xero, FreshBooks, SnapTrade, Google Drive, Dropbox), aux adresses Web que vous ajoutez comme webhooks, à un comptable que vous invitez, ainsi qu’aux communications exigées par la loi ou à des fins de conformité.",
  },
  {
    title: "Suppression du compte",
    body: "Supprimez votre compte dans l’application (Profil → Modifier le profil → Supprimer le compte) ou sur le Web. Votre compte et ses données sont supprimés dans un délai de 7 jours. Les abonnements des magasins d’applications doivent être annulés séparément.",
  },
  {
    title: "Vos droits",
    body: "Accès, rectification, suppression, portabilité et droit de retirer votre consentement. Envoyez vos demandes à support@receipt-one.com.",
    region: "all",
  },
  {
    title: "Droits au Québec et en vertu de la LPRPDE",
    body: "Comprend la portabilité des données, le droit d’être informé des décisions automatisées et le droit de porter plainte auprès du CPVP ou de la CAI.",
    region: "ca",
  },
  {
    title: "Californie (CCPA/CPRA)",
    body: "Droit de savoir, de supprimer, de corriger et de limiter l’utilisation des renseignements personnels sensibles. Nous ne vendons ni ne partageons de renseignements à des fins de publicité comportementale intercontextuelle.",
    region: "us",
  },
  {
    title: "Conservation et sécurité",
    body: "Conservés seulement le temps nécessaire aux Services et au respect des obligations légales. Chiffrés en transit et au repos, avec contrôles d’accès.",
  },
  {
    title: "Nous joindre",
    body: "Responsable de la protection des renseignements personnels, Flutter Horizon : support@receipt-one.com ou le formulaire de contact à receipt-one.com/fr/contact.",
  },
];

export const Route = createFileRoute("/fr/privacy")({
  head: () => {
    const seo = pageSEO({
      path: "/fr/privacy",
      hreflang: regionHreflang("/privacy"),
      title: "Politique de confidentialité | ReceiptOne",
      description:
        "Découvrez comment ReceiptOne recueille, utilise, protège et gère les renseignements personnels des utilisateurs au Canada et aux États-Unis.",
      ogTitle: "Politique de confidentialité | ReceiptOne",
      ogDescription:
        "Comment ReceiptOne recueille, utilise, communique, conserve et protège les renseignements personnels des utilisateurs au Canada et aux États-Unis.",
    });
    return {
      meta: [...seo.meta, { property: "og:locale", content: "fr_CA" }],
      links: seo.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Accueil", path: "/fr" },
              { name: "Politique de confidentialité", path: "/fr/privacy" },
            ]),
          ),
        },
      ],
    };
  },
  component: FrenchPrivacyPage,
});

function FrenchPrivacyPage() {
  return (
    <PrivacyDocument
      lang="fr"
      storageKey="legal:privacy-fr"
      sections={SECTIONS}
      summary={PRIVACY_SUMMARY}
      header={
        <>
          <FrenchPrecedenceNote />
          <p className="text-sm font-medium text-muted-foreground">
            Dernière mise à jour : 31 décembre 2026
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-normal sm:text-5xl">
            ReceiptOne — Politique de confidentialité
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
            <p>
              La présente politique de confidentialité explique comment Flutter Horizon, une
              entreprise individuelle immatriculée en Colombie-Britannique (Canada), qui exploite le
              service ReceiptOne (« ReceiptOne », « nous », « notre » ou « nos »), recueille,
              utilise, communique, conserve et protège les renseignements personnels lorsque vous
              utilisez les applications mobiles ReceiptOne (iOS et Android), l’application Web
              ReceiptOne et les services connexes (collectivement, les « Services »).
            </p>
            <p>
              ReceiptOne est conçu pour les travailleurs autonomes, les entrepreneurs et les petites
              entreprises.
            </p>
            <p>
              La présente politique de confidentialité vise à respecter les lois applicables en
              matière de protection des renseignements personnels au Canada et aux États-Unis,
              notamment :
            </p>
            <BulletList
              items={[
                "La Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) (Canada, fédéral)",
                "La Loi 25 du Québec (modifiant la Loi sur la protection des renseignements personnels dans le secteur privé) (Québec, Canada)",
                "La California Consumer Privacy Act (CCPA), telle que modifiée par la California Privacy Rights Act (CPRA) (Californie, États-Unis)",
                "Les autres lois des États américains applicables en matière de protection des renseignements personnels (Colorado, Connecticut, Utah, Virginie et autres)",
              ]}
            />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            <strong className="text-foreground">
              Demandes et questions relatives à la protection des renseignements personnels :
            </strong>{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="mailto:support@receipt-one.com"
            >
              support@receipt-one.com
            </a>
          </p>
        </>
      }
    >
      <Section number="1" title="Portée">
        <p>
          La présente politique de confidentialité s’applique aux renseignements personnels
          recueillis par l’intermédiaire des Services, notamment lorsque vous :
        </p>
        <BulletList
          items={[
            "Créez un compte",
            "Téléversez des reçus, des factures ou d’autres documents",
            "Enregistrez ou saisissez des trajets (kilométrage)",
            "Utilisez les fonctions de rapports, d’analyse ou de configuration fiscale",
            "Communiquez avec le soutien",
            "Interagissez autrement avec les Services",
          ]}
        />
      </Section>

      <Section number="2" title="Renseignements que nous recueillons">
        <SubSection title="2.1 Renseignements que vous nous fournissez directement">
          <BulletList
            items={[
              "Nom",
              "Adresse courriel",
              "Identifiants de connexion au compte, ou le nom et l’adresse courriel communiqués par Apple ou Google lorsque vous choisissez « Se connecter avec Apple » ou « Se connecter avec Google »",
              "Renseignements de profil facultatifs, comme le genre (avec l’option « Je préfère ne pas répondre ») et une photo de profil",
              "Renseignements d’entreprise facultatifs pour l’état T2125 (Canada), comme votre numéro d’assurance sociale (NAS), le nom et l’adresse de l’entreprise, le numéro d’entreprise, le code d’activité économique et le revenu brut",
              "Renseignements sur l’état de l’abonnement et de la facturation reçus des plateformes de magasins d’applications (Apple App Store, Google Play Store)",
              "Préférences et paramètres de l’application",
              "Pays, province ou État, et autres données de configuration utiles à la logique fiscale et aux rapports",
              "Demandes de soutien et communications que vous nous envoyez",
              "Vos conversations avec l’assistant IA, dans l’application Web ou au moyen du robot Telegram",
            ]}
          />
        </SubSection>

        <SubSection title="2.2 Données relatives aux reçus, aux dépenses et à l’impôt">
          <p>
            Pour fournir les fonctions de suivi, d’organisation et de rapports des dépenses, nous
            pouvons recueillir et traiter :
          </p>
          <BulletList
            items={[
              "Les images de reçus et de documents que vous téléversez",
              "Les données extraites des reçus ou des documents par reconnaissance optique de caractères (ROC), comme le nom du commerçant, la date de l’opération, le montant, les taxes et la devise",
              "Les dépenses saisies manuellement et les notes connexes",
              "Les registres de kilométrage et de trajets, y compris les véhicules, les lieux enregistrés ainsi que les points de départ et d’arrivée des trajets, les adresses, la distance et un itinéraire simplifié",
              "La position précise pendant l’enregistrement d’un trajet (voir la section 2.6) : les points GPS détaillés enregistrés pendant un trajet restent sur votre appareil, et nous conservons les détails du trajet énumérés ci-dessus",
              "Les courriels contenant des reçus que vous ou vos expéditeurs transférez à votre adresse de reçus ReceiptOne personnelle, ainsi que leurs pièces jointes",
              "Les relevés bancaires ou de carte que vous téléversez (fichiers PDF, CSV, OFX, QFX ou QBO) et les opérations qui en sont extraites",
              "Les registres de placement aux fins de l’impôt canadien, si vous utilisez cette section : les opérations que vous saisissez ou que vous importez à partir d’un fichier exporté de votre courtier",
              "Si vous connectez un compte bancaire par l’intermédiaire de Plaid, un compte de courtage par l’intermédiaire de SnapTrade, ou votre comptabilité QuickBooks en ligne, Xero ou FreshBooks : les renseignements que nous recevons de ce service, énumérés à la section 5",
              "Si vous connectez Google Drive ou Dropbox : le nom et l’adresse courriel de votre compte auprès de ce service, et le dossier que vous choisissez pour les copies des fichiers de vos reçus (voir la section 5)",
              "Si vous activez les paiements par téléphone et montre dans l’application mobile\u00a0: les détails des paiements par carte que vous faites avec votre téléphone ou votre montre, énumérés à la section 2.9",
              "Les renseignements sur le bureau à domicile, comme la superficie, les pourcentages de répartition et les données de dépenses connexes",
              "Les formulaires, rapports ou documents fiscaux que vous téléversez ou produisez au moyen des Services",
            ]}
          />
          <p>
            <strong>Renseignements personnels sensibles :</strong> Les images de reçus, les
            registres de dépenses et les documents téléversés peuvent contenir des renseignements
            financiers et d’autres renseignements commerciaux sensibles. Nous traitons ces
            renseignements uniquement dans la mesure raisonnablement nécessaire pour fournir,
            sécuriser, maintenir et améliorer les Services, et aux autres fins décrites dans la
            présente politique de confidentialité.
          </p>
        </SubSection>

        <SubSection title="2.3 Renseignements de paiement">
          <p>
            ReceiptOne ne recueille ni ne conserve de numéros complets de cartes de paiement au
            moyen de l’application mobile. Si vous activez les paiements par téléphone et montre,
            l’application enregistre le nom de la carte et ses quatre derniers chiffres, tels que
            votre application de portefeuille les affiche (voir la section 2.9).
          </p>
          <p>
            Les paiements des abonnements mobiles sont traités par des plateformes tierces comme
            l’Apple App Store et le Google Play Store. Nous recevons de ces plateformes des
            métadonnées d’abonnement limitées, notamment :
          </p>
          <BulletList
            items={[
              "Le type de forfait",
              "L’état du renouvellement",
              "Le pays",
              "Les identifiants d’opération",
              "L’état de l’abonnement",
            ]}
          />
          <p>
            Si d’autres modes de facturation Web ou d’autres processeurs de paiement sont ajoutés à
            l’avenir, la présente politique de confidentialité sera mise à jour en conséquence.
          </p>
        </SubSection>

        <SubSection title="2.4 Renseignements recueillis automatiquement">
          <BulletList
            items={[
              "Type d’appareil, système d’exploitation et version de l’application",
              "Adresse IP et position approximative déduite de l’adresse IP",
              "Données d’utilisation, d’interaction et d’activité des fonctions",
              "Diagnostics et renseignements sur le rendement (comme le temps de démarrage de l’application, la latence du réseau et le modèle de l’appareil) recueillis au moyen de Firebase Performance Monitoring, et identifiants d’instance de l’application utilisés par Firebase Performance Monitoring et Remote Config",
              "Un jeton de notification, si votre version de l’application mobile peut afficher les alertes de dépenses sur votre téléphone : un identifiant de l’application sur votre appareil, créé par Firebase Cloud Messaging (Google) et, sur un iPhone ou un iPad, par le service Apple Push Notification. L’application peut en obtenir un auprès de ces services à chaque ouverture, même avant que vous vous connectiez sur un iPhone ou un iPad. Lorsque vous êtes connecté, nous le conservons avec l’identifiant de votre compte, votre plateforme (iOS ou Android), la version de l’application et la date à laquelle l’application l’a transmis pour la dernière fois, et nous l’utilisons uniquement pour envoyer des alertes de dépenses à votre appareil",
              "Rapports de plantage qu’Apple ou Google peuvent nous fournir par l’intermédiaire de leurs consoles pour développeurs (nous n’utilisons ni trousse SDK distincte de rapports de plantage ni trousses SDK publicitaires)",
              "Renseignements de sécurité et journaux nécessaires pour détecter les utilisations abusives, la fraude ou les erreurs de service",
            ]}
          />
          <p>
            <strong>
              Sur notre site Web (receipt-one.com) — témoins et technologies semblables :
            </strong>{" "}
            les témoins d’analyse et de campagne ne sont utilisés que si vous les acceptez dans
            notre bandeau sur les témoins. Tant que vous ne les avez pas acceptés, rien n’est
            transmis à Google Analytics. Vous pouvez modifier votre choix en tout temps au moyen du
            lien « Paramètres des témoins » dans le pied de page du site Web ou{" "}
            <button
              type="button"
              onClick={openConsentSettings}
              className="font-medium text-foreground underline underline-offset-4"
            >
              ici
            </button>
            . Les témoins de receipt-one.com peuvent être partagés avec app.receipt-one.com, notre
            application Web. Le site Web utilise :
          </p>
          <BulletList
            items={[
              "Un témoin interne essentiel nommé « ro_consent », qui conserve votre choix relatif aux témoins (« granted » [accepté] ou « denied » [refusé]), et son complément « ro_consent_v », qui conserve la version de l’avis sur les témoins auquel vous avez répondu, tous deux pendant 12 mois, afin que nous ne vous le redemandions pas à chaque visite.",
              "Un témoin interne nommé « ro_attr », placé uniquement après que vous avez choisi « Tout accepter » dans notre bandeau sur les témoins, si vous êtes arrivé par un lien comportant des paramètres de campagne publicitaire (comme utm_source, utm_campaign ou des identifiants de clic comme gclid), qui conserve ces paramètres, la page sur laquelle vous êtes arrivé et l’heure pendant 90 jours, afin que nous sachions quelle campagne a amené un visiteur et puissions la créditer si vous vous inscrivez. Si vous refusez par la suite, nous supprimons ce témoin.",
              "Des témoins de Google Analytics nommés « _ga » et « _ga_<ID> », placés uniquement après que vous avez accepté les témoins d’analyse. Google Analytics (Google LLC) reçoit votre adresse IP, des renseignements sur votre navigateur et votre appareil, les pages que vous consultez sur receipt-one.com et dans notre application Web, les boutons sur lesquels vous cliquez (comme les liens d’inscription ou vers les magasins d’applications) et le fait que vous vous inscrivez et de quelle façon, et nous l’utilisons pour mesurer les visites du site Web et de l’application Web. Ces témoins durent jusqu’à 2 ans; certains navigateurs réduisent cette durée. Si vous refusez par la suite, nous supprimons ces témoins et Google Analytics cesse la collecte.",
              "Google reCAPTCHA v3, par l’intermédiaire de Firebase App Check, lorsque vous utilisez notre formulaire de contact, pour le protéger contre les abus automatisés. reCAPTCHA recueille votre adresse IP, des renseignements sur votre navigateur et votre appareil ainsi que des signaux d’interaction, et peut placer des témoins de Google.",
              "Google Fonts, sur notre site Web et dans notre application Web. Les polices sont chargées à partir de Google avant tout choix relatif aux témoins. Google reçoit votre adresse IP et des renseignements sur votre navigateur, et aucun témoin n’est placé.",
              "Un témoin interne nommé « ro_referral », placé uniquement lorsque vous ouvrez un lien de parrainage (receipt-one.com/r/...), quel que soit votre choix dans notre bandeau sur les témoins. Il conserve le code de parrainage pendant 30 jours et sert uniquement à créditer le parrainage si vous vous inscrivez.",
              "Le stockage local de votre navigateur, pour mémoriser vos préférences d’interface, comme les sections de nos pages juridiques que vous avez développées. Ces renseignements restent sur votre appareil.",
            ]}
          />
          <p>
            <strong>Dans notre application Web (app.receipt-one.com) — PostHog :</strong> uniquement
            après que vous avez choisi « Tout accepter », ici ou dans l’application Web, nous
            utilisons PostHog (PostHog, Inc.) pour savoir comment l’application Web est utilisée et
            recevoir des rapports d’erreurs. PostHog reçoit un identifiant aléatoire ou, lorsque
            vous êtes connecté, l’identifiant de votre compte ReceiptOne; le type de page que vous
            ouvrez (par exemple, « reçus »), et non son adresse; les actions que vous effectuez,
            comme vous inscrire, ajouter un reçu ou exporter un rapport; votre navigateur, votre
            système d’exploitation et votre type d’appareil; ainsi que des détails techniques sur
            les erreurs et la version de l’application, après suppression des courriels, des liens
            et des nombres dans les messages d’erreur. PostHog ne reçoit ni le contenu de vos reçus,
            ni les montants, ni votre adresse courriel. Votre adresse IP sert à transmettre les
            données et n’est pas conservée avec elles. PostHog ne place aucun témoin dans votre
            navigateur et conserve les données aux États-Unis. Pour retirer votre consentement,
            choisissez « Essentiels seulement » dans l’application Web, sous Paramètres, «
            Paramètres des témoins », au moyen du lien « Paramètres des témoins » de ses pages de
            connexion et d’inscription, ou{" "}
            <button
              type="button"
              onClick={openConsentSettings}
              className="font-medium text-foreground underline underline-offset-4"
            >
              ici
            </button>
            ; l’application Web cesse alors de transmettre des données à PostHog.
          </p>
          <p>
            <strong>Dans notre application Web — stockage dans votre navigateur :</strong>{" "}
            l’application Web conserve aussi dans votre navigateur votre langue (12 mois), votre
            session, vos préférences d’affichage et une copie des données de votre compte, pour
            pouvoir fonctionner hors ligne. Cette copie est supprimée lorsque vous vous déconnectez,
            sauf les modifications qui ne sont pas encore enregistrées en ligne, qui peuvent rester
            dans votre navigateur jusqu’à votre prochaine connexion. Après que vous avez choisi «
            Tout accepter », elle conserve la campagne et la première page que vous avez ouverte
            jusqu’à la fermeture de l’onglet.
          </p>
        </SubSection>

        <SubSection title="2.5 Autorisations de l’appareil">
          <DataTable
            headers={["Autorisation", "Fin", "Peut-elle être révoquée?"]}
            rows={[
              [
                "Appareil photo",
                "Prendre des images de reçus ou de documents lorsque vous lancez une numérisation",
                "Oui",
              ],
              [
                "Photothèque / Stockage",
                "Sélectionner les fichiers ou les images que vous choisissez de téléverser",
                "Oui",
              ],
              [
                "Notifications",
                "Afficher des rappels et des alertes liés au service ainsi que l’état du suivi des trajets",
                "Oui",
              ],
              [
                "Accès aux notifications (Android seulement, facultatif)",
                "Repérer les paiements par carte dans les notifications de Google Wallet, des services Google Play et de Samsung Wallet, et les ajouter à votre file de vérification; les notifications des autres applications sont ignorées (voir la section 2.9)",
                "Oui",
              ],
              [
                "Localisation (pendant l’utilisation de l’application)",
                "Enregistrer un trajet que vous lancez et rechercher les adresses des trajets (voir la section 2.6)",
                "Oui",
              ],
              [
                "Localisation en arrière-plan (« Toujours autoriser » sur Android, « Toujours » sur iOS)",
                "Continuer d’enregistrer un trajet que vous avez lancé lorsque l’application est en arrière-plan ou fermée (voir la section 2.6)",
                "Oui",
              ],
              [
                "Activité physique / Mouvement",
                "Détecter le moment où vous commencez et cessez de conduire afin que les trajets automatiques commencent et se terminent d’eux-mêmes (les données d’activité restent sur votre appareil)",
                "Oui",
              ],
            ]}
          />
          <p>
            Vous pouvez révoquer les autorisations de l’appareil dans les paramètres de votre
            appareil. Dans ce cas, certaines fonctions pourraient être limitées ou non disponibles.
          </p>
          <p>
            Si vous refusez ou désactivez les notifications de l’application seulement dans les
            paramètres de votre appareil, les alertes de dépenses sont toujours envoyées à votre
            appareil, qui ne les affiche pas. Pour ne plus les y envoyer, désactivez les
            notifications sur votre téléphone dans les réglages des alertes de dépenses, dans
            l’application mobile ou l’application Web.
          </p>
        </SubSection>

        <SubSection title="2.6 Renseignements de localisation et localisation en arrière-plan">
          <p>
            L’application mobile ReceiptOne peut enregistrer un trajet d’affaires à l’aide de la
            position de votre appareil, afin que votre registre de kilométrage indique l’itinéraire
            et la distance parcourue.
          </p>
          <p>
            <strong>Ce que nous recueillons :</strong> pendant l’enregistrement d’un trajet,
            l’application recueille la position précise de votre appareil (latitude et longitude)
            avec l’heure de chaque relevé, et calcule à partir de celle-ci la distance du trajet.
            Nous conservons aussi les adresses de départ et d’arrivée ainsi que la note sur l’objet
            du trajet enregistrée avec celui-ci.
          </p>
          <p>
            <strong>Collecte en arrière-plan :</strong> Lorsque vous activez le suivi des trajets
            dans l’application mobile, nous recueillons la position de votre appareil en
            arrière-plan pour enregistrer vos trajets, soit en tout temps, soit selon l’horaire que
            vous choisissez. L’application affiche une notification sur votre appareil pendant
            l’enregistrement d’un trajet.
          </p>
          <p>
            <strong>Pourquoi nous la recueillons :</strong> uniquement pour créer vos registres de
            kilométrage, soit l’itinéraire, la distance et la date du trajet dans votre registre,
            ainsi que les données d’utilisation à des fins professionnelles et les rapports de
            kilométrage établis à partir de celui-ci.
          </p>
          <p>
            <strong>Ce que nous ne faisons pas :</strong> nous ne vendons pas les données de
            localisation, nous ne les utilisons pas à des fins publicitaires ni pour établir des
            profils publicitaires, et nous ne les communiquons pas à des courtiers en données. Elles
            ne sont communiquées qu’aux fournisseurs de services qui les stockent et calculent les
            itinéraires et les distances pour notre compte (Google Cloud / Firebase et Google Maps
            Platform; voir la section 5).
          </p>
          <p>
            <strong>Comment la désactiver :</strong> Vous pouvez suspendre ou désactiver le suivi
            des trajets en tout temps dans les paramètres de trajet de l’application, et vous pouvez
            retirer l’autorisation de localisation en tout temps dans les paramètres de votre
            appareil. Lorsque le suivi des trajets est désactivé ou suspendu, nous ne recueillons
            pas de données de localisation pour les trajets. Pour mettre fin complètement à la
            collecte en arrière-plan, modifiez l’autorisation de localisation de ReceiptOne dans les
            paramètres de votre appareil (Android : Paramètres → Applications → ReceiptOne →
            Autorisations → Position; iOS : Réglages → ReceiptOne → Position) pour choisir «
            Autoriser seulement pendant l’utilisation de l’application », « Lorsque l’app est active
            » ou « Ne pas autoriser ». Vous pouvez toujours saisir des trajets manuellement en
            tapant les adresses de départ et d’arrivée.
          </p>
          <p>
            <strong>Durée de conservation :</strong> les données de localisation enregistrées pour
            un trajet sont conservées avec ce trajet jusqu’à ce que vous supprimiez le trajet ou
            votre compte, sous réserve des règles de conservation de la section 7.
          </p>
        </SubSection>

        <SubSection title="2.7 Catégories de renseignements personnels pour les résidents de la Californie">
          <p>
            Aux fins de la CCPA/CPRA, nous pouvons recueillir les catégories de renseignements
            personnels suivantes :
          </p>
          <DataTable
            headers={["Catégorie", "Exemples"]}
            rows={[
              [
                "Identifiants",
                "Nom, adresse courriel, identifiants de compte, identifiants liés à l’appareil",
              ],
              ["Dossiers clients", "État de l’abonnement, historique du service"],
              [
                "Renseignements commerciaux",
                "Métadonnées des opérations, détails du forfait d’abonnement",
              ],
              [
                "Activité Internet",
                "Utilisation de l’application, diagnostics, données d’interaction",
              ],
              ["Géolocalisation approximative", "Déduite de l’adresse IP"],
              [
                "Renseignements personnels sensibles",
                "Renseignements financiers ou liés aux dépenses contenus dans les reçus, les rapports, les documents téléversés, les paiements par carte ajoutés à partir de votre téléphone ou de votre montre et les registres bancaires ou de placement que vous téléversez ou importez; géolocalisation précise enregistrée pendant l’enregistrement d’un trajet que vous avez lancé; numéro d’assurance sociale (seulement si vous le saisissez)",
              ],
            ]}
          />
          <p>
            Nous n’utilisons pas les renseignements personnels sensibles pour inférer des
            caractéristiques sur des personnes. Nous les utilisons uniquement à des fins limitées
            raisonnablement nécessaires pour fournir les Services, assurer la sécurité, détecter les
            erreurs ou la fraude, respecter la loi et accomplir d’autres fins commerciales permises.
          </p>
        </SubSection>

        <SubSection title="2.8 Comptes de courriel connectés (Gmail et Outlook)">
          <p>
            La connexion d’un compte de courriel est facultative. Si vous connectez un compte Gmail
            ou, lorsqu’il est offert, un compte Outlook, ReceiptOne y obtient un accès en lecture
            seule. Nous ne pouvons ni envoyer, ni modifier, ni supprimer vos courriels.
          </p>
          <p>
            <strong>Ce que nous lisons :</strong> seulement les courriels de la période que vous
            choisissez, et uniquement pour trouver des reçus et des factures.
          </p>
          <p>
            <strong>Ce que nous conservons :</strong> d’un compte de courriel connecté, nous
            conservons les éléments ci-dessous, chacun pendant la durée indiquée.
          </p>
          <BulletList
            items={[
              "Les reçus et les factures trouvés. Chaque document (une pièce jointe, ou le texte du courriel enregistré en PDF) est placé dans votre file de vérification avec les renseignements et le texte qui y ont été lus, son nom de fichier, ainsi que l’expéditeur, l’objet et la date du courriel. Il y reste jusqu’à ce que vous l’enregistriez comme reçu ou le supprimiez; un reçu que vous enregistrez reste dans votre compte jusqu’à ce que vous le supprimiez.",
              "Une copie complète de chaque courriel que nos filtres retiennent comme reçu possible, qu’il s’avère être un reçu ou non. Pendant 7 jours, la copie peut être relue à votre demande. Un nettoyage exécuté une fois par jour la supprime ensuite : elle disparaît donc de 7 à 8 jours après que le courriel a été retenu, ou dès que vous déconnectez le compte de courriel. Un courriel de plus de 25 Mo, ou un courriel déjà vu, n’est ni copié, ni lu, ni inscrit au journal; seuls la trace technique et l’enregistrement « déjà vu », décrits ci-dessous, sont conservés à son sujet.",
              "Une entrée de journal pour chaque courriel retenu : le nom et l’adresse de l’expéditeur (pour un message transféré, aussi ceux de l’expéditeur d’origine), l’objet, la date, la taille du courriel, les noms, les types et les tailles de ses pièces jointes, l’adresse de votre compte de courriel, l’identifiant du message, le résultat de la vérification de l’authenticité de l’expéditeur, le pointage du filtre, le verdict du modèle d’IA et ce qu’il est advenu du courriel. Si le courriel est jugé ne pas être un reçu (ou répète un message déjà traité, ou ne contient aucun document que nous pouvons lire), l’entrée de journal est supprimée 7 jours après cette décision. Dans tous les autres cas (un reçu a été trouvé, ou le courriel n’a pas pu être lu ou a été refusé : par exemple une erreur de traitement, un espace de stockage plein, un expéditeur que vous avez bloqué ou un échec de la vérification de l’expéditeur), l’entrée de journal est conservée jusqu’à 90 jours à compter du jour où le courriel a été retenu.",
              "Une trace technique de chaque message retenu, sans expéditeur, ni objet, ni texte : la date du message, le pointage du filtre et le nom des règles de filtrage qu’il a déclenchées, le résultat, votre réponse si vous nous indiquez qu’un document est ou n’est pas un reçu et, tant qu’un message attend son tour d’être lu ou n’a pas pu être récupéré, l’identifiant que lui donne votre service de courriel. Conservée 90 jours, ou jusqu’à ce que vous déconnectiez le compte de courriel.",
              "Un enregistrement « déjà vu », pour qu’un même message ne soit pas lu deux fois, y compris s’il nous parvient aussi par votre adresse de reçus ReceiptOne. Il ne contient ni expéditeur, ni objet, ni texte : seulement des empreintes (des codes à sens unique, qui ne permettent pas de retrouver l’original) calculées à partir de l’identifiant du message et à partir de l’adresse de son expéditeur, de son objet et de sa date, ainsi que le moment où l’enregistrement a été créé. Conservé 775 jours (environ 25 mois).",
              "Un relevé de chaque analyse : le moment où elle a eu lieu, la façon dont elle s’est terminée et le nombre de courriels examinés, écartés, retenus et reconnus comme reçus. Conservé 90 jours, ou jusqu’à ce que vous déconnectiez le compte de courriel.",
              "Tant que le compte de courriel est connecté : son adresse, vos paramètres pour ce compte, le total cumulé des courriels examinés, retenus et trouvés, l’endroit où la prochaine analyse reprendra et, pour le jour de sa dernière analyse, le nombre de courriels retenus par domaine d’expéditeur, le domaine n’étant conservé que sous forme d’empreinte.",
              "Les règles d’expéditeur que vous créez (une adresse ou un domaine à bloquer ou à toujours importer), jusqu’à ce que vous les supprimiez, et une note indiquant que votre compte a connecté un compte de courriel, avec la date, jusqu’à la suppression de votre compte.",
            ]}
          />
          <p>
            Les courriels que les filtres écartent ne sont pas enregistrés : nous n’en notons ni
            l’expéditeur, ni l’objet, ni le texte, ni l’identifiant, et nous ne faisons que les
            compter dans les totaux de l’analyse. La suppression à la fin d’une durée indiquée
            ci-dessus est automatique, mais pas instantanée : elle est habituellement terminée dans
            la journée qui suit la fin de cette durée. La suppression de votre compte ReceiptOne
            supprime tout ce qui est énuméré ci-dessus (section 8.5); les compteurs qui appliquent
            nos limites quotidiennes de courriels lus pour votre compte ne contiennent que des
            nombres et sont conservés comme le décrit cette section.
          </p>
          <p>
            <strong>Comment c’est traité :</strong> des filtres automatisés et un modèle d’IA
            hébergé sur Google Cloud (voir les sections 4 et 5) déterminent si un courriel est un
            reçu et en lisent les champs. Rien de votre compte de courriel n’est vendu, utilisé pour
            la publicité ou utilisé pour entraîner des modèles d’IA.
          </p>
          <p>
            <strong>Webhooks :</strong> si vous ajoutez un webhook dans l’application Web, les
            documents trouvés dans votre compte de courriel font partie de ceux qu’il peut envoyer à
            l’adresse Web que vous entrez (voir « Webhooks » à la section 5). L’adresse de
            l’expéditeur, l’identifiant du message et l’adresse de votre compte de courriel ne sont
            envoyés que si vous activez cette option pour le webhook. Si vous activez les liens des
            fichiers et qu’un reçu était le texte d’un courriel, le fichier montre aussi ce texte et
            son expéditeur.
          </p>
          <p>
            <strong>Synchronisation infonuagique :</strong> si vous connectez Google Drive ou
            Dropbox, les reçus trouvés dans votre compte de courriel font partie de ceux qui sont
            copiés dans votre dossier, une fois que vous les avez enregistrés (voir «
            Synchronisation infonuagique » à la section 5). Si un reçu était le texte d’un courriel,
            la copie montre aussi ce texte ainsi que l’objet, l’expéditeur et la date du courriel.
          </p>
          <p>
            <strong>Alertes de dépenses :</strong> les reçus trouvés dans votre compte de courriel
            sont vérifiés comme les autres. Une alerte au sujet de l’un d’eux que nous envoyons sur
            votre téléphone, par courriel ou par Telegram indique seulement de quel type d’alerte il
            s’agit, sans le commerçant, le montant ni la date. Vous ne voyez les détails que dans
            ReceiptOne.
          </p>
          <p>
            <strong>Clés d’accès :</strong> les clés qui nous permettent de lire votre compte de
            courriel sont conservées chiffrées sur nos serveurs et n’atteignent jamais votre
            navigateur ni votre téléphone.
          </p>
          <p>
            <strong>Déconnexion :</strong> vous pouvez déconnecter un compte de courriel en tout
            temps dans l’application Web ReceiptOne. ReceiptOne cesse alors de le lire et supprime
            ses clés d’accès, son adresse et ses paramètres, les copies de courriels qui en
            proviennent et qui sont encore conservées, les traces techniques de ses messages et les
            relevés de ses analyses. Les reçus déjà trouvés restent dans votre compte. Les entrées
            de journal et les enregistrements « déjà vu » décrits ci-dessus ne sont pas supprimés à
            la déconnexion : ils le sont à la fin de leur durée de conservation, ou lorsque vous
            supprimez votre compte. Vos règles d’expéditeur restent jusqu’à ce que vous les
            supprimiez. Vous pouvez aussi retirer l’autorisation de ReceiptOne dans votre compte
            Google ou Microsoft.
          </p>
          <p>
            L’utilisation par ReceiptOne des informations reçues des API Google, et leur transfert à
            toute autre application, respectent la{" "}
            <a
              className="underline underline-offset-4"
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noreferrer"
            >
              politique relative aux données utilisateur des services API Google
            </a>
            , y compris les exigences d’utilisation limitée.
          </p>
        </SubSection>

        <SubSection title="2.9 Paiements par téléphone et montre (accès aux notifications)">
          <p>
            Cette fonction est facultative, et rien n’est recueilli tant que vous ne l’activez pas.
            Si votre version de l’application mobile l’offre, l’application peut ajouter à votre
            file de vérification («&nbsp;À vérifier&nbsp;») les paiements par carte que vous faites
            avec votre téléphone ou votre montre. Vous y vérifiez chaque paiement, puis vous
            l’enregistrez comme reçu ou le supprimez.
          </p>
          <p>
            <strong>Sur Android — ce que nous lisons&nbsp;:</strong> l’application a besoin de
            l’autorisation «&nbsp;Accès aux notifications&nbsp;» d’Android. Lorsque vous activez la
            fonction dans l’application, celle-ci explique d’abord ce qu’elle lit et vous demande
            d’accepter; vous autorisez ensuite l’accès dans les paramètres d’Android. La fonction
            agit ensuite même lorsque l’application est fermée. Android donne cet accès pour les
            notifications de toutes vos applications, mais ReceiptOne regarde de quelle application
            vient une notification avant d’en lire le contenu. Il ne lit que celles de Google
            Wallet, des services Google Play (qui peuvent aussi afficher des paiements Google
            Wallet), de Samsung Wallet et du module Samsung Wallet pour les montres Galaxy. Il
            ignore les notifications de toutes les autres applications, comme vos messages et vos
            courriels, sans lire, conserver ni transmettre leur contenu. L’autorisation d’Android
            vaut pour l’application sur ce téléphone; elle s’applique donc aussi à tout autre compte
            ReceiptOne qui s’y connecte, tant qu’elle n’est pas retirée.
          </p>
          <p>
            <strong>Quelles notifications sont conservées&nbsp;:</strong> parmi celles de ces quatre
            applications, ReceiptOne ne conserve une notification que si son texte contient un
            nombre écrit comme un montant avec des cents (par exemple, 12,50) et ne ressemble pas à
            un remboursement ou à une récompense. Une autre notification de ces applications qui
            contient un tel nombre, et pas seulement un paiement par carte, peut donc aussi être
            enregistrée; vous pouvez la supprimer dans votre file de vérification. Chaque fois
            qu’Android connecte l’application à vos notifications, l’application vérifie aussi
            celles de ces quatre applications qui datent des 30 dernières minutes et qui sont encore
            affichées sur votre téléphone.
          </p>
          <p>
            <strong>Sur un iPhone&nbsp;:</strong> ReceiptOne ne lit pas vos notifications et n’a
            accès ni à Apple Pay ni à l’app Portefeuille d’Apple (Apple Wallet). L’application vous
            montre comment créer une automatisation dans l’app Raccourcis d’Apple. Si vous la créez,
            elle transmet à ReceiptOne le commerçant, le montant et le nom de la carte pour les
            paiements faits avec les cartes que vous choisissez.
          </p>
          <p>
            <strong>Ce que nous enregistrons pour chaque paiement&nbsp;:</strong>
          </p>
          <BulletList
            items={[
              "Le nom du commerçant, le montant, la devise, ainsi que la date et l’heure du paiement",
              "Le nom de la carte et ses quatre derniers chiffres, tels que votre application de portefeuille les affiche (par exemple, «\u00a0Visa ••1234\u00a0»), et le portefeuille utilisé (Google Wallet, Samsung Wallet ou Apple Wallet)",
              "Sur Android, le titre et le texte de la notification",
              "Des identifiants techniques, pour qu’un même paiement ne soit pas ajouté deux fois",
            ]}
          />
          <p>
            Au moyen de cette fonction, nous ne demandons ni le numéro complet de votre carte, ni sa
            date d’expiration ou son code de sécurité, ni votre NIP, ni vos identifiants de
            connexion bancaires, et les notifications de portefeuille ne les montrent normalement
            pas. Nous ne lisons pas l’historique des paiements conservé dans votre application de
            portefeuille. Si vous autorisez les notifications, l’application en affiche une pour
            chaque paiement qu’elle ajoute, avec les détails du paiement.
          </p>
          <p>
            <strong>Pourquoi nous recueillons ces renseignements&nbsp;:</strong> pour préparer un
            reçu à partir du paiement, et pour rapprocher celui-ci d’une numérisation, d’un courriel
            ou d’un reçu enregistré qui montre le même montant, la même devise et le même jour, afin
            qu’un achat ne soit pas compté deux fois. Le texte de la notification est conservé avec
            le paiement pendant que celui-ci attend votre vérification. Nous ne vendons pas ces
            renseignements et ne les utilisons pas à des fins publicitaires.
          </p>
          <p>
            <strong>Qui reçoit ces renseignements&nbsp;:</strong> pendant qu’un paiement attend dans
            votre file de vérification, il est conservé auprès de Google Cloud / Firebase, qui
            héberge ReceiptOne (voir la section 5), et n’est pas envoyé à des services d’IA. Si vous
            avez ajouté un webhook qui signale ce qui arrive dans votre file de vérification, il
            envoie à votre adresse Web le commerçant, le montant, la devise et la date du paiement,
            avec les autres renseignements énumérés sous «&nbsp;Webhooks&nbsp;» à la section 5
            (comme le moment de l’ajout et l’adresse courriel de votre compte), mais ni le nom ni
            les quatre derniers chiffres de la carte, ni le nom du portefeuille, ni le texte de la
            notification. Une fois que vous l’avez enregistré, le paiement est un reçu comme les
            autres, et les sections 4 et 5 s’y appliquent.
          </p>
          <p>
            <strong>Durée de conservation&nbsp;:</strong> les renseignements restent sur votre
            téléphone jusqu’à ce que l’application puisse les ajouter à votre compte; sur un iPhone,
            ils peuvent entre-temps être inclus dans la sauvegarde du téléphone. Si votre essai ou
            votre abonnement a pris fin, l’application continue de garder les nouveaux paiements sur
            votre téléphone (au plus les 200 plus récents) et les ajoute si votre accès est rétabli,
            jusqu’à ce que vous désactiviez la fonction. Le paiement reste ensuite dans votre file
            de vérification, sans limite de temps, jusqu’à ce que vous l’enregistriez ou le
            supprimiez, qu’il soit rapproché d’une numérisation ou d’un courriel qui montre le même
            montant, la même devise et le même jour, ou que votre compte soit supprimé. Lorsque vous
            l’enregistrez, le reçu garde le commerçant, le montant, la devise, la date,
            «&nbsp;Carte&nbsp;» comme mode de paiement et un identifiant technique formé à partir
            des détails du paiement; le nom et les quatre derniers chiffres de la carte, l’heure
            exacte, le nom du portefeuille et le texte de la notification sont supprimés. Ce qu’un
            webhook a envoyé reste 30 jours dans son journal de livraison (section 7). L’application
            garde aussi sur votre téléphone des identifiants techniques des paiements récents, sans
            leurs détails, pour ne pas ajouter le même paiement de nouveau.
          </p>
          <p>
            <strong>Comment désactiver la fonction et supprimer ces renseignements&nbsp;:</strong>{" "}
            sur Android, ouvrez Profil → Paiements par téléphone et montre → Désactiver dans
            l’application, ce qui ouvre les paramètres d’Android, et désactivez-y l’accès de
            ReceiptOne aux notifications. Sur un iPhone, désactivez ou supprimez l’automatisation
            dans l’app Raccourcis. Les nouveaux paiements ne sont alors plus recueillis; ceux qui se
            trouvent déjà sur votre téléphone ou dans votre file de vérification restent dans la
            file jusqu’à ce que vous les enregistriez ou les supprimiez. La suppression de votre
            compte les supprime aussi (section 8.5), et la désinstallation de l’application de votre
            téléphone supprime les paiements qui y attendent encore.
          </p>
        </SubSection>
      </Section>

      <Section number="3" title="Comment nous utilisons les renseignements personnels">
        <p>Nous utilisons les renseignements personnels aux fins suivantes :</p>
        <BulletList
          items={[
            "Créer, administrer et sécuriser votre compte",
            "Fournir, exploiter, maintenir et améliorer les Services",
            "Traiter les images de reçus et les documents au moyen de la ROC et d’outils assistés par l’IA",
            "Organiser, classer et résumer les dépenses et les registres fiscaux",
            "Produire des rapports, des exportations et les résultats que vous demandez",
            "Ajouter à votre file de vérification les paiements par carte que vous faites avec votre téléphone ou votre montre, si vous activez cette fonction (voir la section 2.9)",
            "Vérifier vos reçus pour y repérer les doublons possibles, les montants manquants, les hausses de prix et les éléments en attente, et vous envoyer des alertes de dépenses à leur sujet dans les Services, sur votre téléphone, par courriel ou par Telegram",
            "Synchroniser les données entre les appareils et les plateformes prises en charge",
            "Envoyer vos reçus aux services bancaires, comptables et de placement que vous choisissez de connecter, et importer des registres à partir de ces services",
            "Copier les fichiers de vos reçus dans le dossier Google Drive ou Dropbox que vous choisissez",
            "Envoyer les données de vos reçus aux adresses Web que vous ajoutez comme webhooks",
            "Communiquer avec vous au sujet des avis liés au service, du soutien, des mises à jour et des questions de sécurité",
            "Détecter, examiner et prévenir la fraude, les abus, les incidents de sécurité ou les problèmes techniques, ou y répondre",
            "Respecter nos obligations légales, faire respecter nos ententes et protéger les droits, la sécurité et les biens",
          ]}
        />
        <p>
          Lorsque la loi le permet, nous pouvons aussi utiliser des renseignements dépersonnalisés
          ou agrégés à des fins d’analyse, de recherche, d’amélioration du service et d’exploitation
          de l’entreprise.
        </p>
        <p>
          <strong>Important :</strong> ReceiptOne fournit uniquement des outils d’organisation et
          d’information et ne fournit aucun conseil juridique, comptable, fiscal ou financier.
        </p>
      </Section>

      <Section number="4" title="Traitement automatisé et assisté par l’IA">
        <p>ReceiptOne utilise des outils automatisés et un traitement assisté par l’IA pour :</p>
        <BulletList
          items={[
            "Extraire des données structurées des images de reçus et de documents",
            "Suggérer des catégories de commerçants ou de dépenses",
            "Appliquer des règles de logique fiscale propres à chaque pays et fournir une aide au calcul",
            "Faciliter la reconnaissance, la normalisation et l’organisation du contenu téléversé",
            "Répondre aux questions que vous posez à l’assistant IA",
            "Classer les demandes de soutien par sujet, afin que la bonne personne y réponde",
          ]}
        />
        <p>
          <strong>Qui effectue le traitement par l’IA :</strong> Google, pour notre compte, avec ses
          modèles Gemini (Vertex AI) et son API Cloud Vision. La section 5 précise ce que chacun de
          ces deux services reçoit. Google n’utilise pas ce contenu pour entraîner ses modèles d’IA.
        </p>
        <p>
          <strong>Votre autorisation dans l’application mobile :</strong> à partir de la version
          1.0.3, l’application mobile ReceiptOne vous demande votre autorisation avant d’envoyer un
          premier reçu ou un premier relevé bancaire PDF aux services d’IA de Google. Vous pouvez la
          retirer en tout temps dans les Paramètres de l’application, sous « Lecture des reçus par
          l’IA » : l’application cesse alors d’envoyer vos reçus et vos relevés à ces services. Les
          reçus par courriel, un compte de courriel connecté et le robot Telegram se suspendent ou
          se déconnectent sur leur propre page, et ce réglage ne touche pas l’application Web. Vous
          pouvez toujours ajouter des reçus à la main. Quel que soit ce réglage, les services d’IA
          de Google reçoivent le nom d’un commerçant encore inconnu de ReceiptOne, avec votre pays,
          pour trouver la catégorie et le logo de ce commerçant, ainsi que vos demandes de soutien,
          pour les classer par sujet.
        </p>
        <p>
          <strong>Limites du traitement par l’IA :</strong>
        </p>
        <BulletList
          items={[
            "Ces traitements ne prennent pas de décisions juridiques, de crédit, d’emploi, d’assurance ou d’autres décisions d’importance similaire concernant des personnes",
            "Les utilisateurs peuvent en tout temps vérifier, modifier, remplacer ou supprimer les registres qui en résultent dans les Services",
            "Les suggestions de l’IA sont fournies à titre informatif seulement et ne doivent pas être considérées comme des conseils fiscaux ou financiers définitifs",
          ]}
        />
      </Section>

      <Section number="5" title="Comment nous communiquons les renseignements personnels">
        <p>
          <strong>
            Nous ne vendons pas de renseignements personnels. Nous ne partageons pas de
            renseignements personnels à des fins de publicité comportementale intercontextuelle.
          </strong>
        </p>
        <p>
          Nous pouvons communiquer des renseignements personnels aux catégories de destinataires
          suivantes à des fins commerciales ou opérationnelles :
        </p>
        <BulletList
          items={[
            "Fournisseurs d’hébergement infonuagique et d’infrastructure",
            "Fournisseurs de services d’authentification, de stockage, de base de données, de messagerie et de plateforme",
            "Fournisseurs de services de ROC, d’analyse de documents et d’IA",
            "Fournisseurs de services de journalisation, de diagnostic et de rapports de plantage",
            "Fournisseurs de services de cartographie et de recherche d’adresses",
            "Fournisseurs de services de gestion des abonnements et plateformes de magasins d’applications",
            "Fournisseurs de services de courriel, de messagerie et de communication avec la clientèle",
            "Services bancaires, comptables, de placement et de stockage infonuagique que vous choisissez de connecter à votre compte (voir « Services que vous choisissez de connecter » ci-dessous)",
            "Adresses Web que vous ajoutez comme webhooks (voir « Webhooks » ci-dessous)",
            "Un comptable ou un teneur de livres que vous invitez à accéder à votre compte, pour les données auxquelles vous choisissez de lui donner accès (vous pouvez révoquer cet accès en tout temps)",
            "Conseillers professionnels, vérificateurs, assureurs et fournisseurs de services de conformité juridique, lorsque cela est raisonnablement nécessaire",
            "Autorités gouvernementales, tribunaux, organismes de réglementation, forces de l’ordre ou autres tiers, lorsque la loi ou une procédure judiciaire l’exige",
          ]}
        />
        <h3 className="font-display text-lg font-semibold text-foreground">
          Fournisseurs de services (sous-traitants) auxquels nous faisons appel
        </h3>
        <p>
          Les fournisseurs de services suivants traitent des renseignements personnels pour notre
          compte. Chacun ne reçoit que les renseignements nécessaires à sa fonction. La plupart
          d’entre eux traitent les renseignements à l’extérieur du Canada, principalement aux
          États-Unis.
        </p>
        <DataTable
          headers={["Fournisseur", "Renseignements reçus", "Fin", "Lieu de traitement"]}
          rows={[
            [
              "Google Cloud / Firebase (Google LLC) : Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging, Remote Config, Performance Monitoring",
              "Renseignements de compte (nom, courriel, identifiants de connexion), reçus et documents téléversés, registres de dépenses, de kilométrage, de localisation des trajets et de bureau à domicile, paiements par carte ajoutés à partir de votre téléphone ou de votre montre (voir la section 2.9), demandes de soutien, identifiants d’instance de l’application, jetons de notification et alertes de dépenses envoyées à votre téléphone (leur texte peut nommer le commerçant et les montants), données de rendement de l’application et journaux de service",
              "Hébergement, connexion, stockage de la base de données et des fichiers, traitement côté serveur, alertes sur votre téléphone, configuration de l’application, surveillance du rendement et journalisation",
              "États-Unis — à l’extérieur du Canada. Cloud Firestore : multirégion nam5 (Iowa et Caroline du Sud). Cloud Functions : us-central1 (Iowa). Cloud Storage : États-Unis. Cloud Messaging : infrastructure mondiale de Google, possiblement dans d’autres pays.",
            ],
            [
              "Google Vertex AI — Gemini (Google LLC)",
              "Images et PDF de reçus, le texte qui en est extrait et les noms de vos propres catégories; courriels reçus à votre adresse de reçus ReceiptOne et courriels que nos filtres retiennent dans un compte de courriel que vous avez connecté, avec leur expéditeur, leur objet, leur texte et leurs pièces jointes; relevés bancaires PDF que vous téléversez; pour l’assistant IA, vos questions et ses réponses précédentes dans la conversation, qui peuvent contenir des renseignements tirés de vos registres, comme des montants, des noms de commerçants, des catégories et des totaux de kilométrage; l’objet, la catégorie et le message de vos demandes de soutien, y compris les messages envoyés au moyen de notre formulaire de contact; et le nom d’un commerçant encore inconnu de ReceiptOne, avec votre pays",
              "Reconnaissance des reçus et extraction des données, vérification qu’un courriel est bien un reçu, lecture des relevés bancaires PDF, suggestions de catégories, assistant IA, classement des demandes de soutien par sujet, et recherche de la catégorie et du site Web d’un commerçant (pour son logo)",
              "Point de terminaison mondial de Google, qui peut acheminer les requêtes vers n’importe quelle région Google, y compris les États-Unis — à l’extérieur du Canada",
            ],
            [
              "Google Cloud Vision API (Google LLC)",
              "Images de reçus et documents PDF provenant de l’application mobile ou Web, des courriels qui arrivent à votre adresse de reçus ReceiptOne ou que nos filtres retiennent dans un compte de courriel que vous avez connecté, et du robot Telegram",
              "Extraction du texte (ROC) des images de reçus et des documents PDF",
              "Point de terminaison mondial de Google, qui peut acheminer les requêtes vers n’importe quelle région Google, y compris les États-Unis — à l’extérieur du Canada",
            ],
            [
              "Google Maps Platform (Google LLC)",
              "Adresses et recherches de lieux que vous saisissez, points de départ et d’arrivée des trajets et itinéraire affiché sur la carte d’un trajet, votre adresse IP. Le composant Google Maps de l’application mobile peut aussi recueillir des diagnostics, des données de rendement et d’utilisation de la carte, et un identifiant de l’appareil.",
              "Recherche et saisie semi-automatique d’adresses, conversion des coordonnées des trajets en adresses, cartes de vos trajets, et calcul des itinéraires et des distances pour les trajets",
              "États-Unis et autres emplacements de Google — à l’extérieur du Canada",
            ],
            [
              "Se connecter avec Apple (Apple Inc.) et Connexion Google (Google LLC) — uniquement si vous choisissez l’une de ces options",
              "La demande de connexion; Apple ou Google nous communique votre nom et votre adresse courriel",
              "Connexion, lorsque vous choisissez l’une de ces options",
              "Systèmes d’Apple et de Google — possiblement à l’extérieur du Canada",
            ],
            [
              "Service Apple Push Notification (Apple Inc.) — uniquement si vous utilisez l’application mobile sur un iPhone ou un iPad",
              "Le jeton de notification de votre iPhone ou iPad et les alertes de dépenses qui lui sont envoyées : leur texte, qui peut nommer le commerçant et les montants, et les identifiants qui permettent d’ouvrir l’alerte dans l’application",
              "Livraison des alertes de dépenses à votre iPhone ou iPad",
              "Systèmes d’Apple — possiblement à l’extérieur du Canada",
            ],
            [
              "RevenueCat, Inc.",
              "Votre identifiant de compte, les identifiants d’opération des magasins d’applications, le forfait, l’état du renouvellement et de l’abonnement, et le pays. Le composant RevenueCat de l’application mobile envoie aussi la marque et le modèle de l’appareil, la version du système d’exploitation et celle de l’application, les paramètres de langue de l’appareil, et un identifiant de l’installation de l’application sur l’appareil (sur un iPhone ou un iPad, aussi identifierForVendor).",
              "Gestion des abonnements et de l’accès aux fonctions payantes",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Mailgun Technologies, Inc. — uniquement si des courriels sont envoyés à votre adresse de reçus ReceiptOne personnelle",
              "Les courriels envoyés à cette adresse, avec leurs pièces jointes et les renseignements sur l’expéditeur",
              "Réception des courriels contenant des reçus envoyés à votre adresse de reçus ReceiptOne personnelle",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Telegram (Telegram Messenger Inc.) — uniquement si vous connectez le robot ReceiptOne",
              "Vos identifiants d’utilisateur et de conversation Telegram, les photos de reçus, fichiers et messages que vous envoyez au robot, nos réponses et les alertes de dépenses que nous vous envoyons, dont le texte peut nommer le commerçant et les montants",
              "Réception de reçus et de messages de soutien, et envoi d’alertes de dépenses, par Telegram",
              "Centres de données de Telegram situés dans plusieurs pays — à l’extérieur du Canada",
            ],
            [
              "Resend (Plus Five Five, Inc.)",
              "Votre adresse courriel et votre nom, le contenu des messages et tout rapport que vous choisissez d’envoyer par courriel",
              "Envoi de courriels de service, comme les avis relatifs à l’essai et au compte, les alertes de dépenses, les invitations de comptables, les réponses du soutien et les rapports que vous choisissez d’envoyer par courriel",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Logo.dev (Simple Casual, LLC)",
              "Noms ou domaines de commerçants; votre adresse IP et des renseignements sur votre navigateur lorsqu’un logo se charge dans votre navigateur",
              "Affichage des logos des commerçants à côté de vos dépenses",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Vercel Inc.",
              "Votre adresse IP, des renseignements sur votre navigateur, les pages que vous demandez et les renseignements que vous soumettez sur notre site Web et dans notre application Web",
              "Hébergement de receipt-one.com et de l’application Web ReceiptOne",
              "États-Unis et réseau périphérique mondial de Vercel — à l’extérieur du Canada",
            ],
            [
              "Google reCAPTCHA par l’intermédiaire de Firebase App Check (Google LLC)",
              "Votre adresse IP, des renseignements sur votre navigateur et votre appareil, des signaux d’interaction et des témoins de Google",
              "Protection du formulaire de contact de notre site Web contre les abus automatisés",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Google Analytics (Google LLC) — uniquement si vous acceptez les témoins d’analyse",
              "Votre adresse IP, des renseignements sur votre navigateur et votre appareil, les pages que vous consultez sur receipt-one.com et dans l’application Web ReceiptOne, les boutons sur lesquels vous cliquez, le fait que vous vous inscrivez et de quelle façon, et les témoins de Google Analytics",
              "Mesure des visites du site Web et de l’application Web, et du rendement de nos publicités",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "PostHog, Inc. — uniquement si vous acceptez les témoins d’analyse",
              "Un identifiant aléatoire ou l’identifiant de votre compte, les types de pages que vous ouvrez et les actions que vous effectuez dans l’application Web, des renseignements sur votre navigateur et votre appareil, et des détails techniques sur les erreurs; aucun contenu de reçu, montant ni adresse courriel",
              "Mesure de l’utilisation de l’application Web et réception de ses rapports d’erreurs",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "Google Fonts (Google LLC)",
              "Votre adresse IP et des renseignements sur votre navigateur",
              "Fourniture des polices utilisées par notre site Web et notre application Web",
              "États-Unis — à l’extérieur du Canada",
            ],
            [
              "ExchangeRate-API (open.er-api.com)",
              "Votre adresse IP et des renseignements sur votre navigateur; aucune donnée de compte ni de dépenses",
              "Taux de change des devises dans l’application Web",
              "Non précisé par le fournisseur",
            ],
          ]}
        />
        <p>
          Apple (App Store) et Google (Google Play) traitent les paiements des abonnements mobiles
          selon leurs propres conditions et politiques de confidentialité, comme il est décrit à la
          section 2.3. Apple et Google ne nous communiquent pas les renseignements de la carte avec
          laquelle vous payez votre abonnement.
        </p>
        <p>
          Le nom d’un commerçant encore inconnu de ReceiptOne est ajouté à une liste de commerçants
          commune à tous les comptes ReceiptOne, sans votre nom, votre compte ni aucun montant.
        </p>
        <p>
          Nous demandons à tous les fournisseurs de services de traiter les renseignements
          personnels pour notre compte et à des fins limitées liées à la fourniture et au soutien
          des Services, sous réserve des contrats applicables, des obligations de confidentialité et
          des exigences de sécurité. Nous exigeons que ces fournisseurs accordent à vos
          renseignements personnels une protection identique ou équivalente à celle que prévoit la
          présente politique de confidentialité.
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Services que vous choisissez de connecter
        </h3>
        <p>
          ReceiptOne peut échanger des renseignements avec les services ci-dessous. Cela se produit
          uniquement si vous connectez vous-même le service à votre compte ReceiptOne, et cesse
          lorsque vous le déconnectez. Pour le connecter, vous ouvrez une session sur la page du
          service et y approuvez l’accès : ReceiptOne ne voit ni ne conserve le mot de passe de
          votre banque, de votre logiciel comptable, de votre courtier ou de votre service de
          stockage infonuagique. Chacun de ces services traite les renseignements qu’il détient
          selon ses propres conditions et sa propre politique de confidentialité. Les comptes de
          courriel connectés (Gmail et Outlook) sont décrits à la section 2.8.
        </p>
        <DataTable
          headers={["Service", "Renseignements envoyés et reçus", "Fin", "Lieu de traitement"]}
          rows={[
            [
              "QuickBooks en ligne (Intuit) — uniquement si vous connectez votre entreprise QuickBooks",
              "Nous envoyons : les reçus d’entreprise que vous choisissez d’envoyer, ou les nouveaux reçus d’entreprise si vous activez l’envoi automatique, chacun avec le commerçant, la date, les montants, les taxes, la catégorie, le commentaire, le numéro de facture et le fichier du reçu. Les reçus personnels ne sont pas envoyés. Nous recevons : le nom, le pays et la devise de votre entreprise, ainsi que ses listes de comptes, de codes de taxe et de fournisseurs. Nous ne lisons pas les opérations de vos livres QuickBooks; nous apprenons seulement si une écriture créée à partir de l’un de vos reçus y est ensuite supprimée ou annulée.",
              "Inscription de vos reçus dans vos livres QuickBooks en ligne sous forme de dépenses, de factures à payer ou d’écritures de journal, avec le fichier du reçu joint",
              "Systèmes d’Intuit — possiblement à l’extérieur du Canada",
            ],
            [
              "Xero — uniquement si vous connectez votre organisation Xero",
              "Nous envoyons : les reçus que vous choisissez d’envoyer, ou les nouveaux reçus si vous activez l’envoi automatique (les reçus d’entreprise seulement, sauf si vous modifiez ce paramètre), chacun avec le commerçant, la date, les montants, les taxes, le compte et, sauf si vous désactivez cette option, le fichier du reçu. Nous recevons : le nom, le pays et la devise de votre organisation, ses listes de comptes de dépenses, de comptes de paiement et de taux de taxe, ainsi que le contact Xero qui correspond au commerçant d’un reçu. Rien de ce qui se trouve dans Xero n’est lu pour alimenter vos registres ReceiptOne.",
              "Inscription de vos reçus dans Xero comme dépenses payées ou comme factures fournisseurs, avec le fichier du reçu joint",
              "Systèmes de Xero — possiblement à l’extérieur du Canada",
            ],
            [
              "FreshBooks — uniquement si vous connectez votre compte FreshBooks",
              "Nous envoyons : les reçus que vous choisissez d’envoyer, ou les nouveaux reçus si vous activez l’envoi automatique (les reçus d’entreprise seulement, sauf si vous modifiez ce paramètre), chacun avec le fournisseur, la date, le montant, la devise, les taxes, la catégorie, une note comportant la référence ReceiptOne du reçu et un lien vers celui-ci et, sauf si vous désactivez cette option, le fichier du reçu. Nous recevons : les entreprises associées à votre compte FreshBooks (leur nom et votre rôle dans chacune) ainsi que les listes de catégories de dépenses et de taxes de l’entreprise choisie. Rien de ce qui se trouve dans FreshBooks n’est lu pour alimenter vos registres ReceiptOne.",
              "Inscription de vos reçus dans FreshBooks comme dépenses, avec le fichier du reçu joint",
              "Systèmes de FreshBooks — possiblement à l’extérieur du Canada",
            ],
            [
              "Plaid — uniquement si vous connectez un compte bancaire, lorsque cette option est offerte",
              "Nous envoyons : votre identifiant de compte ReceiptOne, avec la demande de connexion. Vous ouvrez une session auprès de votre banque dans la fenêtre de Plaid et y choisissez les comptes à partager. Nous recevons : le nom de votre banque; le nom, le type, la devise et les derniers chiffres du numéro de chaque compte choisi; et les opérations de ce compte, à compter d’au plus 90 jours avant la connexion, dont nous conservons la date, le montant, la devise, la description, le nom du commerçant et le fait que l’opération est encore en attente ou non.",
              "Importation de vos opérations bancaires et de carte afin que vous puissiez les rapprocher de vos reçus et repérer les dépenses sans reçu",
              "Systèmes de Plaid — possiblement à l’extérieur du Canada",
            ],
            [
              "SnapTrade — uniquement si vous connectez un compte de courtage, lorsque cette option est offerte",
              "Nous envoyons : un identifiant aléatoire créé pour vous, avec la demande de connexion; ni votre nom, ni votre adresse courriel, ni votre identifiant de compte ReceiptOne. Vous acceptez les conditions d’utilisation de SnapTrade (End User Terms) et ouvrez une session auprès de votre courtier dans la fenêtre de SnapTrade. Nous recevons, avec un accès en lecture seule (ReceiptOne ne peut ni négocier de titres ni déplacer de fonds) : le nom de votre courtier; le nom, le type, la devise, l’état, la valeur et le numéro masqué de chaque compte; vos positions; et vos opérations, y compris la date, le type, le titre, la quantité, le prix, le montant, les frais, la devise et la description. Nous ne conservons ni le nom, ni l’adresse courriel, ni l’adresse postale du titulaire du compte et, au lieu du numéro de compte complet, nous ne gardons qu’un code dérivé de ce numéro, qui ne permet pas de le reconstituer.",
              "Importation de vos opérations de placement afin de calculer votre prix de base rajusté et vos gains en capital pour l’annexe 3 d’une déclaration de revenus canadienne",
              "Systèmes de SnapTrade — possiblement à l’extérieur du Canada",
            ],
            [
              "Google Drive (Google LLC) — uniquement si vous connectez votre Google Drive",
              "Nous envoyons : une copie du fichier de chaque reçu enregistré qui correspond à vos paramètres (les reçus d’entreprise et les reçus personnels, sauf si vous n’en choisissez qu’une partie); le nom de cette copie, qui comprend la date, le commerçant, le montant et la devise du reçu ainsi qu’une courte référence; le nom des dossiers que ReceiptOne crée pour les copies, comme ceux d’un mois ou d’une catégorie; et des repères techniques que seul ReceiptOne peut voir et qui lui permettent de reconnaître ses propres copies. Nous recevons : le nom, l’adresse courriel et l’identifiant de votre compte Google; le nom et le lien des dossiers que ReceiptOne a créés ou que vous avez choisis pour lui; et le nom, l’emplacement et le lien de chaque copie. L’autorisation vise uniquement les fichiers et les dossiers que ReceiptOne crée ou que vous choisissez pour lui, et non le reste de votre Google Drive.",
              "Copie des fichiers de vos reçus dans le dossier Google Drive que vous choisissez",
              "Systèmes de Google — possiblement à l’extérieur du Canada",
            ],
            [
              "Dropbox (Dropbox, Inc.) — uniquement si vous connectez votre Dropbox",
              "Nous envoyons : une copie du fichier de chaque reçu enregistré qui correspond à vos paramètres (les reçus d’entreprise et les reçus personnels, sauf si vous n’en choisissez qu’une partie); le nom de cette copie, qui comprend la date, le commerçant, le montant et la devise du reçu ainsi qu’une courte référence; et le nom des dossiers que ReceiptOne crée pour les copies, comme ceux d’un mois ou d’une catégorie. Nous recevons : le nom, l’adresse courriel et l’identifiant de votre compte Dropbox, avec d’autres renseignements de compte que Dropbox envoie en même temps et que nous ne conservons pas (comme le pays, la langue et le type de compte); pendant que vous choisissez un dossier, la liste de ce que contient chaque dossier que vous ouvrez, fichiers compris, avec leur nom, leur taille et leurs dates (ReceiptOne ne vous montre que les dossiers et ne conserve pas la liste); et le nom, l’emplacement et le lien du dossier choisi et de chaque copie. L’autorisation de Dropbox vise l’ensemble de votre Dropbox : elle permet à ReceiptOne de voir le nom et d’autres détails de vos fichiers et de vos dossiers et d’ajouter, de modifier, de déplacer ou de supprimer des fichiers, mais pas d’en ouvrir le contenu. ReceiptOne l’utilise uniquement pour vous montrer vos dossiers et pour garder ses copies dans le dossier que vous choisissez.",
              "Copie des fichiers de vos reçus dans le dossier Dropbox que vous choisissez",
              "Systèmes de Dropbox — possiblement à l’extérieur du Canada",
            ],
          ]}
        />
        <p>
          Vous n’avez pas à connecter une banque ni un courtier. Vous pouvez téléverser un fichier
          de relevé bancaire ou de carte, ou importer un fichier exporté de votre courtier; ces
          fichiers sont transmis à ReceiptOne seulement et ne passent ni par Plaid ni par SnapTrade.
        </p>
        <p>
          <strong>Clés d’accès :</strong> les clés qui permettent à ReceiptOne d’accéder à un
          service connecté sont conservées chiffrées sur nos serveurs et n’atteignent jamais votre
          navigateur ni votre téléphone.
        </p>
        <p>
          <strong>Déconnexion :</strong> vous pouvez déconnecter un service en tout temps dans
          ReceiptOne, même après la fin de votre essai ou de votre abonnement. ReceiptOne cesse
          alors d’échanger des renseignements avec ce service, lui demande de mettre fin à notre
          accès et supprime les clés d’accès dont il n’a plus besoin. Ce que vous avez déjà envoyé à
          QuickBooks, à Xero ou à FreshBooks reste dans vos livres à cet endroit jusqu’à ce que vous
          l’y supprimiez, et les copies qui se trouvent dans votre Google Drive ou votre Dropbox y
          restent aussi. Les registres bancaires et de placement déjà importés restent dans votre
          compte ReceiptOne jusqu’à ce que vous les supprimiez et, lorsque vous déconnectez une
          banque ou un courtier, vous pouvez choisir de supprimer ce qui en a été importé.
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Synchronisation infonuagique (Google Drive et Dropbox)
        </h3>
        <p>
          La synchronisation infonuagique copie les fichiers de vos reçus dans un dossier de votre
          propre Google Drive ou Dropbox. Rien n’est copié tant que vous n’avez pas choisi le
          dossier. Ensuite, les reçus qui correspondent à vos paramètres, qu’ils soient déjà
          enregistrés ou nouveaux, sont copiés automatiquement, dans des sous-dossiers par mois ou
          par catégorie, sauf si vous choisissez de ne pas avoir de sous-dossiers. Lorsqu’un de ces
          reçus change, ReceiptOne met sa copie à jour : il remplace le contenu du fichier si le
          reçu a un nouveau fichier et, sauf si vous avez vous-même déplacé ou renommé la copie, il
          la renomme ou la déplace dans le bon sous-dossier. Vous pouvez suspendre la copie ou
          déconnecter le service en tout temps.
        </p>
        <BulletList
          items={[
            "Les copies sont vos fichiers, dans votre propre compte. Toute personne avec qui vous partagez le dossier peut les ouvrir. Si un reçu était le texte d’un courriel, sa copie montre ce texte ainsi que l’objet, l’expéditeur et la date du courriel. ReceiptOne ne supprime pas les copies : elles restent lorsque vous supprimez un reçu, modifiez vos paramètres, choisissez un autre dossier, déconnectez le service ou supprimez votre compte ReceiptOne, jusqu’à ce que vous les supprimiez dans Google Drive ou Dropbox.",
            "Ce que nous conservons pendant que le service est connecté : le nom et l’adresse courriel que Google ou Dropbox donne pour votre compte, qui servent uniquement à vous montrer quel compte est connecté et, avec Google, à le proposer lorsque vous vous reconnectez; un code dérivé de l’identifiant du compte, pour qu’un compte Google ou Dropbox ne serve qu’à un seul compte ReceiptOne; le nom, l’emplacement, le lien et les identifiants du dossier; vos paramètres et l’état de la connexion; un registre des copies (le nom, l’emplacement, le lien, les identifiants et l’état de chacune); et les clés d’accès chiffrées. Tout cela est supprimé lorsque vous déconnectez le service. Si vous retirez seulement l’autorisation de ReceiptOne dans votre compte Google ou Dropbox, la copie cesse et les clés d’accès sont supprimées la prochaine fois que ReceiptOne tente de les utiliser; le reste est conservé jusqu’à ce que vous déconnectiez le service dans ReceiptOne ou supprimiez votre compte ReceiptOne.",
            "Nous n’ouvrons ni n’importons les autres fichiers de votre Google Drive ou de votre Dropbox. Ce que nous recevons de Google Drive ou de Dropbox n’est communiqué qu’aux fournisseurs qui hébergent ReceiptOne (Google Cloud / Firebase, où ces renseignements sont conservés, et Vercel, tous deux indiqués ci-dessus), sauf si vous y consentez ou si la loi l’exige. Rien de cela n’est vendu, utilisé pour la publicité ou utilisé pour entraîner des modèles d’IA. C’est ReceiptOne, et non Google ou Dropbox, qui est responsable de la confidentialité, de la sécurité et de l’intégrité des renseignements qu’il reçoit de ces services.",
          ]}
        />
        <p>
          L’utilisation par ReceiptOne des informations reçues des API Google, y compris de Google
          Drive, et leur transfert à toute autre application respectent la{" "}
          <a
            className="underline underline-offset-4"
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
          >
            politique relative aux données utilisateur des services API Google
          </a>
          , y compris les exigences d’utilisation limitée. Pour ces informations, ces exigences
          l’emportent sur toute disposition plus large de la présente politique de confidentialité,
          comme l’utilisation de renseignements agrégés (section 3) et les opérations d’entreprise
          (ci-dessous).
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground">Webhooks</h3>
        <p>
          Dans l’application Web, vous pouvez ajouter un webhook : une adresse Web à laquelle
          ReceiptOne envoie automatiquement les données de vos reçus, par exemple votre propre
          serveur ou un outil d’automatisation comme Zapier ou Make. Vous entrez l’adresse vous-même
          : n’utilisez qu’une adresse que vous contrôlez ou à laquelle vous faites confiance. La
          personne ou l’entreprise qui l’exploite reçoit les données et les traite selon ses propres
          conditions, possiblement à l’extérieur du Canada. Nous ne vérifions pas son identité.
        </p>
        <BulletList
          items={[
            "Ce qui est envoyé, pour les événements que vous choisissez : lorsqu’un document ou un paiement par carte arrive dans votre file de vérification et lorsqu’un reçu est enregistré, modifié, envoyé à votre logiciel comptable ou supprimé : son commerçant, sa date, ses montants, ses taxes, sa devise, sa catégorie, son étiquette (entreprise ou personnel), son mode de paiement, son numéro de document, votre note, son statut, la façon dont il a été ajouté et à quel moment, ainsi que ses identifiants et ses liens dans ReceiptOne et dans votre logiciel comptable; et votre identifiant de compte ReceiptOne et votre adresse courriel. Cela comprend les documents trouvés dans un compte de courriel connecté : l’envoi indique alors qu’ils viennent d’un compte de courriel et, tant qu’ils attendent dans votre file de vérification, donne la date du courriel. Cela comprend aussi les paiements par carte ajoutés à partir de votre téléphone ou de votre montre (section 2.9), mais ni le nom ni les quatre derniers chiffres de la carte, ni le nom du portefeuille, ni le texte de la notification.",
            "Ce qui est envoyé seulement si vous l’activez pour le webhook : un lien vers le fichier du reçu, valable 1 heure (si le reçu était le texte d’un courriel, le fichier montre ce texte et son expéditeur); et, pour les reçus trouvés dans un compte de courriel connecté, l’adresse de l’expéditeur, l’identifiant du message et l’adresse de votre compte de courriel.",
            "Ce que nous conservons : l’adresse, vos choix pour celle-ci, une clé chiffrée qui signe chaque requête et un journal de ce qui a été envoyé et de la réponse de l’adresse. Une entrée du journal est supprimée après 30 jours, ou lorsque vous supprimez le webhook. Nous conservons aussi des compteurs, soit le nombre de vos webhooks activés et le nombre de requêtes envoyées le dernier jour d’utilisation, jusqu’à la suppression de votre compte.",
          ]}
        />
        <p>
          Vous pouvez désactiver ou supprimer un webhook en tout temps, même après la fin de votre
          essai ou de votre abonnement. L’envoi cesse alors. Nous ne pouvons pas supprimer ce que
          l’adresse a déjà reçu.
        </p>
        <p>
          <strong>Opérations d’entreprise :</strong> Nous pouvons aussi communiquer des
          renseignements personnels dans le cadre d’une fusion, d’un financement, d’une acquisition,
          d’une réorganisation, d’une vente d’actifs, d’une faillite ou d’une opération d’entreprise
          semblable, sous réserve de mesures de protection appropriées lorsque la loi l’exige.
        </p>
      </Section>

      <Section number="6" title="Traitement international et transfrontalier">
        <p>
          <strong>Lieu de stockage de vos renseignements :</strong> La base de données, les fichiers
          et le traitement côté serveur de ReceiptOne sont hébergés sur Google Cloud / Firebase aux
          États-Unis :
        </p>
        <BulletList
          items={[
            "Cloud Firestore (registres de compte, de dépenses, de kilométrage et de bureau à domicile) : nam5, une multirégion aux États-Unis (Iowa et Caroline du Sud)",
            "Cloud Storage (images de reçus et documents téléversés) : États-Unis",
            "Cloud Functions (traitement côté serveur) : us-central1 (Iowa, États-Unis)",
          ]}
        />
        <p>
          <strong>
            Si vous êtes au Canada, vos renseignements personnels sont stockés et traités aux
            États-Unis.
          </strong>{" "}
          D’autres fournisseurs de services énumérés à la section 5 traitent aussi des
          renseignements personnels à l’extérieur du Canada, principalement aux États-Unis; ce
          tableau indique le lieu de traitement de chacun. Les services que vous choisissez de
          connecter (section 5) traitent les renseignements dans leurs propres systèmes, qui peuvent
          se trouver à l’extérieur du Canada.
        </p>
        <p>
          <strong>Pour les résidents du Québec :</strong> vos renseignements personnels sont
          communiqués à l’extérieur du Québec, aux États-Unis et dans les autres lieux indiqués dans
          le tableau de la section 5, aux fins décrites dans la présente politique de
          confidentialité.
        </p>
        <p>
          <strong>Conséquences juridiques :</strong> Par conséquent, les renseignements personnels
          peuvent être assujettis aux lois de ces territoires, y compris aux demandes d’accès
          légitimes des tribunaux, des organismes de réglementation ou des forces de l’ordre (par
          exemple, en vertu du CLOUD Act américain ou d’une loi canadienne équivalente).
        </p>
        <p>
          Nous utilisons des mesures de protection contractuelles, techniques et organisationnelles
          adaptées à la sensibilité des renseignements et à la nature du traitement, y compris des
          clauses contractuelles types ou des mécanismes équivalents lorsque la loi l’exige.
        </p>
      </Section>

      <Section number="7" title="Conservation des données">
        <p>
          Nous conservons les renseignements personnels aussi longtemps que cela est raisonnablement
          nécessaire aux fins décrites dans la présente politique de confidentialité, notamment pour
          fournir les Services et respecter nos obligations juridiques, comptables, fiscales, de
          sécurité, de règlement des différends et d’application.
        </p>
        <p>
          <strong>Durées de conservation générales :</strong>
        </p>
        <DataTable
          headers={["Type de données", "Durée de conservation"]}
          rows={[
            [
              "Renseignements de compte",
              "Pendant que le compte est actif + une période raisonnable par la suite à des fins juridiques ou de sécurité",
            ],
            [
              "Reçus, dépenses, kilométrage, rapports, documents téléversés",
              "Jusqu’à ce que vous les supprimiez, que vous en demandiez la suppression ou que le compte soit supprimé (sauf si la loi exige une conservation plus longue)",
            ],
            [
              "Paiements par carte faits avec votre téléphone ou votre montre, en attente dans votre file de vérification (section 2.9)",
              "Jusqu’à ce que vous les enregistriez ou les supprimiez, qu’ils soient rapprochés d’une numérisation ou d’un courriel qui montre le même montant, la même devise et le même jour, ou que votre compte soit supprimé; un paiement que vous enregistrez est conservé comme vos autres reçus",
            ],
            [
              "Données de localisation des trajets",
              "Conservées avec le trajet jusqu’à ce que vous supprimiez le trajet ou votre compte",
            ],
            [
              "Opérations bancaires et registres de placement",
              "Jusqu’à ce que vous les supprimiez ou que votre compte soit supprimé",
            ],
            [
              "Connexions aux services que vous choisissez de connecter (section 5), leurs clés d’accès et le registre des copies de la synchronisation infonuagique",
              "Jusqu’à ce que vous déconnectiez le service ou que votre compte soit supprimé; une connexion bancaire ou de courtage est aussi fermée 30 jours après la fin de votre essai ou de votre abonnement",
            ],
            [
              "Webhooks et leurs clés de signature",
              "Jusqu’à ce que vous supprimiez le webhook ou votre compte",
            ],
            [
              "Journal de livraison des webhooks",
              "30 jours, ou jusqu’à ce que vous supprimiez le webhook ou votre compte",
            ],
            [
              "Communications avec le soutien",
              "Période raisonnable pour gérer l’historique du soutien, les différends et la qualité du service",
            ],
            [
              "Jeton de notification de l’application mobile",
              "Jusqu’à ce que vous vous déconnectiez de l’application sur cet appareil pendant qu’il est en ligne ou que votre compte soit supprimé; sinon, 270 jours après la dernière ouverture de l’application",
            ],
            [
              "Alertes de dépenses",
              "Jusqu’à 400 jours pour l’alerte; son avis dans vos notifications ReceiptOne reste jusqu’à ce que votre compte soit supprimé, même si vous le fermez. Lorsque vous supprimez un reçu visé par l’alerte, le commerçant, le montant et la date sont retirés de l’alerte, et son avis est supprimé",
            ],
            [
              "Hausses de prix repérées dans vos paiements récurrents",
              "Jusqu’à 800 jours, ou jusqu’à ce que vous supprimiez un reçu qui montre la hausse ou que votre compte soit supprimé",
            ],
            ["Conversations avec l’assistant IA", "Jusqu’à ce que votre compte soit supprimé"],
            [
              "Journaux, registres de sécurité, analyses, diagnostics",
              "Période limitée nécessaire au dépannage, à la prévention de la fraude, à la sécurité et à la surveillance du rendement",
            ],
            [
              "Copies de sauvegarde",
              "Période limitée conformément aux processus de sauvegarde, de reprise après sinistre et de gestion des documents",
            ],
            [
              "Après la suppression de votre compte",
              "Supprimées dans un délai de 7 jours suivant votre demande, à l’exception des registres limités décrits à la section 8.5 (Suppression du compte)",
            ],
          ]}
        />
        <p>
          <strong>
            Remarque importante concernant la mise en cache par les fournisseurs de services :
          </strong>{" "}
          Malgré la suppression de nos systèmes actifs, nos fournisseurs de services (y compris
          Google Cloud et Mailgun) peuvent conserver des copies hachées, journalisées ou mises en
          cache des données pendant une période limitée (généralement jusqu’à 30 jours) à des fins
          de sécurité, de prévention des abus et de détection de la fraude. Cela est permis par
          leurs conditions de service respectives et par la loi applicable. Après cette période, les
          copies résiduelles sont supprimées ou rendues illisibles.
        </p>
      </Section>

      <Section number="8" title="Vos droits en matière de protection des renseignements personnels">
        <SubSection title="8.1 Canada (LPRPDE et Loi 25 du Québec)">
          <p>Vous avez le droit :</p>
          <BulletList
            items={[
              "D’accéder aux renseignements personnels que nous détenons à votre sujet",
              "De faire rectifier les renseignements personnels inexacts ou incomplets",
              "De retirer votre consentement (sous réserve de restrictions juridiques ou contractuelles et d’un préavis raisonnable)",
              "De faire supprimer vos renseignements personnels (sous réserve des exceptions prévues par la loi)",
              "De porter plainte auprès du Commissariat à la protection de la vie privée du Canada ou, pour les résidents du Québec, auprès de la Commission d’accès à l’information du Québec (CAI)",
            ]}
          />
        </SubSection>

        <SubSection title="8.2 États-Unis (Californie et autres États)">
          <p>
            Selon votre État de résidence et sous réserve des exceptions applicables, vous pourriez
            avoir le droit :
          </p>
          <BulletList
            items={[
              "De savoir quelles catégories de renseignements personnels nous recueillons, utilisons, communiquons et conservons",
              "D’accéder à des éléments précis de renseignements personnels",
              "De faire supprimer des renseignements personnels",
              "De faire corriger des renseignements personnels inexacts",
              "De refuser la vente ou le partage de renseignements personnels (ReceiptOne ne vend ni ne partage de renseignements à des fins de publicité comportementale intercontextuelle)",
              "De limiter l’utilisation des renseignements personnels sensibles (ReceiptOne n’utilise ces renseignements qu’à des fins limitées permises)",
              "À la non-discrimination — vous ne ferez l’objet d’aucune discrimination pour avoir exercé vos droits en matière de protection des renseignements personnels",
            ]}
          />
          <p>
            Comme ReceiptOne ne vend pas de renseignements personnels et ne partage pas de
            renseignements personnels à des fins de publicité comportementale intercontextuelle,
            nous n’offrons pas de mécanisme « Ne pas vendre ni partager » (« Do Not Sell or Share »)
            pour des activités que nous n’exerçons pas.
          </p>
        </SubSection>

        <SubSection title="8.3 Comment présenter une demande">
          <p>
            Vous pouvez présenter une demande relative à la protection des renseignements personnels
            en communiquant avec nous :
          </p>
          <p>
            <strong>Courriel :</strong>{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="mailto:support@receipt-one.com"
            >
              support@receipt-one.com
            </a>{" "}
            <strong>Objet :</strong> « Privacy Request » (Demande relative à la protection des
            renseignements personnels)
          </p>
          <p>
            <strong>Formulaire de contact :</strong> si vous préférez ne pas utiliser le courriel,
            présentez votre demande au moyen de notre{" "}
            <Link
              to="/fr/contact"
              className="font-medium text-foreground underline underline-offset-4"
            >
              formulaire de contact
            </Link>
            .
          </p>
          <p>
            <strong>Courrier :</strong> Responsable de la protection des renseignements personnels,
            Flutter Horizon, 6555 Bonsor Ave, Burnaby, BC V5H 3E9, Canada.
          </p>
          <p>
            Pour supprimer votre compte, vous pouvez aussi utiliser les options offertes dans
            l’application et sur le Web, décrites à la section 8.5 (Suppression du compte), ou
            consulter{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="https://app.receipt-one.com/delete-account"
            >
              app.receipt-one.com/delete-account
            </a>
            .
          </p>
          <p>Dans votre demande, veuillez indiquer :</p>
          <BulletList
            items={[
              "Votre nom complet",
              "L’adresse courriel associée à votre compte",
              "Les détails précis de votre demande",
              "Toute pièce justificative (s’il y a lieu)",
            ]}
          />
          <p>
            <strong>Mandataires autorisés :</strong> Lorsque la loi l’exige, des mandataires
            autorisés peuvent présenter des demandes au nom de personnes, sous réserve d’une
            vérification appropriée et d’une autorisation écrite.
          </p>
        </SubSection>

        <SubSection title="8.4 Vérification et appels">
          <p>
            <strong>Processus de vérification :</strong> Pour protéger vos renseignements
            personnels, nous vérifierons votre identité avant de donner suite à une demande. La
            vérification peut comprendre :
          </p>
          <BulletList
            items={[
              "La confirmation de votre accès à l’adresse courriel associée à votre compte",
              "La demande de renseignements correspondant à nos dossiers",
              "Le recours à d’autres mesures d’authentification raisonnables",
            ]}
          />
          <p>
            Si nous ne pouvons pas vérifier votre identité ou votre pouvoir d’agir, nous pouvons
            refuser ou limiter la demande dans la mesure permise par la loi.
          </p>
          <p>
            <strong>Processus d’appel :</strong> Si nous refusons une demande, nous vous fournirons
            :
          </p>
          <BulletList
            items={[
              "Une explication claire des motifs du refus",
              "Des renseignements sur la façon de faire appel de cette décision",
            ]}
          />
          <p>
            Pour faire appel, veuillez répondre à notre avis de refus ou nous écrire à
            support@receipt-one.com en indiquant « Appeal » (Appel) dans l’objet.
          </p>
          <p>
            <strong>Délai de réponse :</strong> Nous répondrons aux demandes vérifiées dans les
            délais prévus par la loi applicable (généralement 30 jours en vertu de la LPRPDE et 45
            jours en vertu de la CCPA/CPRA, avec possibilité de prolongation lorsque cela est
            permis).
          </p>
        </SubSection>

        <SubSection title="8.5 Suppression du compte">
          <p>
            Vous pouvez supprimer votre compte ReceiptOne et ses données en tout temps, de l’une des
            façons suivantes :
          </p>
          <BulletList
            items={[
              "Dans l’application mobile (Android ou iPhone) : Profil → Modifier le profil → Supprimer le compte → Suppression définitive du profil. Les comptes de comptable peuvent aussi le faire à partir des paramètres du mode comptable.",
              "Sur le Web : connectez-vous à app.receipt-one.com → Paramètres → Compte → Zone de danger → Supprimer le compte.",
              "Par courriel : écrivez à support@receipt-one.com à partir de l’adresse courriel de votre compte, avec l’objet « Supprimer mon compte ». Nous vérifions la demande de la manière décrite à la section 8.4.",
            ]}
          />
          <p>
            Des instructions détaillées sont aussi accessibles sans connexion à{" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href="https://app.receipt-one.com/delete-account"
            >
              https://app.receipt-one.com/delete-account
            </a>
            .
          </p>
          <p>
            <strong>Ce qui se passe :</strong> Lorsque vous confirmez, la suppression de votre
            compte est planifiée et vos renseignements d’entreprise pour l’état T2125, y compris
            votre numéro d’assurance sociale, sont supprimés immédiatement. Si vous vous connectez
            avec Apple, nous révoquons aussi l’accès de ReceiptOne à votre identifiant Apple. Notre
            processus de suppression s’exécute chaque semaine; dans un délai de 7 jours, nous
            supprimons donc votre compte de connexion et toutes les données qui y sont liées,
            notamment :
          </p>
          <BulletList
            items={[
              "Votre profil et vos paramètres",
              "Les reçus et les dépenses, avec leurs photos, leurs PDF et les autres fichiers téléversés",
              "Les trajets, les itinéraires, les lieux enregistrés et les véhicules",
              "Les rapports et les fichiers produits pour ceux-ci, les registres de bureau à domicile, les années d’imposition et les déclarations de TPS/TVH",
              "Votre boîte de réception de reçus par courriel, les courriels qui y ont été reçus ainsi que les reçus et les paiements par carte en attente de vérification",
              "Les relevés et les opérations bancaires, les registres de placement et vos connexions aux services bancaires, comptables, de placement, de stockage infonuagique et de courriel, avec leurs clés d’accès (ce que vous avez déjà envoyé à QuickBooks, à Xero ou à FreshBooks reste dans vos livres à cet endroit, et les copies qui se trouvent dans votre Google Drive ou votre Dropbox y restent)",
              "Vos webhooks, leurs clés de signature et leur journal de livraison (ce qu’une adresse Web a déjà reçu y reste)",
              "Les demandes de soutien et leurs pièces jointes, les conversations avec l’assistant IA, les notifications et les journaux d’activité liés à votre compte",
              "Les registres de l’état de votre abonnement et le lien avec le robot Telegram, s’il y a lieu",
            ]}
          />
          <p>
            Tout accès accordé à un comptable prend fin : les accès actifs que vous avez accordés
            (ou, pour les comptables, reçus) sont révoqués, les invitations en attente sont annulées
            et les fichiers d’exportation préparés pour un comptable sont supprimés. La suppression
            est irréversible. Si une étape échoue, elle est reprise lors de l’exécution hebdomadaire
            suivante.
          </p>
          <p>
            <strong>Ce que nous conservons :</strong>
          </p>
          <BulletList
            items={[
              "La partie du nom (avant le @) de votre adresse de reçus par courriel, sans aucun lien avec vous ni avec vos données, afin que l’adresse ne soit jamais attribuée à une autre personne et que le courrier qui vous est destiné ne parvienne jamais à un inconnu",
              "Les registres indiquant que l’accès d’un comptable a été révoqué ou qu’une invitation a été annulée, ainsi que les journaux d’accès des comptables, conservés comme registres de sécurité et de vérification",
              "Les registres de vérification des actions que notre personnel a accomplies à l’égard de demandes de soutien ou à des fins de modération",
              "Des compteurs techniques et des registres de stockage ne comportant pas le contenu de vos reçus ou de vos fichiers (par exemple, les limites de fréquence et le chemin de stockage de chaque fichier supprimé, qui peut comprendre le nom du fichier), liés uniquement à un identifiant de compte aléatoire",
              "Si vous avez connecté un compte de courtage par l’intermédiaire de SnapTrade : l’enregistrement de votre acceptation des conditions d’utilisation de SnapTrade (version des conditions, date, plateforme et identifiant aléatoire utilisé auprès de SnapTrade), conservé pendant 6 ans à titre de preuve de ce consentement, sans nom ni adresse courriel, votre identifiant de compte étant remplacé par un code qui ne permet pas de le reconstituer",
              "Les journaux des serveurs et les copies de sauvegarde pendant les périodes limitées décrites à la section 7, ainsi que tout registre que la loi nous oblige à conserver",
            ]}
          />
          <p>
            <strong>Abonnements :</strong> La suppression de votre compte n’annule pas un abonnement
            acheté dans Google Play ou l’App Store d’Apple. Annulez-le séparément dans Google Play
            (Paiements et abonnements → Abonnements) ou dans les réglages de votre identifiant Apple
            (Abonnements), de préférence avant de supprimer votre compte. Apple, Google et
            RevenueCat conservent leurs propres registres de vos achats conformément à leurs propres
            politiques.
          </p>
          <p>
            Vous pouvez aussi supprimer en tout temps des reçus, des trajets, des rapports et des
            photos dans l’application sans supprimer votre compte.
          </p>
        </SubSection>
      </Section>

      <Section number="9" title="Consentement">
        <SubSection title="9.1 Consentement général">
          <p>
            En créant un compte, en téléversant des reçus ou des documents, en activant des
            fonctions facultatives ou en utilisant autrement les Services, vous consentez à la
            collecte, à l’utilisation et à la communication de renseignements personnels de la
            manière décrite dans la présente politique de confidentialité, sauf lorsque la loi
            applicable exige une autre forme de consentement.
          </p>
        </SubSection>

        <SubSection title="9.2 Consentement exprès pour les résidents du Québec et les renseignements sensibles">
          <p>
            <strong>Pour les résidents du Québec (Canada) :</strong> Lorsque la Loi 25 du Québec
            l’exige, nous obtenons votre <strong>consentement exprès</strong> avant de recueillir,
            d’utiliser ou de communiquer vos renseignements personnels.
          </p>
          <p>
            <strong>Pour les renseignements personnels sensibles (tous les utilisateurs) :</strong>{" "}
            Lorsque la loi applicable l’exige (y compris la CPRA pour les renseignements personnels
            sensibles), nous obtenons votre <strong>consentement exprès</strong> avant de
            recueillir, d’utiliser ou de communiquer les données financières ou liées aux dépenses
            contenues dans les reçus, les rapports et les documents téléversés, et dans les
            paiements par carte ajoutés à partir de votre téléphone ou de votre montre.
          </p>
          <p>
            <strong>Comment le consentement exprès est obtenu :</strong> Le consentement exprès est
            obtenu lorsque vous :
          </p>
          <BulletList
            items={[
              "Cochez une case indiquant votre accord lors de la création du compte, OU",
              "Accomplissez un geste positif (comme cliquer sur « J’accepte » ou « Accepter ») avant d’utiliser les fonctions de numérisation des reçus ou de suivi des dépenses, OU",
              "Touchez «\u00a0Accepter\u00a0» à l’écran que l’application Android affiche avant d’ouvrir les paramètres d’accès aux notifications, ou créez l’automatisation dans l’app Raccourcis d’Apple sur un iPhone (voir la section 2.9)",
            ]}
          />
          <p>
            Vous pouvez retirer votre consentement exprès en tout temps en communiquant avec nous ou
            de l’une des autres façons énumérées à la section 9.3. Si vous retirez votre
            consentement à un traitement nécessaire à la fourniture des Services, certaines
            fonctions, ou les Services eux-mêmes, pourraient ne plus être disponibles.
          </p>
        </SubSection>

        <SubSection title="9.3 Retrait du consentement">
          <p>Vous pouvez retirer votre consentement à certains traitements :</p>
          <BulletList
            items={[
              "En supprimant un contenu précis (reçus, dépenses, documents)",
              "En déconnectant un compte de courriel ou un autre service que vous avez connecté (voir les sections 2.8 et 5)",
              "En désactivant les autorisations facultatives de l’appareil",
              "En désactivant l’accès de ReceiptOne aux notifications sur Android, ou en désactivant l’automatisation dans l’app Raccourcis d’Apple sur un iPhone (voir la section 2.9)",
              "En désactivant « Lecture des reçus par l’IA » dans les Paramètres de l’application mobile, à partir de la version 1.0.3 (voir la section 4)",
              "En désactivant les alertes de dépenses sur votre téléphone, par courriel ou par Telegram dans les réglages des alertes de dépenses",
              "En supprimant votre compte",
              "En communiquant directement avec nous",
            ]}
          />
          <p>
            Si vous retirez votre consentement à un traitement nécessaire à la fourniture des
            Services, certaines fonctions, ou les Services eux-mêmes, pourraient ne plus être
            disponibles.
          </p>
        </SubSection>
      </Section>

      <Section number="10" title="Mesures de sécurité">
        <p>
          Nous mettons en œuvre des mesures de protection administratives, techniques et
          organisationnelles conçues pour protéger les renseignements personnels, notamment :
        </p>
        <DataTable
          headers={["Mesure", "Description"]}
          rows={[
            [
              "Chiffrement en transit",
              "TLS ou protocoles semblables pour toutes les données transmises sur les réseaux",
            ],
            [
              "Contrôles d’accès",
              "Accès selon le principe du moindre privilège, authentification fondée sur les rôles",
            ],
            [
              "Journalisation et surveillance",
              "Mesures de vérification pour les activités sensibles sur le plan de la sécurité",
            ],
            [
              "Sécurité de l’infrastructure",
              "Mesures raisonnables pour sécuriser les environnements infonuagiques (Firebase, Google Cloud)",
            ],
          ]}
        />
        <p>
          <strong>Limite :</strong> Aucune méthode de transmission sur Internet ni aucune méthode de
          stockage électronique n’est totalement sécuritaire. Par conséquent, nous ne pouvons pas
          garantir une sécurité absolue. En cas d’atteinte à la sécurité des données touchant vos
          renseignements personnels, nous vous aviserons, ainsi que les autorités compétentes,
          conformément à la loi applicable.
        </p>
      </Section>

      <Section number="11" title="Protection des renseignements personnels des enfants">
        <p>
          Les Services sont destinés aux adultes et aux utilisateurs professionnels et ne
          s’adressent pas aux enfants de moins de 18 ans (ou de l’âge de la majorité dans votre
          territoire).
        </p>
        <p>
          Nous ne recueillons pas sciemment de renseignements personnels auprès d’enfants. Si vous
          croyez qu’un enfant nous a fourni des renseignements personnels, veuillez communiquer avec
          nous immédiatement afin que nous puissions examiner et supprimer ces renseignements.
        </p>
      </Section>

      <Section number="12" title="Modifications de la présente politique de confidentialité">
        <p>
          Nous pouvons mettre à jour la présente politique de confidentialité de temps à autre pour
          tenir compte de changements touchant :
        </p>
        <BulletList
          items={[
            "Nos pratiques ou nos technologies",
            "Les exigences légales",
            "Les Services eux-mêmes",
          ]}
        />
        <p>
          <strong>Avis de modifications importantes :</strong>
        </p>
        <BulletList
          items={[
            "Nous modifierons la date de « Dernière mise à jour » figurant en haut de la présente politique",
            "En cas de modifications importantes, nous fournirons un avis supplémentaire au moyen des Services (p. ex., notification dans l’application ou courriel)",
            "Le fait de continuer à utiliser les Services après les modifications constitue une acceptation de la politique mise à jour, sauf lorsque la loi applicable exige un nouveau consentement explicite",
          ]}
        />
      </Section>

      <Section number="13" title="Coordonnées">
        <p>
          <strong>Personne responsable de la protection des renseignements personnels</strong> (y
          compris aux fins de la Loi 25 du Québec) : Responsable de la protection des renseignements
          personnels, Flutter Horizon —{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="mailto:support@receipt-one.com"
          >
            support@receipt-one.com
          </a>
        </p>
        <p>
          <strong>Courriel :</strong>{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="mailto:support@receipt-one.com"
          >
            support@receipt-one.com
          </a>{" "}
          <strong>Objet pour les questions de protection des renseignements personnels :</strong> «
          Privacy Request » (Demande relative à la protection des renseignements personnels)
        </p>
        <p>
          <strong>Formulaire de contact :</strong>{" "}
          <Link
            to="/fr/contact"
            className="font-medium text-foreground underline underline-offset-4"
          >
            receipt-one.com/fr/contact
          </Link>
        </p>
        <p>
          <strong>Courrier :</strong> Flutter Horizon, 6555 Bonsor Ave, Burnaby, BC V5H 3E9, Canada
        </p>
        <div className="space-y-3">
          <p>
            <strong>Plaintes auprès des organismes de réglementation (Canada) :</strong>{" "}
            Commissariat à la protection de la vie privée du Canada{" "}
            <a
              className="underline underline-offset-4"
              href="https://www.priv.gc.ca/en/report-a-concern/"
              target="_blank"
              rel="noreferrer"
            >
              https://www.priv.gc.ca/en/report-a-concern/
            </a>
          </p>
          <p>
            <strong>Plaintes auprès des organismes de réglementation (Québec) :</strong> Commission
            d’accès à l’information du Québec (CAI){" "}
            <a
              className="underline underline-offset-4"
              href="https://www.cai.gouv.qc.ca/"
              target="_blank"
              rel="noreferrer"
            >
              https://www.cai.gouv.qc.ca/
            </a>
          </p>
          <p>
            <strong>Plaintes auprès des organismes de réglementation (Californie) :</strong>{" "}
            Procureur général de la Californie (California Attorney General){" "}
            <a
              className="underline underline-offset-4"
              href="https://oag.ca.gov/privacy"
              target="_blank"
              rel="noreferrer"
            >
              https://oag.ca.gov/privacy
            </a>
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Flutter Horizon. ReceiptOne est exploité par Flutter Horizon. Tous droits réservés.
        </p>
      </Section>
    </PrivacyDocument>
  );
}
