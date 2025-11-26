"use client";
import React from "react";
import { useUserSelected } from "@/store/user-selected";
// import { Application } from "@/store/user-selected";

export default function FormRoyaltyView() {
  const { application } = useUserSelected();
  //   console.log(application);

  return (
    <div className=" flex flex-1 flex-col ">
            {application?.status === "REQUESTED" || !application?.status ? (
              <div className="w-[104px] h-10 p-2 bg-sky-900 rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-white text-[10px] font-semibold font-montserrat uppercase ">
                  SOUMIS
                </div>
              </div>
            ) : application?.status === "PENDING" ? (
              <div className="w-[104px] h-10 p-2 bg-[#FEC57B] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
                  ATTENTE DE PAIEMENT
                </div>
              </div>
            ) : application?.status === "COMPLETED" ? (
              <div className="w-[104px] h-10 p-2 bg-[#01E641] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
                  PAYÉ
                </div>
              </div>
            ) : null}

      <h2 className="text-[#003867] text-[31px] font-montserrat font-semibold mt-2 ">
        Détails de la cession
      </h2>
      <form className=" flex flex-1 mt-[38px] h-96 ">
        <div className="form-group w-full ">
          <div className="grid grid-cols-2 gap-4 my-6 font-montserrat ">
            <div>
              <label
                htmlFor="name"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nom du demandeur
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
                Prenoms du demandeur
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
            <label htmlFor="" className="block mb-1 font-[500] text-[#21272A]">
              Description
            </label>
            <textarea
              //   type="text"
              readOnly
              rows={3}
              placeholder=""
              disabled={true}
              value={application?.description}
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
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
