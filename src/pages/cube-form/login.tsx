import { useState, useRef, useEffect } from "react";
import { Form, Input, Button, Toast } from "antd-mobile";
import type { FormInstance } from "rc-field-form";
import { useNavigate } from "react-router-dom";
import { postLogin } from "./api/index";

function CubeLogin() {
  const navigate = useNavigate();
  const formRef = useRef<FormInstance>(null);
  const defaultValues = {
    phone: "17666662384",
    password: "admin"
  };
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  async function onSubmit(values: typeof defaultValues) {
    if (!values.phone || !values.password) {
      Toast.show({ content: "请输入账号和密码" });
      return;
    }
    setLoading(true);
    try {
      const res = await postLogin({
        phone: values.phone,
        password: values.password,
        terminal_type: "mobile"
      });

      localStorage.setItem("cube-token", res.token);
      Toast.show({ icon: "success", content: "登录成功" });
      navigate("/cube-form");
    } catch (err: any) {
      Toast.show({ icon: "fail", content: String(err) || "登录失败" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    console.log(formRef.current);
  }, [formRef.current]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-xl p-4 shadow">
        <div className="text-center text-base mb-4">登录</div>
        <Form
          form={form}
          layout="vertical"
          ref={formRef}
          onFinish={onSubmit}
          initialValues={defaultValues}>
          <Form.Item name="phone" label="账号">
            <Input placeholder="请输入账号" clearable />
          </Form.Item>
          <Form.Item name="password" label="密码">
            <Input type="password" placeholder="请输入密码" clearable />
          </Form.Item>
          <Button
            block
            color="primary"
            loading={loading}
            type="submit"
            style={{ "--border-radius": "10px" }}>
            登录
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default CubeLogin;
