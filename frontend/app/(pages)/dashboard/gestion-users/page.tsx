import React from "react";
import ListUser from "./components/list-user";
import { ApiClient } from "@/client-api";
import Link from "next/link";
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  const getRole = await ApiClient.user.getAllRole(session?.user?.accessToken);
  return (
    <div className=" w-full flex-col flex ">
      <div className="flex ">
        <Link
          // onClick={() => setFilter(null)}
          href="/dashboard/gestion-users/add"
          className="px-4 py-3 group mt-5 mx-[5%] hover:bg-[#496791] rounded-[10px] justify-center items-center gap-2 flex bg-sky-900 "
        >
          <div
            className={
              "group-hover:text-white text-base font-semibold font-montserrat uppercase text-white "
            }
          >
            Ajouter un utilisateur
          </div>
        </Link>
      </div>
      <ListUser roleGet={getRole} />
      <div className="w-full mt-32 text-center text-neutral-700 text-base font-medium font-montserrat ">
        Ministères de l’eau et des mines @ 2024. TOUS DROITS RÉSERVÉS.
      </div>
    </div>
  );
}
