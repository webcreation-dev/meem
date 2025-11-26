import React from "react";
import FormCessionView from "../components/form-cessions";
import NavigationCession from "../components/navigation-cessions";
import ActionCession from "../components/action-cessions";

export default async function Page({
  params,
}: {
  params: Promise<{ idcessions: string }>
}) {
  // const session = await auth();
  // const getRoyalty: Application = await ApiClient.service.getSpecificRoyalty(
  //   session?.user?.accessToken,
  //   params.idcessions
  // );
  // console.log(getRoyalty);
  const { idcessions } = await params
  return (
    <>
      <NavigationCession id={idcessions} />
      <div className=" mt-12 w-full flex flex-wrap flex-row gap-[96px] ">
        <FormCessionView />
        <ActionCession />
      </div>
    </>
  );
}
