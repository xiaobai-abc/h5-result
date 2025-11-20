import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";
import { Menu } from "antd";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    label: "溯源",
    key: "/trace"
  },

  {
    key: "/test",
    // label: <NavLink to="/test">测试</NavLink>
    label: "测试"
  },
  {
    key: "/cube-form",
    label: "立方体表单"
  }
];

// 做索引用的
function IndexPage() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState("mail");
  const onClickItem: MenuProps["onClick"] = (e) => {
    setCurrent(e.key);
    console.log(e);
    navigate(String(e.keyPath));
  };

  return (
    <Menu
      onClick={onClickItem}
      selectedKeys={[current]}
      mode="horizontal"
      items={items}
    />
  );
}

export default IndexPage;
