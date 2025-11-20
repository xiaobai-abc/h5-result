import { withBaseURL } from "@/api/fetcher";
import { router } from "@/router";

const { POST, GET } = withBaseURL(
  "default",
  {
    metadata: {
      tokenKey: "cube-token"
    }
  },
  (instance) => {
    instance.interceptors.response.use(
      (response) => {
        // console.log("response -------", response);
        return response;
      },
      (error) => {
        console.log(error, "zxczxc");

        switch (error.status) {
          case 401:
            // 登录过期逻辑，例如跳转登录
            console.warn("登录过期");
            // router.navigate("/cube-form/login", { replace: true });

            break;
        }

        return Promise.reject(error);
      }
    );
  }
);
// 登录
export function postLogin(params: LoginParams) {
  return POST<LoginResponse>("/login", params);
}

// 获取用户信息
export function getUserInfo() {
  return GET<UserInfoResponse>("/info");
}


// 添加巡检接口
export function postInspection(params: InspectionParams) {
  return POST<InspectionResponse>("/inspection/add", params);
}