interface LoginParams {
  phone: string;
  password: string;
  terminal_type: "mobile";
}

interface CubeInfo {
  areaid: number;
  id: string;
  name: string;
}
interface UserInfo {
  id: string;
  name: string;
  account : string
}

interface LoginResponse {
  cube: CubeInfo;
  token: string;
  plc_number: string;
  user: UserInfo;
}


/**
 * 用户信息
 */

interface UserInfoResponse {
  user: UserInfo;
  cube: CubeInfo;
}