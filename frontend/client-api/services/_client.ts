import { API_URL, axiosPrivate } from "..";
import dayjs from "dayjs";

type DateObject = {
  calendar: {
    identifier: string;
  };
  era: string;
  year: number;
  month: number;
  day: number;
};

type Period = {
  start: DateObject;
  end: DateObject;
};

type UploadFileData = {
  file: {
    [key: number]: File; // Clé numérique (par exemple "0") et valeur de type File
  };
};

export const serviceClient = {
  async getAllService(
    page?: string | number | null,
    limit?: string | number | null,
    type?: string | number | null,
    status?: string | number | null,
    department?: string | number | null,
    dateValue?: Period
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}application`,
      params: {
        page: page,
        limit: limit,
        type: type,
        status: status,
        department: department,
        fromDate: dateValue?.start
          ? dayjs(
              `${dateValue.start.year}-${dateValue.start.month}-${dateValue.start.day}`
            ).format("YYYY-MM-DD")
          : null,
        toDate: dateValue?.end
          ? dayjs(
              `${dateValue.end.year}-${dateValue.end.month}-${dateValue.end.day}`
            ).format("YYYY-MM-DD")
          : null,
      },
    });

    return response.data;
  },

  async getAllCession(
    page?: string | number | null,
    limit?: string | number | null,
    dateValue?: Period,
    status?: string | number | null,
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}cession`,
      params: {
        page: page,
        limit: limit,
        fromDate: dateValue?.start
          ? dayjs(
              `${dateValue.start.year}-${dateValue.start.month}-${dateValue.start.day}`
            ).format("YYYY-MM-DD")
          : null,
        toDate: dateValue?.end
          ? dayjs(
              `${dateValue.end.year}-${dateValue.end.month}-${dateValue.end.day}`
            ).format("YYYY-MM-DD")
          : null,
        status: status
      },
    });

    return response.data;
  },

  async getAllCessionSearch(
    page?: string | number | null,
    limit?: string | number | null,
    searchCriteria?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}cession/search`,
      params: {
        page: page,
        limit: limit,
        searchCriteria: searchCriteria,
      },
    });

    return response.data;
  },

  async getAllServiceSearch(
    page?: string | number | null,
    limit?: string | number | null,
    searchCriteria?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}application/search`,
      params: {
        page: page,
        limit: limit,
        searchCriteria: searchCriteria,
      },
    });

    return response.data;
  },

  async getAllDepartement() {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}application/formvalues`,
    });

    return response.data;
  },

  async getSpecificService(token?: string, id?: string) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}application/${id}`,
      headers: {
        accessKey: token,
      },
    });

    return response.data;
  },

  async getSpecificRoyalty(token?: string, id?: string) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}royalty/${id}`,
      headers: {
        accessKey: token,
      },
    });

    return response.data;
  },

  async getAllRoyalties(
    page?: string | number | null,
    limit?: string | number | null,
    department?: string | number | null,
    dateValue?: Period
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}royalty`,
      params: {
        page: page,
        limit: limit,
        department: department,
        fromDate: dateValue?.start
          ? dayjs(
              `${dateValue.start.year}-${dateValue.start.month}-${dateValue.start.day}`
            ).format("YYYY-MM-DD")
          : null,
        toDate: dateValue?.end
          ? dayjs(
              `${dateValue.end.year}-${dateValue.end.month}-${dateValue.end.day}`
            ).format("YYYY-MM-DD")
          : null,
      },
    });

    return response.data;
  },

  async getRoyalityEntreprise(
    page?: string | number | null,
    limit?: string | number | null,
    searchCriteria?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}royalty/customer`,
      params: {
        page: page,
        limit: limit,
        criteria: searchCriteria,
      },
    });

    return response.data;
  },

  async dowloadRoyalties() {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}royalty/download`,
    });

    return response.data;
  },

  async dowloadService() {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}application/download`,
    });

    return response.data;
  },

  async getAllRoyaltiesSearch(
    page?: string | number | null,
    limit?: string | number | null,
    searchCriteria?: string | number | null
  ) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}royalty/search`,
      params: {
        page: page,
        limit: limit,
        searchCriteria: searchCriteria,
      },
    });

    return response.data;
  },

  async getAllStage() {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}stage`,
    });

    return response.data;
  },

  async applicationChangeDecision(
    application_id?: string,
    status?: string,
    comment?: string | null
  ) {
    const response = await axiosPrivate.request({
      method: "post",
      url: `${API_URL}stage/validate`,
      data: {
        application_id: application_id,
        status: status,
        comment: comment,
      },
    });

    return response.data;
  },

  async cessionAddAmount(
    application_ref?: string | null,
    amount?: string | number
  ) {
    const response = await axiosPrivate.request({
      method: "put",
      url: `${API_URL}cession`,
      data: {
        application_ref: application_ref,
        amount: amount
      },
    });

    return response.data;
  },

  async getStats(token?: string) {
    const response = await axiosPrivate.request({
      method: "get",
      url: `${API_URL}statistics`,
      headers: {
        accessKey: token,
      },
    });

    return response.data;
  },

  async uploadFile(data: UploadFileData) {

    const file = data.file[0];

    const formData = new FormData();
    formData.append("file", file);
  
    const response = await axiosPrivate.request({
      method: "post",
      url: `${API_URL}file/upload`,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      data: formData
    });

    return response.data;
  },


  async uploadOfficialDoc(data: UploadFileData) {
  
    const response = await axiosPrivate.request({
      method: "post",
      url: `${API_URL}application/official-document`,
      data: data
    });

    return response.data;
  },


};
