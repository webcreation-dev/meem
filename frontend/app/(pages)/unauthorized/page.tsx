"use client";

import React from 'react'
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";

export default function page() {
  return (
    <main className="flex h-screen flex-col text-white text-base font-semibold font-montserrat uppercase justify-center items-center relative bg-primary ">
        Vous ne disposez pas des autorisations requises pour poursuivre.
        <Link
            href="/"
            onClick={async () => {
              await signOut({ callbackUrl:
                `${process.env.NEXT_PUBLIC_BACKEND_API}users/logout` });
            }}
            className="h-16 hidden mt-6 justify-start items-start lg:flex"
          >
            <div className="grow shrink basis-0 px-2 self-stretch py-5 bg-rose-50 rounded-[5px] border-l-2 border-b border-slate-100 justify-start items-center gap-2 flex">
              <div className="w-6 h-6 relative">
                <Image
                  className=" object-contain object-center "
                  src="/ph_power-light.svg"
                  alt="Search"
                  priority
                  fill={true}
                />
              </div>
              <div className="grow shrink basis-0 text-red-500 text-base font-medium font-montserrat leading-none">
                Déconnexion
              </div>
            </div>
          </Link>
    </main>
  )
}
