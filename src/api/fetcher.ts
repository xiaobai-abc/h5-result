import { http } from "./http";

import type { AxiosResponse, AxiosRequestConfig } from "axios";

// : Promise<ResultData<T>>
export async function GET<T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> {
  const response = await http.get<ResultData<T>>(url, {
    params: data,
    ...config
  });

  if (response.data.code == 200) {
    return response.data.data;
  } else {
    return Promise.reject(response.data.message ?? "请求失败");
  }
}

export async function POST<T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> {
  const response: AxiosResponse<ResultData<T>> = await http.post<ResultData<T>>(
    url,
    data,
    config
  );
  if (response.data.code == 200) {
    return response.data.data;
  } else {
    return Promise.reject(response.data.message ?? "请求失败");
  }
}
