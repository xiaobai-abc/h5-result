import { GET, POST } from "@/api/fetcher";

// 获取溯源数据
export function postSourceData(params: SourceParams) {
  return POST<SourceResponse>("/source_data", params);
}
