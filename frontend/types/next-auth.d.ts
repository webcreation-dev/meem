import NextAuth from "next-auth";

declare module "next-auth" {
  interface User {
    roles?: string[];
    accessToken: string;
  }

  interface Session {
    user: User;
  }
}
