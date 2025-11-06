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

// 生长记录
// 参数 请求
declare type GrowthRecordParams = {
  // cube_id: string;
  date: string;
  // window: "1d";
  // plc_type: "air_temp_3,air_hum_3,co2,illumination";
  // camera_type: ".jpg";
} & SourceParams;

type PlcChartData = {
  value: number;
  time: string;
};
declare interface GrowthRecord {
  camera_data: [{ url: string }];
  plc_data: {
    co2: [PlcChartData];
    illumination: [PlcChartData];
    air_temp_3: [PlcChartData];
    air_hum_3: [PlcChartData];
  };
}
