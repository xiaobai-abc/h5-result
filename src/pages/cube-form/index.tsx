import { useEffect, useRef, useState } from "react";
import {
  Form,
  Button,
  ImageUploader,
  TextArea,
  Toast,
  Space
} from "antd-mobile";
import { AddOutline } from "antd-mobile-icons";
import type { ImageUploadItem } from "antd-mobile";
import { uploadFile } from "./api/upload";
import { getUserInfo, postInspection } from "./api/index";

interface DefaultValue {
  photos: { key: string; url: string }[];
  content: string;
}

const defaultValue: DefaultValue = {
  photos: [],
  content: ""
};
const userValue = {
  cube_id: "",
  user_id: ""
};

function CubeForm() {
  const [loading, setLoading] = useState(true);

  function onFinish(values: DefaultValue) {
    setLoading(true);
    const data = Object.assign(values, userValue);
    // const formData =
    const photos = values.photos.map(
      (item: { key: string; url: string }) => item.url
    );
    const formData = {
      ...data,
      photos
    };

    postInspection(formData)
      .then((res) => {
        console.log(res);
        Toast.show({ content: "提交成功" });
      })
      .catch((err) => {
        console.log(err);
        Toast.show({ content: "提交失败", icon: "fail" });
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    getUserInfo().then((res) => {
      userValue.user_id = res.user.id;
      userValue.cube_id = res.cube.id;
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-2">
      <div className="max-w-md mx-auto bg-white rounded-xl p-2 shadow">
        <div className="text-center text-base mb-4">立方表单</div>
        <Form
          layout="vertical"
          onFinish={onFinish}
          initialValues={defaultValue}
        >
          <Form.Item name="photos" label="拍照图片列表">
            <ImageCamera></ImageCamera>
          </Form.Item>
          <Form.Item name="content" label="备注">
            <TextArea placeholder="请输入备注" maxLength={200} showCount />
          </Form.Item>
          <Button
            block
            color="primary"
            type="submit"
            loading={loading}
            style={{ "--border-radius": "10px" }}
          >
            提交
          </Button>
        </Form>
      </div>
    </div>
  );
}

function ImageCamera(props: {
  value?: ImageUploadItem[];
  onChange?: (e: ImageUploadItem[]) => void;
}) {
  const [isCamera, setIsCamera] = useState(false);
  const [fileList, setFileList] = useState<ImageUploadItem[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [uploadLoading, setUploadLoading] = useState(false);

  async function onClickCamera() {
    // if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    //   console.error("媒体设备API不支持");
    //   Toast.show({ content: "媒体设备API不支持", icon: "fail" });
    //   return;
    // }

    // navigator.mediaDevices.enumerateDevices().then((devices) => {
    //   console.log(devices);
    // });

    if (navigator.mediaDevices) {
      try {
        // 获取相机拍照
        navigator.mediaDevices
          .getUserMedia({
            video: {
              facingMode: { exact: "environment" },
              width: { ideal: 500 },
              height: { ideal: 720 }
            }
          })
          .then((stream) => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.play();
              setIsCamera(true);
            }
          });
      } catch (error) {
        console.error(error);
        Toast.show({ content: String(error), icon: "fail" });
      }
    } else {
      try {
        (navigator as any).getUserMedia(
          {
            video: {
              facingMode: { exact: "environment" },
              width: { ideal: 500 },
              height: { ideal: 720 }
            }
          },
          (stream: MediaStream) => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.play();
              setIsCamera(true);
            }
          },
          (err: any) => {
            Toast.show({ content: String(err), icon: "fail" });
          }
        );
      } catch (error) {
        console.error(error);
        Toast.show({ content: String(error), icon: "fail" });
      }
    }
  }

  function onCamera() {
    if (!isCamera) {
      Toast.show({ content: "请先打开相机" });
      return;
    }
    if (uploadLoading) return;
    setUploadLoading(true);
    // 拍照
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current?.videoWidth || 0;
    canvas.height = videoRef.current?.videoHeight || 0;
    const context = canvas.getContext("2d");
    if (context) {
      context.fillStyle = "#AAA";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(videoRef.current!, 0, 0, canvas.width, canvas.height);
    }
    // 转为 formData
    canvas.toBlob(async (blob) => {
      const arr: ImageUploadItem[] = props.value || [];

      const fils = new File([blob!], blob!.type + arr.length, {
        type: blob!.type,
        lastModified: Date.now()
      });

      const fileUrl = await uploadFile(fils).then((res) => {
        return res.fill_paths[0];
      });

      const obj = {
        url: fileUrl,
        key: arr.length.toString()
      };
      arr.push(obj);
      setFileList([
        ...fileList,
        {
          thumbnailUrl: URL.createObjectURL(blob!),
          url: obj.url,
          key: obj.key
        }
      ]);
      props.onChange?.(arr);
      setUploadLoading(false);
    });
  }

  async function onUpload(file: File) {
    console.log("onUpload", file);
    const url = URL.createObjectURL(file);

    return { url: url, file };
  }

  function handleUpload() {
    // console.log("handleUpload", e);
    onClickCamera();
  }

  function onDelete(item: ImageUploadItem) {
    console.log("onDelete", item);
    const arr = fileList.filter((i) => i.key !== item.key);
    setFileList(arr);
    props.onChange?.(arr);
    // return Promise.resolve();
    return true;
  }

  return (
    <Space direction="vertical" className="w-full">
      {/* <Button onClick={onClickCamera}>相机</Button> */}
      <div className="w-full aspect-3/2 border border-amber-100">
        <video className="w-full h-full" ref={videoRef}></video>
      </div>
      <Button block onClick={onCamera} loading={uploadLoading} color="primary">
        拍照
      </Button>
      {/* <img id="xxx" src="" alt="" /> */}
      <ImageUploader
        showUpload={true}
        upload={onUpload}
        value={fileList}
        onDelete={onDelete}
        disableUpload
      >
        <div>
          {!isCamera && (
            <span
              className="h-20 w-20 bg-(--adm-color-box) flex items-center justify-center"
              onClick={handleUpload}
            >
              <span className="adm-image-uploader-upload-button-icon">
                <AddOutline />
              </span>
            </span>
          )}
        </div>
      </ImageUploader>
    </Space>
  );
}

export default CubeForm;
