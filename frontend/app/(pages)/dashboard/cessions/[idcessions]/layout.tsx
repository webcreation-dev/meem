import React from "react";

export default async function LayoutRedevance({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className=" px-4 md:px-[100px] mb-4">{children}</main>;
}
