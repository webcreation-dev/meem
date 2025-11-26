"use client";

import React from "react";
// import Image from "next/image";
import { useUserSelected } from "@/store/user-selected";
import { MdWaterDrop } from "react-icons/md";
import { MdPriceCheck } from "react-icons/md";
// import { Stage } from "@/store/user-selected";
// import { Application } from "@/store/user-selected";

export default function ActionRoyalty() {
  const { application } = useUserSelected();

  return (
    <>
      <div className=" w-[400px] ">
        <div className="container mx-auto py-6 mb-4">
          <div>
            {/* <div className="w-full h-[124px] py-4 mb-3 bg-white rounded-sm border border-slate-200 flex-col justify-start items-center gap-5 inline-flex">
              <div className="w-12 h-12 relative">
                <Image
                  className=" object-contain object-center "
                  src="/inbox.svg"
                  alt="inbox"
                  priority
                  fill={true}
                />
              </div>
              <div className="flex-col justify-start items-center gap-1 flex">
                <div className="w-full text-center text-neutral-950 text-base font-normal font-montserrat leading-normal">
                  Fichier déposé
                </div>
              </div>
            </div> */}

            <div className="list bg-[#FAFAFA] shadow p-2 rounded-lg my-5">
              <p className="flex space-x-2 items-center">
                <span className="text-[#1B4176]">
                  <MdWaterDrop size={25} />
                </span>
                <span className="text-[#0C0C0D] break-all font-semibold text-[16px]">
                  Volume
                </span>
              </p>

              <div className="text-[#1B4176] flex space-x-4 items-center mt-2">
                <span className="flex space-x-2 items-center">
                  <span></span>
                  <span className="text-[22px] font-semibold">
                    {application?.volume} m3
                  </span>
                </span>
              </div>
            </div>

            <div className="list bg-[#FAFAFA] shadow p-2 rounded-lg my-5">
              <p className="flex space-x-2 items-center">
                <span className="text-[#1B4176]">
                  <MdPriceCheck size={25} />
                </span>
                <span className="text-[#0C0C0D] break-all font-semibold text-[16px]">
                  Montant
                </span>
              </p>

              <div className="text-[#1B4176] flex space-x-4 items-center mt-2">
                <span className="flex space-x-2 items-center">
                  <span></span>
                  <span className="text-[22px] font-semibold">
                    {application?.montant_final} fcfa
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
