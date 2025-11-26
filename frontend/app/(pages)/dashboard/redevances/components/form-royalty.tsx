"use client";
import React from "react";
import { useUserSelected } from "@/store/user-selected";
// import { Application } from "@/store/user-selected";

export default function FormRoyaltyView() {
  const { application } = useUserSelected();
  //   console.log(application);

  return (
    <div className=" flex flex-1 flex-col ">
      <div className="w-[104px] h-10 p-2 bg-[#01E641] rounded-lg justify-center items-center gap-2 inline-flex">
        <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
          PAYé
        </div>
      </div>

      <h2 className="text-[#003867] text-[31px] font-montserrat font-semibold mt-2 ">
        Détails de la redevance
      </h2>
      <form className=" flex flex-1 mt-[38px] h-96 ">
        <div className="form-group w-full ">
          <div className="my-6 font-montserrat ">
            <div>
              <label
                htmlFor="name"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nom Entreprise
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.nom_entreprise}
                placeholder="Nom"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 my-6 font-montserrat ">
            <div>
              <label
                htmlFor="name"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nom du Promoteur
              </label>
              <input
                type="text"
                disabled={true}
                value={application?.nom_promoteur}
                placeholder="Nom"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
            <div>
              <label
                htmlFor="lastname"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Prenoms du Promoteur
              </label>
              <input
                type="text"
                placeholder="Prénom"
                disabled={true}
                value={application?.prenom_promoteur}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="my-6">
            <label htmlFor="" className="block mb-1 font-[500] text-[#21272A]">
              Activités de la structure
            </label>
            <textarea
              //   type="text"
              readOnly
              rows={3}
              placeholder="229200292029202920202"
              disabled={true}
              value={application?.activites_structure}
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 my-6">
            <div>
              <label
                htmlFor="nationalite "
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Categorie
              </label>
              <input
                type="text"
                placeholder="Béninoise"
                disabled={true}
                value={application?.categorie}
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 my-6">
            <div>
              <label
                htmlFor="Date"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Usage
              </label>
              <input
                disabled={true}
                value={application?.usage}
                type="text"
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
              value={application?.telephone}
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
              value={application?.Email}
              placeholder="demo@gmail.com"
              className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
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
            {/* <div>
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
            </div> */}
          </div>
        </div>
      </form>
    </div>
  );
}
