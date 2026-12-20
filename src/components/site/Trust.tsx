import React from "react";
import { useLang } from "@/lib/use-lang";

type Region = "ca" | "us";

interface TrustItem {
  Icon: () => React.ReactElement;
  title: string;
  desc: string;
}

const CA_ITEMS: TrustItem[] = [
  {
    Icon: LockIcon,
    title: "Encrypted in transit (TLS) and at rest (AES-256)",
    desc: "Receipts and financial data are encrypted on the way to our servers and while stored.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "CRA-ready reports",
    desc: "Reports organized for your T2125 and GST/HST return, ready to hand over if the CRA asks.",
  },
  {
    Icon: CloudIcon,
    title: "Automatic cloud backup",
    desc: "Every receipt backed up the moment you snap it. Access your full history from any device, anytime.",
  },
  {
    Icon: EyeOffIcon,
    title: "Privacy-first design",
    desc: "Your financial data is never sold or used for advertising.",
  },
  {
    Icon: FileCheckIcon,
    title: "Audit-ready documentation",
    desc: "Every receipt image is kept with its date, so your records are complete if the CRA asks.",
  },
  {
    Icon: ReceiptTaxIcon,
    title: "GST / HST / PST tracking",
    desc: "GST/HST, PST and QST are recorded from each receipt, by province.",
  },
];

const FR_ITEMS: TrustItem[] = [
  {
    Icon: LockIcon,
    title: "Chiffré en transit (TLS) et au repos (AES-256)",
    desc: "Les reçus et les données financières sont chiffrés pendant leur envoi vers nos serveurs et pendant leur stockage.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Rapports prêts pour l'ARC",
    desc: "Des rapports organisés pour votre T2125 et votre déclaration de TPS/TVH, prêts à remettre si l'ARC les demande.",
  },
  {
    Icon: CloudIcon,
    title: "Sauvegarde automatique dans le nuage",
    desc: "Chaque reçu est sauvegardé dès que vous le photographiez. Consultez tout votre historique sur n'importe quel appareil, en tout temps.",
  },
  {
    Icon: EyeOffIcon,
    title: "Confidentialité avant tout",
    desc: "Vos données financières ne sont jamais vendues ni utilisées à des fins publicitaires.",
  },
  {
    Icon: FileCheckIcon,
    title: "Documentation prête en cas de vérification",
    desc: "Chaque image de reçu est conservée avec sa date, pour que vos dossiers soient complets si l'ARC les demande.",
  },
  {
    Icon: ReceiptTaxIcon,
    title: "Suivi de la TPS / TVH / TVP",
    desc: "La TPS/TVH, la TVP et la TVQ sont enregistrées à partir de chaque reçu, par province.",
  },
];

const US_ITEMS: TrustItem[] = [
  {
    Icon: LockIcon,
    title: "Encrypted in transit (TLS) and at rest (AES-256)",
    desc: "Receipts and financial data are encrypted on the way to our servers and while stored.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "IRS-ready reports",
    desc: "Reports organized for your Schedule C, ready to hand over if the IRS asks.",
  },
  {
    Icon: CloudIcon,
    title: "Automatic cloud backup",
    desc: "Every receipt backed up the moment you snap it. Access your full history from any device, anytime.",
  },
  {
    Icon: EyeOffIcon,
    title: "Privacy-first design",
    desc: "Your financial data is never sold or used for advertising.",
  },
  {
    Icon: FileCheckIcon,
    title: "Audit-ready documentation",
    desc: "Every receipt image is kept with its date, so your records are complete if the IRS asks.",
  },
  {
    Icon: ReceiptTaxIcon,
    title: "Sales tax tracking",
    desc: "State and local sales tax is recorded from each receipt.",
  },
];

export function Trust({ region = "ca" }: { region?: Region }) {
  const fr = useLang() === "fr" && region === "ca";
  const items = region === "us" ? US_ITEMS : fr ? FR_ITEMS : CA_ITEMS;
  const heading =
    region === "us"
      ? "Your records, kept safe"
      : fr
        ? "Vos dossiers, en sécurité"
        : "Your records, kept safe";

  return (
    <section
      data-surface="void"
      className="w-full bg-ink px-4 pt-12 pb-6 sm:px-6 sm:pt-16 sm:pb-8 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow">{fr ? "Sécurité et conformité" : "Security & compliance"}</p>
          <h2 className="mt-3 text-paper">{heading}</h2>
          <p className="mt-4 text-body text-paper-60 sm:text-lead">
            {region === "us"
              ? "Encrypted, backed up and kept until you delete them."
              : fr
                ? "Chiffrés, sauvegardés et conservés jusqu'à ce que vous les supprimiez."
                : "Encrypted, backed up and kept until you delete them."}
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-card border border-hairline-void bg-paper-05 p-6 transition-colors hover:bg-paper-05"
            >
              <div className="flex size-11 items-center justify-center rounded-card bg-paper-10 text-paper-80">
                <item.Icon />
              </div>
              <div>
                <h3 className="text-lead tracking-body text-paper">{item.title}</h3>
                <p className="mt-1.5 text-sm text-paper-60">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <path d="M1 1l22 22" />
      <path d="M10.73 10.73A2 2 0 0 0 14 12" />
    </svg>
  );
}

function FileCheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function ReceiptTaxIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z" />
      <path d="M8 10h8M8 14h4" />
    </svg>
  );
}
