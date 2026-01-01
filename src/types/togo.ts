export interface Prefecture {
  name: string;
}

export interface Region {
  name: string;
  prefectures: Prefecture[];
}

export const togoRegions: Region[] = [
  {
    name: "Savanes",
    prefectures: [
      { name: "Kpendjal" },
      { name: "Oti" },
      { name: "Tandjouaré" },
      { name: "Tône" },
      { name: "Cinkassé" },
    ],
  },
  {
    name: "Kara",
    prefectures: [
      { name: "Assoli" },
      { name: "Bassar" },
      { name: "Bimah" },
      { name: "Dankpen" },
      { name: "Doufelgou" },
      { name: "Kéran" },
      { name: "Kozah" },
    ],
  },
  {
    name: "Centrale",
    prefectures: [
      { name: "Blitta" },
      { name: "Sotouboua" },
      { name: "Tchamba" },
      { name: "Tchaoudjo" },
    ],
  },
  {
    name: "Plateaux",
    prefectures: [
      { name: "Agou" },
      { name: "Amou" },
      { name: "Danyi" },
      { name: "Est-Mono" },
      { name: "Haho" },
      { name: "Kloto" },
      { name: "Moyen-Mono" },
      { name: "Ogou" },
      { name: "Wawa" },
      { name: "Akébou" },
      { name: "Anié" },
      { name: "Kpélé" },
    ],
  },
  {
    name: "Maritime",
    prefectures: [
      { name: "Avé" },
      { name: "Golfe" },
      { name: "Lacs" },
      { name: "Vo" },
      { name: "Yoto" },
      { name: "Zio" },
      { name: "Bas-Mono" },
    ],
  },
];
