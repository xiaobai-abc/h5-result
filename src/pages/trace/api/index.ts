import { GET, POST } from "@/api/fetcher";

// 获取溯源数据
export function postSourceData(params: SourceParams) {
  return POST<SourceResponse>("/source_data", params);
}


// 获取生长记录数据
export function postGrowthData(params: GrowthRecordParams) {
  return POST<GrowthRecord>("/stage_history", params);
}