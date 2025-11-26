"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
// import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useControlLayout } from "@/store/control-layout";
import { CiMenuBurger } from "react-icons/ci";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownSection,
  DropdownItem,
} from "@nextui-org/dropdown";
import { useSearch } from "@/store/search-bar";
import debounce from "lodash.debounce";
import { usePathname } from "next/navigation";

export default function navbar() {
  const inputRef = useRef(null);
  const { setSearchKey, searchKey } = useSearch();
  const { data, status } = useSession();
  const { setCollapsed, setToggled } = useControlLayout();
  const pathname = usePathname();
  

  const handleChange = (e) => {
    setSearchKey(e.target.value);
  };

  const debouncedResults = useMemo(() => {
    return debounce(handleChange, 500);
  }, []);

  useEffect(() => {
    setSearchKey(null);
    if (inputRef.current) {
      inputRef.current.value = ""; // Définit la valeur de l'input
    }
    return () => {
      debouncedResults.cancel();
    };
  }, [pathname]);

  return (
    <div className="w-full md:h-[91px] md:px-[30px] px-8 bg-white flex-col justify-center items-center inline-flex">
      <div className="w-full grow shrink basis-0 justify-between items-center inline-flex">
        {/* <div className=" relative w-[180px] h-[57px] ">
          <Image
            className=" object-contain object-center "
            src="/dbfd52939c98f7af7781941f83210b94.png"
            alt="Ministère de l'eau Logo"
            priority
            fill={true}
          />
        </div> */}

        <button
          onClick={() => setCollapsed()}
          className=" min-w-11 hidden lg:flex min-h-11 rounded-md justify-center items-center bg-[#1B4176]"
        >
          <CiMenuBurger color="white" />
        </button>

        {/* bouuton mobile */}
        <button
          onClick={() => {
            setCollapsed(false), setToggled(true);
          }}
          className=" min-w-11 lg:hidden flex min-h-11 rounded-md justify-center items-center bg-[#1B4176]"
        >
          <CiMenuBurger color="white" />
        </button>

        {["/dashboard/demandes", "/dashboard/redevances", "/dashboard/cessions", "/dashboard/gestion-users"].includes(pathname) &&
          <div className="h-[50px] hidden px-4 md:w-[40%] md:flex bg-neutral-50 rounded border border-neutral-200 justify-between items-center">
            <input
              placeholder="Faites une recherche"
              ref={inputRef}
              onChange={debouncedResults}
              type="text"
              className="text-zinc-400 h-full bg-transparent focus:outline-none flex-1 text-base font-semibold font-montserrat leading-normal"
            />
            <div className="w-6 h-6 ml-2 relative">
              <Image
                className=" object-contain object-center "
                src="/Frame 9.svg"
                alt="Search"
                priority
                fill={true}
              />
            </div>
          </div>
        }

        <div className="h-28 py-6 justify-center items-center gap-[30px] flex">
          <div className=" cursor-pointer hidden max-w-[200px] min-w-[130px] justify-start items-center gap-3 lg:flex">
            <div className="min-w-[42px] h-[42px] rounded-full overflow-hidden relative">
              <Image
                className=" object-cover object-top "
                src="/fe214ff6c33646ebd3e990e7545835dc.png"
                alt="Search"
                priority
                fill={true}
              />
            </div>
            <div className="justify-start items-center gap-1 flex">
              <div className="text-black/80 text-base font-medium font-montserrat leading-normal">
                {status === "authenticated"
                  ? data?.user?.firstName + " " + data?.user?.lastName
                  : null}
              </div>
              {/* <div className="w-6 h-6 relative">
                <Image
                  className=" object-contain object-center "
                  src="/Frame 10.svg"
                  alt="Search"
                  priority
                  fill={true}
                />
              </div> */}
            </div>
          </div>

          <div className=" flex lg:hidden ">
            <Dropdown
              classNames={{
                content: "bg-white",
              }}
            >
              <DropdownTrigger>
                <div className=" cursor-pointer max-w-[200px] min-w-[130px] justify-start items-center gap-3 flex">
                  <div className="min-w-[42px] h-[42px] rounded-full overflow-hidden relative">
                    <Image
                      className=" object-cover object-top "
                      src="/fe214ff6c33646ebd3e990e7545835dc.png"
                      alt="Search"
                      priority
                      fill={true}
                    />
                  </div>
                  <div className="justify-start items-center gap-1 flex">
                    <div className="text-black/80 text-base font-medium font-montserrat leading-normal">
                      {status === "authenticated"
                        ? data?.user?.firstName + " " + data?.user?.lastName
                        : null}
                    </div>
                    <div className="w-6 h-6 relative">
                      <Image
                        className=" object-contain object-center "
                        src="/Frame 10.svg"
                        alt="Search"
                        priority
                        fill={true}
                      />
                    </div>
                  </div>
                </div>
              </DropdownTrigger>
              <DropdownMenu
                classNames={{
                  base: "bg-white",
                }}
                aria-label="Static Actions"
              >
                {/* <DropdownItem key="edit">Edit file</DropdownItem> */}
                <DropdownItem
                  onClick={async () => {
                    await signOut({ callbackUrl:
                      `${process.env.NEXT_PUBLIC_BACKEND_API}users/logout` });
                  }}
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Déconnexion
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>

          <div
            // href="/"
            onClick={async () => {
              await signOut({ callbackUrl:
                `${process.env.NEXT_PUBLIC_BACKEND_API}users/logout` });
            }}
            className="h-16 hidden justify-start items-start cursor-pointer lg:flex"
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
          </div>
        </div>
      </div>

      {["/dashboard/demandes", "/dashboard/redevances", "/dashboard/cessions", "/dashboard/gestion-users"].includes(pathname) &&
        <div className="h-[50px] mb-3 md:hidden px-4 w-[95%] flex bg-neutral-50 rounded border border-neutral-200 justify-between items-center">
          <input
            placeholder="Faites une recherche"
            type="text"
            className="text-zinc-400 h-full bg-transparent focus:outline-none flex-1 text-base font-semibold font-montserrat leading-normal"
          />
          <div className="w-6 h-6 ml-2 relative">
            <Image
              className=" object-contain object-center "
              src="/Frame 9.svg"
              alt="Search"
              priority
              fill={true}
            />
          </div>
        </div>
      }

    </div>
  );
}
