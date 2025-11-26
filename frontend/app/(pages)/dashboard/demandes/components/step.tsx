"use client";

import React from "react";
import { Stage, useUserSelected } from "@/store/user-selected";


type Role = {
  order: number;
  name: string;
  allowed: string[];
  label: {
    fr: string;
  };
};

type Roles = {
  [key: string]: Role;
};

const StepperCustom = ({
  getStage
}: {
  getStage: Roles
}) => {
  
  const { application } = useUserSelected();
  const activeStep = application?.lastStage?.order || 0;

  const rolesArray: Role[] = Object.values(getStage);
  rolesArray.sort((a, b) => a.order - b.order);

  return (
    <div className=" mt-10 ml-5 md:ml-0 flex flex-row ">
      {rolesArray.map((step, index) => (
        <div key={"step" + index} className=" mb-[60px] flex items-center ">
          <div
            className={
              " relative flex size-2.5 items-center justify-center rounded-full font-montserrat font-semibold text-white " +
              (activeStep >= step.order ? "bg-[#1B4176]" : "bg-[#979797]")
            }
          >
            <div
              className={
                " absolute top-[20px] min-h-[60px] w-[90px] md:w-[150px] text-center font-montserrat text-black/opacity-40 font-medium text-[11px] md:text-base " +
                (activeStep >= step.order
                  ? " font-semibold text-[#000000]"
                  : "text-[#979797]")
              }
            >
              {step.label.fr}
            </div>
          </div>
          {index + 1 < rolesArray.length && (
            <span
              className={
                " h-[2px] w-[100px] md:w-[170px] lg:w-[250px] xl:w-[300px]  " +
                (activeStep > index + 1 ? "bg-[#1B4176]" : "bg-[#979797]")
              }
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default StepperCustom;
