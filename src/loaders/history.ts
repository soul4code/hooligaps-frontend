import type { LoaderFunctionArgs } from "react-router";
import { getHistoryRequest } from "../api/history.ts";

export const loadHistory = async (data?: LoaderFunctionArgs) => {
  if (data?.request) {
    const url = new URL(data.request.url);
    const searchParams = url.searchParams;
    if (searchParams.size) {
      return getHistoryRequest(searchParams);
    }
  }
};
