import React from "react";
import GoBack from "../components/goback";
import ModifyUser from "../components/modify-user";
import { ApiClient } from "@/client-api";
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  const getRole = await ApiClient.user.getAllRole(session?.user?.accessToken);

  return (
    <main className=" px-[50px] mb-4">
      <GoBack returnText="Modification de l'utilisateur" />
      <ModifyUser roles={getRole} />
    </main>
  );
}
