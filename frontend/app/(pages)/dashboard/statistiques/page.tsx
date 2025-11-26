import React from "react";
import { ApiClient } from "@/client-api";
import { auth } from "@/auth";
import DepartementChart from "@/app/(pages)/dashboard/statistiques/components/departementChart";
import Link from "next/link";

interface CountOnType {
  type_demande: string;
  count: string;
}

interface countOnStatus {
  status: string | null;
  count: string;
}

export default async function Page() {
  const session = await auth();
  const getStats = await ApiClient.service.getStats(session?.user?.accessToken);

  return (
    <main className="container flex flex-1 flex-col mb-7 mx-4 ">
      <section className=" mt-4 px-6 ">
        <h2 className=" text-[16px] md:text-[25px] text-[#1B4176] uppercase font-semibold font-montserrat py-[25px]">
          STATISTIQUES DES DEMANDES
        </h2>
        <div className="flex flex-row gap-[24px] flex-wrap">
          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total Général
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              nombre de demande élaborée
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              {Number(
                getStats.applications.countOnType.find(
                  (item: CountOnType) => item.type_demande.includes("AUTORISATION")
                )?.count || 0
              ) +
                Number(
                  getStats.applications.countOnType.find(
                    (item: CountOnType) => item.type_demande.includes("EXPLOITATION")
                  )?.count || 0
                )}
            </p>
          </article>

          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Services
            </span>
            <h3 className="text-[#132E54] text-[20px] font-montserrat uppercase font-semibold">
              demande d’autorisation de réalisation
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              {getStats.applications.countOnType.find(
                (item: CountOnType) => item.type_demande.includes("AUTORISATION")
              )?.count || 0}
            </p>
          </article>
          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              demande d’autorisation d'exploitation
            </h3>
            <p className="text-[#1B4176] font-montserrat text-[49px] font-semibold">
              {getStats.applications.countOnType.find(
                (item: CountOnType) => item.type_demande.includes("EXPLOITATION")
              )?.count || 0}
            </p>
          </article>
        </div>
      </section>

      <section className=" mt-8 px-6 ">
        <h2 className="text-[25px] text-[#1B4176] uppercase font-semibold font-montserrat py-[25px]">
          DEMANDES VUES PAR ÉTAT
        </h2>
        <div className="flex flex-row flex-wrap gap-[24px]">
          <article className="bg-[#01E742] p-[24px] rounded-[10px] border hover:border-[#01E742] transition-all duration-200 hover:scale-105 flex flex-col justify-between w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total des services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              nombre total APPROUVÉ
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              {getStats.applications.countOnStatus.find(
                (item: countOnStatus) => item?.status === "ISSUED"
              )?.count || 0}
            </p>
            <Link
              href="/dashboard/demandes?status=ISSUED"
              className="text-[13px] w-[70%] text-center font-montserrat text-[#1B4176] font-medium bg-[#E9EFF4] p-[10px] rounded-[7px] hover:bg-[#4676FB69] transition-all duration-200"
            >
              Afficher l’historique
            </Link>
          </article>

          <article className="bg-[#FEC57B] p-[24px] rounded-[10px] border hover:border-[#FEC57B] transition-all duration-200 hover:scale-105 flex flex-col justify-between w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total des services
            </span>
            <h3 className="text-[#132E54] text-[20px] font-montserrat uppercase font-semibold">
              EN COURS DE TRAITEMENT
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              {getStats.applications.countOnStatus.find((item: countOnStatus) =>
                ["REQUESTED", null].includes(item.status)
              )?.count || 0}
            </p>
            <Link
              href="/dashboard/demandes?status=REQUESTED"
              className="text-[13px] w-[70%] text-center font-montserrat text-[#1B4176] font-medium bg-[#E9EFF4] p-[10px] rounded-[7px] hover:bg-[#4676FB69] transition-all duration-200"
            >
              Afficher l’historique
            </Link>
          </article>

          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total des services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              nombre total REJETÉ
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              {getStats.applications.countOnStatus.find(
                (item: countOnStatus) => item?.status === "REJECTED"
              )?.count || 0}
            </p>
            <Link
              href="/dashboard/demandes?status=REJECTED"
              className="text-[13px] w-[70%] text-center font-montserrat text-[#1B4176] font-medium bg-[#E9EFF4] p-[10px] rounded-[7px] hover:bg-[#4676FB69] transition-all duration-200"
            >
              Afficher l’historique
            </Link>
          </article>

          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total des services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              nombre total DE RELANCE
            </h3>
            <p className="text-[#1B4176] font-montserrat text-[49px] font-semibold">
              {getStats.applications.countOnStatus.find(
                (item: countOnStatus) => item?.status === "UPDATED"
              )?.count || 0}
            </p>
            <Link
              href="/dashboard/demandes?status=UPDATED"
              className="text-[13px] w-[70%] text-center font-montserrat text-[#1B4176] font-medium bg-[#E9EFF4] p-[10px] rounded-[7px] hover:bg-[#4676FB69] transition-all duration-200"
            >
              Afficher l’historique
            </Link>
          </article>
        </div>
      </section>

      <section className=" mt-8 px-6  ">
        <h2 className="text-[25px] text-[#1B4176] font-montserrat uppercase font-semibold py-[25px]">
          Les Redevances d'exploitation
        </h2>
        <DepartementChart data={getStats} />
        {/* <div className="flex flex-row flex-wrap gap-[24px]">
          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Total Général
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              nombre de requête élaborée
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              120190
            </p>
          </article>
          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              demande d’autorisation
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              1200
            </p>
          </article>
          <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] min-h-[200px]">
            <span className="text-[#6680A3] font-montserrat text-[16px]">
              Services
            </span>
            <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
              redevance d’exploitation
            </h3>
            <p className="text-[#1B4176] text-[49px] font-montserrat font-semibold">
              120190
            </p>
          </article>
        </div> */}
      </section>

      <div className="w-full mt-20 h-16 px-20 pt-6 pb-12 flex-col justify-center items-start gap-12 inline-flex">
        <div className="self-stretch text-center text-neutral-700 text-base font-medium font-montserrat ">
          Ministères de l’eau et des mines @ 2024. TOUS DROITS RÉSERVÉS.
        </div>
      </div>
    </main>
  );
}
