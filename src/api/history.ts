import axios from "axios";
import type { IHistory, IHistoryCreate } from "../models/history.ts";

export const getHistoryRequest = async (params: URLSearchParams) => {
  return axios
    .get<{
      items: IHistory[];
      next_page: string;
      total: number;
    }>(`/api/history?${params.toString()}`)
    .then((response) => response.data);
};

export const submitHistoryItem = async (data: IHistoryCreate) => {
  return axios.post("/api/submit", data);
};
