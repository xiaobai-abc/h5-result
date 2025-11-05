// 溯源的参数
declare type SourceParams = {
  q: string; // 加密的字符串
};

// 溯源的数据响应值
declare interface SourceResponse {
  crop_name: string;
  batch_started_at: string;
  batch_ended_at: string;
  current_stage: string;
  growth_stage: string;
  batch_number: string;
  production_area: string;
  production_address: strin;
}
