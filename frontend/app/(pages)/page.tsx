'use client'
import React from 'react';
import { useEffect, useState } from "react";
import { use } from 'react';
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
// import { Link } from "react-scroll";
// import * as Unicons from "@iconscout/react-unicons";
import "../assets/css/tailwind.css";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Portfolio from "./components/Portfolio";
// import "../assets/scss/tailwind.scss";
// import "../assets/scss/icons.scss";

const PUBLIC_AUTH_URL = `${process.env.NEXT_PUBLIC_AUTH_URL}`;
const NEXT_PUBLIC_BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}`;

export default function Home({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const {token} = use(searchParams);
  //const token = searchParams.get("token");

  const [isOpen, setMenu] = useState(true);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", () => {
        setScroll(window.scrollY > 50);
      });
    }
    return () => {
      window.removeEventListener("scroll", windowScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMenu(!isOpen);
  };

  useEffect(() => {
    if (token) {
      signIn("credentials", {
        token: token,
        callbackUrl: NEXT_PUBLIC_BASE_URL + "dashboard",
      });
    }
  }, [token]);

  if (token) {
    return (
      <main className="flex h-screen flex-col text-white text-base font-semibold font-montserrat uppercase justify-center items-center relative bg-primary ">
        Connexion en cours ...
      </main>
    );
  } else {
    return (
      <div className="font-rubik text-base text-slate-900 dark:text-white bg-white dark:bg-slate-900">
        <div>
          <nav className={`${scroll ? "is-sticky" : ""} navbar `} id="navbar">
            <div className="container flex flex-wrap items-center justify-between ">
              <Link
                className="navbar-brand  relative w-[120px] sm:w-[200px] h-[64px]"
                href="/"
              >
                {/* <span className="inline-block dark:hidden"> */}
                {/* <Image
                  src={"/dbfd52939c98f7af7781941f83210b94.png"}
                  className="l-dark"
                  alt=""
                  width="105"
                  height={24}
                /> */}
                {/* <Image
                    src={"/dbfd52939c98f7af7781941f83210b94.png"}
                    className="l-light bg-red-500 sm:hidden "
                    alt=""
                    width="200"
                    height={65}
                  /> */}
                {/* </span> */}
                <Image
                  src={"/dbfd52939c98f7af7781941f83210b94.png"}
                  className=" object-contain object-center "
                  alt="Ministère de l'eau Logo"
                  priority
                  fill={true}
                />
              </Link>

              <div className="nav-icons flex items-center lg_992:order-2 ms-auto">
                <ul className="list-none menu-social mb-0">
                  <li className="inline ms-1">
                    <Link
                      href={PUBLIC_AUTH_URL}
                      className=" mt-4 md:px-10 px-3 md:py-6 py-2 bg-sky-900 rounded-[10px] justify-center items-center gap-2 inline-flex"
                    >
                      <div className="text-white text-[13px] font-semibold font-montserrat uppercase">
                        identifiez-vous
                      </div>
                    </Link>
                  </li>
                  {/* <li className="inline ms-1">
                    <Link to="#">
                      <span className="login-btn-primary">
                        <span className="btn btn-sm btn-icon p-1.5 rounded-full bg-orange-600 hover:bg-orange-700 border-orange-600 hover:border-orange-700 text-white">
                          <Unicons.UilTwitter />
                        </span>
                      </span>
                      <span className="login-btn-light">
                        <span className="btn btn-sm btn-icon p-1.5 rounded-full bg-gray-50 hover:bg-gray-200 dark:bg-slate-900 dark:hover:bg-gray-700 hover:border-gray-100 dark:border-gray-700 dark:hover:border-gray-700">
                          <Unicons.UilTwitter />
                        </span>
                      </span>
                    </Link>
                  </li>
                  <li className="inline ms-1">
                    <Link to="#">
                      <span className="login-btn-primary">
                        <span className="btn btn-sm btn-icon p-1.5 rounded-full bg-orange-600 hover:bg-orange-700 border-orange-600 hover:border-orange-700 text-white">
                          <Unicons.UilInstagram />
                        </span>
                      </span>
                      <span className="login-btn-light">
                        <span className="btn btn-sm btn-icon p-1.5 rounded-full bg-gray-50 hover:bg-gray-200 dark:bg-slate-900 dark:hover:bg-gray-700 hover:border-gray-100 dark:border-gray-700 dark:hover:border-gray-700">
                          <Unicons.UilInstagram />
                        </span>
                      </span>
                    </Link>
                  </li> */}
                </ul>
                {/* <button
                  type="button"
                  className="collapse-btn inline-flex items-center ms-3 text-dark dark:text-white lg_992:hidden"
                  onClick={toggleMenu}
                >
                  <span className="sr-only">Navigation Menu</span>
                  <i className="mdi mdi-menu mdi-24px"></i>
                </button> */}
              </div>

              {/* <div
                className={`${
                  isOpen === true ? "hidden" : "block"
                } navigation lg_992:order-1 lg_992:flex`}
                id="menu-collapse"
              > */}
              {/* <ul className="navbar-nav nav-light" id="navbar-navlist">
                  <Link
                    className="nav-item"
                    to="home"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Home</span>
                  </Link>
                  <Link
                    className="nav-item"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                    to="about"
                  >
                    <span className="nav-link">About us</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="features"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Services</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="portfolio"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Portfolio</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="testi"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Review</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="pricing"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Pricing</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="blog"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Blog</span>
                  </Link>
                  <Link
                    className="nav-item"
                    to="contact"
                    activeclassname="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  >
                    <span className="nav-link">Contact us</span>
                  </Link>
                </ul> */}
              {/* </div> */}
            </div>
          </nav>
          <section
            style={{
              backgroundImage: `url(https://eservices-member.napsa.co.zm/images/login.png)`,
            }}
            className="py-36 lg:py-64 w-full table relative bg-no-repeat bg-center bg-cover"
            id="home"
          >
            <div
              className="absolute inset-0 bg-black opacity-50"
              aria-hidden="true"
            ></div>
            <div className="container relative z-1">
              <div className="grid grid-cols-1 mt-12">
                <h4 className="text-white lg:text-5xl text-4xl lg:leading-normal leading-normal font-medium mb-7 position-relative">
                  Le Ministère de l'énergie, de l’eau et
                  <br />
                  des mines, au plus près de vous.
                </h4>

                <p className="text-white opacity-50 mb-0 max-w-2xl text-lg">
                  Découvrez nos solutions numériques pour une gestion simplifiée
                  de vos besoins en eau et une transparence accrue.
                </p>

                <div className="relative mt-10">
                  <Link
                    href="#e-services"
                    className="btn bg-orange-600 hover:bg-orange-700 border-orange-600 hover:border-orange-700 text-white rounded-md"
                  >
                    Nos e-services
                  </Link>
                </div>
              </div>
            </div>
            <div className="absolute lg:w-1/2 md:w-4/6 w-full h-full bg-gradient-to-t to-primary from-primary-700 md:opacity-100 opacity-80 top-0"></div>
          </section>
        </div>
        <Services />
        <Portfolio />
        <Footer />
      </div>
    );
  }
}
function windowScroll(this: Window, ev: Event) {
  throw new Error("Function not implemented.");
}
