import { withBaseURL } from "@/api/fetcher";

// 上传图片文件

const { POST } = withBaseURL(
  "https://upload.meseeagro.com/uploads_for_oss",
  {},
  (instance) => {
    //   instance.interceptors.response.use((response) => {
    //     return response;
    //   });
  }
);

export function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("partition", "mushroom-cube-h5");
  formData.append("files[]", file);
  return POST<{ fill_paths: string[] }>("/", formData);
}
