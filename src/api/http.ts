import axios from "axios";
import type { AxiosInstance, AxiosRequestConfig } from "axios";

declare module "axios" {
  interface AxiosRequestConfig {
    // 自定义元数据
    metadata?: {
      tokenKey?: string;
    };
    // 请求标签，用于拦截器识别
    tags?: string[];
  }
}

function attachInterceptors(instance: AxiosInstance) {
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem(config.metadata?.tokenKey || "token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (res) => res,
    (error) => {
      // if (error.response?.status === 401) {
      //   console.warn("登录过期");
      // }
      return Promise.reject(error);
    }
  );
}

const defaultConfig: AxiosRequestConfig = {
  baseURL: import.meta.env.VITE_API_BASE || "/api",
  timeout: 10000,
  headers: {}
};

export function createHttp(baseURL?: string, config?: AxiosRequestConfig) {
  const instance = axios.create({
    ...defaultConfig,
    ...config,
    baseURL:
      baseURL === "default"
        ? defaultConfig.baseURL
        : baseURL ?? config?.baseURL ?? defaultConfig.baseURL
  });
  attachInterceptors(instance);
  return instance;
}

export const http = createHttp();
