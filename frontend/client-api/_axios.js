/* eslint-disable @typescript-eslint/no-explicit-any */

import { getSession, signOut } from "next-auth/react";
import axios from "axios";

export const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_API}`;

export const axiosInstance = axios.create({
  baseURL: API_URL,
});

export const axiosPrivate = axios.create({
  baseURL: API_URL,
  // headers: { "Content-Type": "application/json" },
});

export const setupAxios = () => {
  axiosPrivate.interceptors.request.use(
    async (config) => {
      const session = await getSession();

      const tokens = session?.user?.accessToken;
      config.headers.accessKey = tokens;
      // config.headers.Authorization = `Bearer ${tokens}`;
      // config.headers["Content-Type"] = "application/json";
      return config;

      // const session = await getSession();
      // const session2 = await auth();
      // console.log(session2);

      // const tokens = session?.user?.accessToken;
      // config.headers.accessKey = tokens; // Ajout de l'accessKey dans le header
      // return config;
    },
    (error) => Promise.reject(error)
  );

  axiosPrivate.interceptors.response.use(
    (response) => response,
    async (error) => {
      const prevRequest = error?.config;
      if (error?.response?.status === 403 && !prevRequest?.sent) {
        await signOut();
      }
      if (error?.response?.status === 401 && !prevRequest?.sent) {
        return Promise.reject(error);
      }
      if (error?.response?.status === 422) {
        return Promise.reject(error);
      }

      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const prevRequest = error?.config;
      if (error?.response?.status === 403 && !prevRequest?.sent) {
        await signOut();
      }
      if (error?.response?.status === 401 && !prevRequest?.sent) {
        return Promise.reject(error);
      }
      if (error?.response?.status === 422) {
        return Promise.reject(error);
      }

      return Promise.reject(error);
    }
  );
};
