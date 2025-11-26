import React from "react";
import Navigation from "../components/navigation";
import Step from "../components/step";
import { ApiClient } from "@/client-api";
import FormView from "../components/form";
import Action from "../components/action";
import { Application } from "@/store/user-selected";
import { auth } from "@/auth";

export default async function Page({
  params,
}: {
  params: Promise<{ idservice: string }>
}) {
  const { idservice } = await params;
  const session = await auth();
  const getStage = await ApiClient.service.getAllStage();
  const getApplication: Application =
    await ApiClient.service.getSpecificService(
      session?.user?.accessToken,
      idservice
    );

  // console.log(getApplication);
  
  
  return (
    <>
      <Navigation id={getApplication.application_ref} />
      <Step getStage={getStage} />
      <div className=" mt-12 w-full flex flex-wrap flex-row gap-[96px] ">
        <FormView applicationGet={getApplication} />
        <Action
        // applicationGet={getApplication}
        // lastStage={getApplication.lastStage}
        />
      </div>
    </>
  );
}
