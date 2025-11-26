"use client";
import React, { useLayoutEffect } from "react";
import { useUserSelected } from "@/store/user-selected";
import { Application } from "@/store/user-selected";
import { Chip } from "@nextui-org/chip";

const titreDeProprieteData = [
  {
    key: "titre_foncier",
    name: "Titre foncier",
  },
  {
    key: "titre_justificatif_propriete",
    name: "Titre justificatif propriété",
  },
  {
    key: "bail",
    name: "Bail",
  },
  {
    key: "delivree_par_maire",
    name: "Délivrée par maire",
  },
];

const typeData = [
  {
    key: "forage",
    name: "Forage",
  },
  {
    key: "puits",
    name: "Puits",
  },
  {
    key: "bassin",
    name: "Bassin",
  },
  {
    key: "digue",
    name: "Digue",
  },
  {
    key: "retenue",
    name: "Retenue",
  },
  {
    key: "piezometre",
    name: "Piezometre",
  },
  {
    key: "agricole",
    name: "Agricole",
  },
  {
    key: "industriel",
    name: "Industriel",
  },

  {
    key: "genie_civil",
    name: "Génie civil",
  },
  {
    key: "touristique",
    name: "Touristique",
  },
  {
    key: "mixte_ou_autre",
    name: "Mixte ou autre",
  },
];

export default function FormView({
  applicationGet,
}: {
  applicationGet: Application;
}) {
  const { application, setApplication } = useUserSelected();
  useLayoutEffect(() => {
    if (applicationGet) {
      setApplication(applicationGet);
    }
  }, [applicationGet]);

  const filteredtitreDeProprieteChips = application
    ? titreDeProprieteData.filter(
        (chip) => application[chip.key as keyof Application]
      )
    : null;

  const filteredTypeChips = application
    ? typeData.filter((chip) => { const value = application[chip.key as keyof Application]; return value === true })
    : null;

  return (
    <div className=" flex flex-1 flex-col ">
      {application?.status === "REQUESTED" || !application?.status ? (
        <div className="w-[104px] h-10 p-2 bg-sky-900 rounded-lg justify-center items-center gap-2 inline-flex">
          <div className="text-white text-[10px] font-semibold font-montserrat uppercase ">
            En cours
          </div>
        </div>
      ) : application?.status === "UPDATED" ? (
        <div className="w-[104px] h-10 p-2 bg-[#FEC57B] rounded-lg justify-center items-center gap-2 inline-flex">
          <div className=" text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
            RENVOYÉ
          </div>
        </div>
      ) : application?.status === "ISSUED" ? (
        <div className="w-[104px] h-10 p-2 bg-[#01E641] rounded-lg justify-center items-center gap-2 inline-flex">
          <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
            VALIDÉ
          </div>
        </div>
      ) : application?.status === "REJECTED" ? (
        <div className="w-[104px] h-10 p-2 bg-[#FF3737] rounded-lg justify-center items-center gap-2 inline-flex">
          <div className="text-white text-[10px] font-semibold font-montserrat uppercase ">
            REJETÉ
          </div>
        </div>
      ) : null}
      <h2 className="text-[#003867] text-[31px] font-montserrat font-semibold mt-2 ">
        Détails de la demande d’autorisation
      </h2>
      <form className=" flex flex-1 mt-[38px] h-96 ">
        <div className="form-group w-full ">
          <div className="grid grid-cols-2 gap-4 my-6 font-montserrat ">
            <div>
              <label
                htmlFor="name"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nom
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.nom}
                placeholder="Nom"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="lastname"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Prenoms
              </label>
              <input
                type="text"
                placeholder="Prénom"
                disabled={true}
                value={application?.prenom}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="my-6">
            <label
              htmlFor="CIP"
              className="block mb-1 font-[500] text-[#21272A]"
            >
              N° CIP/CIN ou Passeport
            </label>
            <input
              type="text"
              placeholder="229200292029202920202"
              disabled={true}
              value={application?.numero_cip_cin_passeport}
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 my-6">
            <div>
              <label
                htmlFor="nationalite "
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nationalité
              </label>
              <input
                type="text"
                placeholder="Béninoise"
                disabled={true}
                value={application?.nationalite}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="Date"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Date et Lieu de naissance
              </label>
              <input
                disabled={true}
                value={application?.date_naissance}
                type="date"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="my-6">
            <label
              htmlFor="phone"
              className="block mb-1 font-[500] text-[#21272A]"
            >
              Numéro de téléphone
            </label>
            <input
              type="text"
              disabled={true}
              value={application?.numero_telephone}
              placeholder="22900000000"
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
          <div className="my-6">
            <label
              htmlFor="email"
              className="block mb-1 font-[500] text-[#21272A]"
            >
              Email
            </label>
            <input
              type="email"
              disabled={true}
              value={application?.email}
              placeholder="demo@gmail.com"
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div>
              <label
                htmlFor="commune"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Commune
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.commune}
                // placeholder="demo@gmail.com"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
              {/* <select
                id="commune"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              >
                <option value="cotonou">Cotonou</option>
                <option value="porto-novo">Porto-Novo</option>
                <option value="parakou">Parakou</option>
                <option value="abomey">Abomey</option>
                <option value="natitingou">Natitingou</option>
              </select> */}
            </div>
            <div>
              <label
                htmlFor="arrondissement"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Arrondissement
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.arrondissement}
                // placeholder="demo@gmail.com"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
              {/* <select
                id="arrondissement"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              >
                <option value="vedoko">Védoko</option>
                <option value="akpakpa">Akpakpa</option>
                <option value="gbegamey">Gbégamey</option>
                <option value="pk3">PK3</option>
                <option value="sikekodji">Sikekodji</option>
              </select> */}
            </div>
            <div>
              <label
                htmlFor="village"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Village / Quartier
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.village_quartier}
                // placeholder="demo@gmail.com"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div>
              <label
                htmlFor="coordoneeX"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Coordonnées géographiques / Latitude (X)
              </label>
              <input
                type="text"
                placeholder="5.5555555555555"
                disabled={true}
                value={application?.latitude_X}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="coordoneeY"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Coordonnées géographiques / Longitude (Y)
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.longitude_Y}
                placeholder="2.66666666666"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div>
              <label
                htmlFor="coordoneeX"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nombre d'ouvrage
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.nombre_ouvrage}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="coordoneeX"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Débit sollicité m3/jour
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.debit_sollicite_m3_j}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="coordoneeY"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Volume Journalier Estimé m3/jour
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.volume_journalier_estime}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="my-6">
            <label
              htmlFor="propriete"
              className="block mb-1 font-[500] text-[#21272A]"
            >
              Titre de propriété du terrain
            </label>

            <div className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] pt-[14px] pb-[14px] ">
              {filteredtitreDeProprieteChips?.map((titre, key) => (
                <Chip
                  key={"titre-propriété" + key}
                  color="primary"
                  className=" m-1 "
                >
                  {titre.name}
                </Chip>
              ))}
            </div>
          </div>

          <div className="my-6">
            <label
              htmlFor="ouvrage"
              className="block mb-1 font-[500] text-[#21272A]"
            >
              Type ouvrage
            </label>
            <input
              type="text"
              disabled={true}
              value={application?.type_ouvrage}
              placeholder="----"
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
