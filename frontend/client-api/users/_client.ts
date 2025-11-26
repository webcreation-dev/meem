import { API_URL, axiosPrivate } from "..";
import { getSession } from "next-auth/react";

export const userClient = {
  async getAllUser(
    page?: string | number | null,
    limit?: string | number | null,
    role?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}users`,
      // headers: {
      //   accessKey: "IFF7lsbe0HIM4zW78PbI",
      // },
      params: {
        page: page,
        limit: limit,
        role: role,
      },
    });

    return response.data;
  },

  async getAllUserSearch(
    page?: string | number | null,
    limit?: string | number | null,
    searchCriteria?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}users/search`,
      // headers: {
      //   accessKey: "IFF7lsbe0HIM4zW78PbI",
      // },
      params: {
        page: page,
        limit: limit,
        searchCriteria: searchCriteria,
      },
    });

    return response.data;
  },

  async getAllRole(token?: string) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}users/roles`,
      headers: {
        accessKey: token,
      },
    });

    return response.data;
  },

  async createUser(data: any) {
    const response = await axiosPrivate.request({
      method: "post",
      url: `${API_URL}users`,
      data: data,
    });

    return response.data;
  },

  async updataUser(id: any, data: any) {
    const response = await axiosPrivate.request({
      method: "patch",
      url: `${API_URL}users/${id}`,
      data: data,
    });

    return response.data;
  },

  async deleteUser(id: any) {
    const response = await axiosPrivate.request({
      method: "delete",
      url: `${API_URL}users/${id}`,
    });

    return response.data;
  },

  async updateActive(id: any, active: boolean) {
    const response = await axiosPrivate.request({
      method: "patch",
      url: `${API_URL}users/${id}`,
      data: {
        "isActive": active
      },
    });

    return response.data;
  },
};
