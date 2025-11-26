import React from "react";
import GoBack from "../components/goback";
import AddUser from "../components/add-user";
import { ApiClient } from "@/client-api";
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();
  const getRole = await ApiClient.user.getAllRole(session?.user?.accessToken);
  return (
    <main className="flex flex-col px-[50px] mb-4">
      <GoBack returnText="Ajouter un utilisateur" />
      <AddUser roles={getRole} />
    </main>
  );
}
