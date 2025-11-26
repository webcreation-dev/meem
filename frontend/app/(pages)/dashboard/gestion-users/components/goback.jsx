"use client";
import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useRouter } from "next/navigation";

export default function Goback({ returnText }) {
  const router = useRouter();
  return (
    <div className=" my-6 flex flex-row items-center gap-x-3 ">
      <button
        onClick={() => router.back()}
        className=" w-[45px] h-[45px] justify-center items-center flex bg-primary rounded-full "
      >
        <IoIosArrowBack size={20} className="text-white" />
      </button>
      <p className=" text-base flex font-montserrat text-[#0C0C0D] uppercase gap-1 font-semibold">
        {returnText}
      </p>
    </div>
  );
}
