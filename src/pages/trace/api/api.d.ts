

// 溯源的参数
declare type SourceParams = {
  q : string // 加密的字符串
}  

// 溯源的数据响应值
declare interface SourceResponse {
  id : string // 溯源id
  name : string // 溯源名称
  desc : string // 溯源描述
  createTime : string // 溯源创建时间
  updateTime : string // 溯源更新时间
  status : number // 溯源状态
  data : string // 溯源数据
}