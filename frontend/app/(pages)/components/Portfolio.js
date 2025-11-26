import React, { useState } from "react";
import Lightbox from "react-18-image-lightbox";
import "react-18-image-lightbox/style.css";
import Link from "next/link";
import Image from "next/image";
import * as Unicons from "@iconscout/react-unicons";

/**
 * Portfolio section
 */
export default function Portfolio() {
  const [photoIndex, setActiveIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);

  const handleCLick = (index) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const projectList = [
    {
      image: "/images/portfolio/1.jpg",
      title: "Mockup Collection",
      subtext: "Branding",
    },
    {
      image: "/images/portfolio/2.jpg",
      title: "Mockup Collection",
      subtext: "Designing",
    },
    {
      image: "/images/portfolio/3.jpg",
      title: "Abstract images",
      subtext: "Abstract",
    },
    {
      image: "/images/portfolio/4.jpg",
      title: "Yellow bg with Books",
      subtext: "Books",
    },
    {
      image: "/images/portfolio/5.jpg",
      title: "Company V-card",
      subtext: "V-card",
    },
    {
      image: "/images/portfolio/6.jpg",
      title: "Mockup box with paints",
      subtext: "Photography",
    },
    {
      image: "/images/portfolio/7.jpg",
      title: "Coffee cup",
      subtext: "Cups",
    },
    {
      image: "/images/portfolio/8.jpg",
      title: "Pen and article",
      subtext: "Article",
    },
  ];
  return (
    <>
      <section
        style={{
          backgroundImage: `url(${"https://eservices-member.napsa.co.zm/images/login.png"})`,
        }}
        className="py-24 w-full table relative bg-center bg-cover"
      >
        <div className="absolute inset-0 bg-black opacity-80"></div>
        <div className="container relative">
          <div className="grid grid-cols-1 pb-8 text-center">
            <h3 className="mb-6 md:text-3xl text-2xl text-white font-medium">
              Autres services disponibles
            </h3>

            <p className="text-white opacity-50 max-w-xl mx-auto">
              Explorez une gamme complète de services pour simplifier vos
              interactions avec le ministère de l'eau. Du suivi de vos demandes
              à la gestion de vos droits, tout est centralisé pour un accès
              facile.
            </p>

            <div className="relative mt-10">
              <Link
                href="https://service-public.bj/public/services/department/IN00038"
                className="btn bg-orange-600 hover:bg-orange-700 border-orange-600 hover:border-orange-700 text-white rounded-md"
              >
                Voir plus
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
