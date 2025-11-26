import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  id?: number | string;
  isDeleted?: boolean;
  createdAt?: string; // Représente une date sous forme de chaîne de caractères
  updatedAt?: string; // Représente une date sous forme de chaîne de caractères
  firstName?: string;
  lastName?: string;
  email?: string ;
  roles?: string[]; // Un tableau de chaînes de caractères
  isActive?: boolean;
};

export type Stage = {
  id?: number;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  order?: number;
  name?: string;
  comment?: string|null;
  webhookStatus?: boolean;
  webhookResponse?: null;
  user?: User | null;
} | null;

export type Application = {
  id: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  application_ref: string;
  application_id: string;
  officialDocument: string ;
  status: null | string;
  type_demande: string;
  citizenPortalToken: null;
  zip: null;
  files: null | string[];
  intitule_activite: string;
  prenom: string;
  nom: string;
  numero_cip_cin_passeport: string;
  numero_dossier: string;
  nationalite: string;
  date_naissance: string | number | readonly string[] | undefined;
  lieu_naissance: string;
  date_reception: string;
  numero_telephone: string;
  email: string;
  nom_structure: string;
  statut_juridique: string;
  numero_registre_commerce: string;
  certificat_conformite_environnementale: string;
  commune: string;
  arrondissement: string;
  description?: string;
  village_quartier: string;
  latitude_X: string;
  longitude_Y: string;
  titre_foncier: boolean;
  titre_justificatif_propriete: boolean;
  bail: boolean;
  delivree_par_maire: boolean;
  nombre_ouvrage: string;
  debit_sollicite_m3_j: string;
  volume_journalier_estime: string;
  forage: boolean;
  puits: boolean;
  bassin: boolean;
  digue: boolean;
  retenue: boolean;
  piezometre: boolean;
  agricole: boolean;
  industriel: boolean;
  genie_civil: boolean;
  touristique: boolean;
  mixte_ou_autre: string;
  stages?: Stage[];
  lastStage?: Stage;
  nom_entreprise?: string;
  nom_promoteur?: string;
  prenom_promoteur?: string;
  activites_structure?: string;
  telephone?: string;
  Email?: string;
  categorie?: string;
  usage?: string;
  volume?: string;
  amount?: string | number;
  montant_final?: string;
  type_ouvrage?: string;
};

type UserSelected = {
  user: User | null;
  setUser: (payload?: null) => void;
  setApplication: (payload?: Application | null) => void;
  application: Application | null;
};

export const useUserSelected = create<UserSelected>()(
  persist(
    (set) => ({
      user: null,
      application: null,
      setApplication: (payload) =>
        set(
          produce((state) => {
            state.application = payload;
          })
        ),
      setUser: (payload) =>
        set(
          produce((state) => {
            state.user = payload;
          })
        ),
    }),
    {
      name: "selected-user",
      //   partialize: (state) =>
      //     Object.fromEntries(
      //       Object.entries(state).filter(
      //         ([key]) => !["stepperOnboard"].includes(key)
      //       )
      //     ),
    }
  )
);
