"use client";

import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useUserSelected } from "@/store/user-selected";

export default function Navigation({ id }: { id: string }) {
  const router = useRouter();
  const { application } = useUserSelected();

  return (
    <div className=" my-6 flex flex-row items-center gap-x-2 ">
      <button
        onClick={() => router.back()}
        className=" min-w-[45px] h-[45px] justify-center items-center flex bg-primary rounded-full "
      >
        <IoIosArrowBack size={20} className="text-white" />
      </button>
      <p className=" text-base flex font-montserrat text-[#0C0C0D] uppercase gap-1 font-semibold">
        <span>
          demande{" "}
          {application?.type_demande.includes("AUTORISATION")
            ? "d’autorisation"
            : "d'exploitation"}
        </span>
        <span>/</span>
        <span>{id}</span>
      </p>
    </div>
  );
}
