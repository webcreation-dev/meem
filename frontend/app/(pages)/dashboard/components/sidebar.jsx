'use client';
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import routeList from "@/config/route";
import { useControlLayout } from "@/store/control-layout";
import { IoClose } from "react-icons/io5";

const SidebarComponent = () => {
  const pathname = usePathname();
  const { collapsed, toggled, setToggled, setCollapsed } = useControlLayout();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <Sidebar
      width="320px"
      backgroundColor="rgb(255, 255, 255)"
      breakPoint="lg"
      collapsed={collapsed}
      toggled={toggled}
      rootStyles={{
        height: "100%",
      }}
      onBackdropClick={() => {
        setCollapsed(false), setToggled(false);
      }}
    >
      <div className="w-full h-[130px] px-2 py-8 relative bg-sky-900 flex-col justify-center items-center gap-2 inline-flex">
        <button
          onClick={() => {
            setCollapsed(false), setToggled(false);
          }}
          className=" min-w-11 lg:hidden flex top-2 right-2 min-h-11 absolute rounded-md justify-center items-center"
        >
          <IoClose color="white" />
        </button>

        <div
          className={
            " relative " +
            (collapsed ? "w-[60px] h-[40px]" : "w-[180px] h-[57px]")
          }
        >
          <Image
            className=" object-contain object-center "
            src="/dbfd52939c98f7af7781941f83210b94.png"
            alt="Ministère de l'eau Logo"
            priority
            fill={true}
          />
        </div>
      </div>

      <div className=" flex flex-col gap-y-3 ">
        {!collapsed && (
          <div className="w-full mt-[40px] pl-7 opacity-50 text-stone-500 text-base font-semibold font-montserrat uppercase">
            MENU
          </div>
        )}
        <Menu
          menuItemStyles={{
            button: ({ level, active, disabled }) => {
              // only apply styles on first level elements of the tree
              if (level === 0)
                return {
                  width: "100%",
                  marginTop: 2,
                  marginBottom: 4,
                  fontSize: 15,
                  fontWeight: 600,
                  backgroundColor: "transparent",
                };
            },
          }}
        >
          {routeList.map(
            (item, key) =>
              !item.subRoute ? (
                <MenuItem
                  key={key}
                  active={pathname.startsWith(item.route) ? true : false}
                  className={
                    "w-full mt-3 h-14 py-4 justify-start items-center gap-6 inline-flex " +
                    (pathname.startsWith(item.route)
                      ? "!bg-sky-900 !text-white "
                      : "!bg-white !text-sky-900 hover:!bg-slate-100")
                  }
                  component={
                    <Link onClick={() => setToggled(false)} href={item.route} />
                  }
                  icon={
                    <div className="w-6 h-6 relative">
                      <Image
                        className=" object-contain object-center "
                        src={
                          pathname.startsWith(item.route)
                            ? item.iconActive
                            : item.icon
                        }
                        alt="Search"
                        priority
                        fill={true}
                      />
                    </div>
                  }
                >
                  {item.nom}
                </MenuItem>
              ) : null
            // <SubMenu key={key} defaultOpen label={item.nom}>
            //   {item?.othersRoutes?.map((item2, key2) => (
            //     <MenuItem
            //       key={key2}
            //       active={TabActive !== item2.id ? false : true}
            //       routerLink={<Link href={item2.route} />}
            //       rootStyles={{
            //         color: TabActive == item2.id ? "white" : "#666",
            //       }}
            //     >
            //       {item2.nom}
            //     </MenuItem>
            //   ))}
            // </SubMenu>
          )}
        </Menu>
      </div>
    </Sidebar>
  );
};

export default SidebarComponent;
