import { http, createHttp } from "./http";
import type { AxiosInstance, AxiosResponse, AxiosRequestConfig } from "axios";

function bindGET(instance: AxiosInstance) {
  return async function GET<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await instance.get<ResultData<T>>(url, {
      params: data,
      ...config
    });
    return handlerResponseResult<T>(response);
  };
}

function bindPOST(instance: AxiosInstance) {
  return async function POST<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response: AxiosResponse<ResultData<T>> = await instance.post<
      ResultData<T>
    >(url, data, config);
    return handlerResponseResult<T>(response);
  };
}

export const GET = bindGET(http);
export const POST = bindPOST(http);

export function createFetcher(instance: AxiosInstance) {
  return { GET: bindGET(instance), POST: bindPOST(instance), instance };
}

export function withBaseURL(
  baseURL: string,
  config?: AxiosRequestConfig,
  handlerInstance?: (instance: AxiosInstance) => void
) {
  const instance = createHttp(baseURL, config);
  // 在这里可以在使用的时候 创建自定义拦截器
  if (handlerInstance) handlerInstance(instance);
  return createFetcher(instance);
}

function handlerResponseResult<T>(
  response: AxiosResponse<ResultData<T>>
): Promise<T> {
  if ([200, 1].includes(response.data.code)) {
    return Promise.resolve(response.data.data);
  } else {
    return Promise.reject(response.data.message ?? "请求失败");
  }
}
