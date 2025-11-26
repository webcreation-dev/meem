"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function PageRenvoie() {
  const router = useRouter();
  return (
    <main className="container mx-auto py-6 mb-4">
      <div className="w-full h-[474px] pt-4 pb-10 rounded-[10px] border border-slate-500 flex-col gap-[25px]">
        <div className="text-zinc-400 px-4 text-base font-semibold font-montserrat uppercase">
          Commentaires
        </div>
        <textarea className=" flex flex-1 h-full resize-none focus:outline-none bg-transparent py-5 font-montserrat text-base px-4 w-full "></textarea>
      </div>
      <div className="flex mt-6 flex-col space-y-4">
        <button className="bg-[#FEC57B] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full flex justify-center rounded-[10px] text-[16px] font-semibold">
          renvoyer pour modification
        </button>
        <button
          onClick={() => router.back()}
          className="bg-[#E8ECF1] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full rounded-[10px] text-[16px] font-semibold"
        >
          annuler
        </button>
      </div>
    </main>
  );
}
