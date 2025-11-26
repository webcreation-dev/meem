import { RoyaltyCategory } from './royalty.interface';
const ROYALTIES: RoyaltyCategory[] = [
  {
    name: "Production d'eau Potable",
    activities: [
      {
        costPerUnit: 10,
        usage: 'Commercialisation d’eau thermale',
        unit: "Litre d'eau thermale",
      },
      {
        costPerUnit: 500,
        usage: 'Commercialisation d’eau conditionnée',
        unit: 'Mètre cube d’eau',
      },
      {
        costPerUnit: 2,
        usage: 'Services publics de l’eau',
        unit: 'Mètre cube d’eau',
      },
      {
        costPerUnit: 50,
        usage: 'Etablissement de tourisme',
        unit: 'Mètre cube d’eau',
      },
      {
        costPerUnit: 10,
        usage: 'PEA Privés, ONG et Assimilées',
        unit: 'Mètre cube d’eau',
      },
    ],
  },
  {
    name: 'Les activités minières et industrielles',
    activities: [
      {
        costPerUnit: 100,
        usage: 'Pour les cimenteries, mines, industries extractives etc',
        unit: 'Mètre cube d’eau',
      },
      {
        costPerUnit: 25,
        usage: 'Pour les Industries Agro-alimentaires',
        unit: 'Mètre cube d’eau',
      },
      {
        costPerUnit: 10,
        usage: 'Pour les Industries Pharmaceutiques',
        unit: 'Mètre cube d’eau',
      },
    ],
  },
  {
    name: 'Travaux de Génie Civil',
    activities: [
      {
        costPerUnit: 10,
        usage: 'Pour remblai exécuté',
        unit: 'Mètre cube de remblai',
      },
      {
        costPerUnit: 20,
        usage: 'Pour Béton mise en œuvre, toute classe de béton confondue',
        unit: 'Mètre cube de béton',
      },
      {
        costPerUnit: 15000,
        usage: 'Pour les routes en terre',
        unit: 'Kilomètre de route en terre',
      },
      {
        costPerUnit: 50000,
        usage: 'Pour les routes Bitumées',
        unit: 'Kilomètre de route bitumée',
      },
    ],
  },
  {
    name: "Modification du régime de l'eau",
    activities: [
      { costPerUnit: 0.22, usage: 'Eau Turbinée', unit: 'Mètre cube d’eau' },
    ],
  },
];

export default ROYALTIES;
