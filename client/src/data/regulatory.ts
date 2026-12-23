export interface RegulatoryArticle {
  num: string;
  text: string;
}

export const articles: RegulatoryArticle[] = [
  { num: "Article 61", text: "Les opérations d'urbanisme sont initiées conformément aux prescriptions du schéma directeur d'urbanisme, des plans d'urbanisme directeur, des schémas de structure et des plans d'urbanisme de détail." },
  { num: "Article 76", text: "Les projets d'aménagement sont dressés par un urbaniste agréé et inscrit à l'Ordre national des urbanistes de Côte d'Ivoire." },
  { num: "Article 282", text: "Réaliser une opération d'urbanisme sans l'approbation préalable de l'autorité compétente est puni de deux mois à deux ans d'emprisonnement et de 2 à 20 millions FCFA d'amende." },
];

export const risks: string[] = [
  "Refus d'approbation du lotissement par le Ministère",
  "Poursuites pénales, interruption des travaux et remise en l'état des lieux (articles 282 et 283)",
  "Refus de l'arrêté de concession définitive (ACD) à vos acquéreurs, faute de lotissement approuvé (article 224)",
  "Litiges fonciers coûteux avec les acquéreurs",
  "Atteinte grave à votre réputation professionnelle",
];
