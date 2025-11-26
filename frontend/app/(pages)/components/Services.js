import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Unicons from "@iconscout/react-unicons";

export default function Services() {
  const team = [
    {
      title: "Demande d'autorisation d'exploitation/ de réalisation",
      Icon: Unicons.UilAdjustCircle,
      href: "#",
      subtext:
        "Déposez en ligne votre demande d'autorisation pour exploiter ou réaliser des projets liés aux ressources naturelles, conformément à la réglementation. Suivez l'évolution de votre dossier et recevez une réponse des autorités, sans vous déplacer.",
    },
    {
      title: "Paiement des redevances d'exploitation",
      Icon: Unicons.UilCircuit,
      href: "#",
      subtext:
        "Facilitez vos paiements en ligne des redevances liées à l'exploitation des ressources hydriques. Un service rapide et sécurisé pour respecter vos obligations.",
    },
    // {
    //   title: "Demande d'autorisation",
    //   Icon: Unicons.UilFire,
    //   href: "#",
    //   subtext:
    //     "Effectuez vos demandes d'autorisation d'exploitation en quelques clics. Ce service vous permet de déposer, suivre et obtenir les autorisations nécessaires rapidement.",
    // },
    // {
    //   title: "Autres services en ligne disponibles",
    //   Icon: Unicons.UilShoppingBasket,
    //   href: "https://service-public.bj/public/services/department/IN00038",
    //   subtext:
    //     "Explorez une gamme complète de services pour simplifier vos interactions avec le ministère de l'eau. Du suivi de vos demandes à la gestion de vos droits, tout est centralisé pour un accès facile.",
    // },
  ];

  return (
    <>
      {/* Start */}
      <section id="e-services" className="relative md:py-24 py-16">
        <div className="container lg mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 pb-8 items-center">
            <div>
              <h6 className=" text-primary text-base font-medium uppercase mb-2">
                Nos services
              </h6>
              <h3 className="mb-4 md:text-2xl text-xl font-medium dark:text-white md:mb-0">
                Accédez aux services en ligne du Ministère <br /> de l'énergie,
                de l'eau et des mines
              </h3>
            </div>

            <div>
              <p className="text-slate-400 dark:text-slate-300 max-w-xl">
                Effectuez vos paiements, demandes et autorisations en lien avec
                l'exploitation des ressources hydriques.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 gap-6">
            {team.map((item, key) => {
              const Icon = item.Icon;
              return (
                <div
                  key={key}
                  className={`features p-6 ${
                    key % 2 === 0
                      ? "hover:shadow-xl hover:shadow-slate-100 dark:hover:shadow-slate-800"
                      : "shadow-xl shadow-slate-100 dark:shadow-slate-800"
                  } transition duration-500 rounded-3xl mt-8`}
                >
                  <div className="w-20 h-20 bg-primary-600/5 text-primary rounded-xl text-3xl flex align-middle justify-center items-center shadow-sm">
                    {/* <Icon width="30px" height="30px" /> */}
                  </div>

                  <div className="content mt-7">
                    <Link
                      href="#"
                      className="text-lg hover:text-orange-500 dark:text-white dark:hover:text-orange-500 transition-all duration-500 ease-in-out font-medium"
                    >
                      {item.title}
                    </Link>
                    <p className="text-slate-400 mt-3">{item.subtext}</p>

                    <Link
                      href={item.href}
                      className="mt-5 inline-flex  btn btn-link hover:text-orange-500 dark:hover:text-orange-500 after:bg-orange-600 dark:text-white transition duration-500"
                    >
                      <span>Accéder</span>
                      <Unicons.UilArrowRight width="16px" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
