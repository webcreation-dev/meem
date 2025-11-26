import { user } from "@nextui-org/theme";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_API}`;

export const {
  handlers: { GET, POST },
  auth,
} = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        token: { label: "Token", type: "text" },
      },
      async authorize(credentials, req) {
        // Add logic here to look up the user from the credentials supplied
        const res = await fetch(API_URL + "users/me", {
          method: "GET",
          headers: {
            accept: "*/*",
            accesskey: credentials.token,
          },
        });

        const responseData = await res.json();

        console.log('response '+responseData);
        console.log(res.ok);

        if (!res.ok) {
          return null;
        }

        const user = {
          ...responseData,
          accessToken: credentials.token,
        };

        return user;
      },
    }),
  ],
  basePath: "/next/api/auth",
  pages: {
    signIn: "/",
    error: "/",
  },
  callbacks: {
    // async signIn({ user, account, profile, email, credentials }) {
    //   if (account.provider === "google") {
    //     return profile.email_verified && profile.email.endsWith("@example.com");
    //   } else {
    //     if (user?.typeUser == "Generated") {
    //       return true;
    //     } else {
    //       if (!user?.emailVerified && user?.typeUser == "Registered") {
    //         throw new Error("unverified email");
    //       } else {
    //         return true;
    //       }
    //     }
    //   }
    // },

    async jwt({ token, user, account }) {
      user = user || {};
      return {
        ...token,
        ...user
      };
    },

    async session({ session, token }) {
      let sessionUsers = token;
      delete sessionUsers.jti;
      delete sessionUsers.exp;
      delete sessionUsers.iat;

      session.user = sessionUsers;
      console.log('session user ',session.user);
      return session;
    },

    // redirect: async ({url, baseUrl}) => {
    //   // return Promise.resolve(url)
    //   return url.startsWith(baseUrl)
    //       ? Promise.resolve(url)
    //       : Promise.resolve(baseUrl)
    // }
  },
});
