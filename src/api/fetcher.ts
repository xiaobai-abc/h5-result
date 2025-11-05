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

  return handlerResponseResult<T>(response);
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
  return handlerResponseResult<T>(response);
}

// 简单处理结果
function handlerResponseResult<T>(
  response: AxiosResponse<ResultData<T>>
): Promise<T> {
  if ([200, 1].includes(response.data.code)) {
    return Promise.resolve(response.data.data);
  } else {
    return Promise.reject(response.data.message ?? "请求失败");
  }
}
