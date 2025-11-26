import React from "react";
// import FormView from "../components/form";
import FormRoyaltyView from "../components/form-royalty";
import NavigationRoyalty from "../components/navigation-royalty";
import ActionRoyalty from "../components/action-royalty";

export default async function Page({
  params,
}: {
  params: Promise<{ idroyalty: string }>
}) {
  // const session = await auth();
  // const getRoyalty: Application = await ApiClient.service.getSpecificRoyalty(
  //   session?.user?.accessToken,
  //   params.idroyalty
  // );
  // console.log(getRoyalty);
  const { idroyalty } = await params;
  return (
    <>
      <NavigationRoyalty id={idroyalty} />
      <div className=" mt-12 w-full flex flex-wrap flex-row gap-[96px] ">
        <FormRoyaltyView />
        <ActionRoyalty />
      </div>
    </>
  );
}
