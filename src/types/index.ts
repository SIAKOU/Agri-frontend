import { togoRegions } from './togo';

export const SubSectorName = {
  VEGETAL: "Sous-secteur végétal",
  ANIMAL: "Sous-secteur animal",
  HALIEUTIQUE: "Sous-secteur halieutique",
  FORESTIER: "Sous-secteur forestier",
} as const;

export type SubSectorName = typeof SubSectorName[keyof typeof SubSectorName];

export interface Indicator {
  name: string;
  subIndicators: string[];
}

export interface Actor {
  name: string;
}

export interface SubSector {
  name: SubSectorName;
  actors: Actor[];
  indicators: Indicator[];
}

export const subSectors: SubSector[] = [
  {
    name: SubSectorName.VEGETAL,
    actors: [
      { name: "Producteurs individuels / exploitations familiales" },
      { name: "Coopératives agricoles" },
      { name: "Transformateurs artisanaux / semi-industriels" },
      { name: "Collecteurs et commerçants" },
      { name: "Travailleurs saisonniers" },
      { name: "Femmes transformatrices et jeunes entrepreneurs" },
    ],
    indicators: [
      {
        name: "Comptes d’exploitation",
        subIndicators: ["chiffre d’affaires", "charges", "marge brute", "bénéfice net…"],
      },
      {
        name: "Revenus",
        subIndicators: ["mensuels/annuels par ménage agricole."],
      },
    ],
  },
  {
    name: SubSectorName.ANIMAL,
    actors: [
      { name: "Éleveurs (bovins, ovins, caprins, volailles, porcins)" },
      { name: "Coopératives d’éleveurs" },
    ],
    indicators: [
      {
        name: "Comptes d’exploitation",
        subIndicators: ["ventes", "coûts d’aliment", "soins vétérinaires", "transport."],
      },
    ],
  },
  {
    name: SubSectorName.HALIEUTIQUE,
    actors: [
      { name: "Pêcheurs artisanaux et industriels" },
      { name: "Mareyeurs (collecteurs)" },
    ],
    indicators: [
      {
        name: "Comptes d’exploitation",
        subIndicators: ["revenus bruts", "coûts (carburant, glace, filets, licences)."],
      },
    ],
  },
  {
    name: SubSectorName.FORESTIER,
    actors: [
      { name: "Exploitants forestiers" },
      { name: "Collecteurs de produits forestiers non ligneux (PFNL : karité, miel, noix, plantes)" },
    ],
    indicators: [
      {
        name: "Comptes d’exploitation",
        subIndicators: ["ventes de bois/PFNL", "coûts", "transport", "taxes."],
      },
    ],
  },
];

export { togoRegions };
