import DSvg from "./svg/d.svg";
import baoImg from "./image/bao.png";
import bgImg from "./image/bg.png";
import S1 from "./image/s1.png";
import S2 from "./image/s2.png";
import { cn } from "@/utils/lib";
import "@/styles/font.css";

import { Button, Space, Toast, Tabs } from "antd-mobile";
import { RightOutline } from "antd-mobile-icons";
import { useEffect, useState } from "react";

import { postSourceData } from "./api/index";

// 溯源单页  手机端网页
function TracePage() {
  return (
    <div className="bd px-3 py-2 min-h-screen font-[ali55] font-thin bg-[#F3F5F3]">
      <title>溯源信息</title>
      <div className="flex justify-between items-center mb-2">
        <TitleHead></TitleHead>
      </div>
      <div
        style={{
          // background:
          //   "linear-gradient(to bottom, rgba(255,255,255,0.1), #11473E)",
          background: `url(${bgImg}) no-repeat`,
          backgroundSize: "contain",
          backgroundColor: "#11473E"
        }}
        className="rounded-xl px-3 py-4">
        <div className="pt-6 pb-8 relative">
          <div className="flex items-center mb-4">
            <img src={S1} className="mr-7 w-[20vw]" alt="" />
            <img src={S2} className="w-[20vw]" alt="" />
          </div>
          <p className="text-xs text-white leading-none font-thin">
            觅视蘑菇小镇农产品生长记录
          </p>
          <img
            src={baoImg}
            className="absolute right-0 -bottom-4 w-[28vw] z-2"
            style={{
              filter: "drop-shadow(1px 1px 0px #11473E)"
            }}
            alt=""
          />
        </div>
        <div className="bg-[#FFFFFD] rounded-xl min-h-screen ">
          <div className="relative w-full h-5.5 overflow-hidden">
            {/* <img src={baoImg} className=""  style={{
              filter: "drop-shadow(1px 1px 0px rgba(0, 0, 0, 1))"
            }} alt="" /> */}
            <div
              className="bottom-0 right-0 w-full h-40 absolute"
              style={{
                maskImage: `url(${baoImg})`,
                maskRepeat: "no-repeat",
                maskPosition: "right bottom",
                backgroundColor: "#11473E",
                maskSize: "28vw 100%"
              }}></div>
          </div>
          {/* 这里才是内容 */}
          <Content></Content>
        </div>
      </div>
    </div>
  );
}

type Tabs = {
  k: "k1" | "k2";
  label: string;
};

function Content() {
  const [activeKey, setActiveKey] = useState<Tabs["k"]>("k2");
  const ks: Tabs[] = [
    { k: "k1", label: "基础信息" },
    { k: "k2", label: "生长记录" }
  ];

  return (
    <div className="px-5 ">
      <div className="flex">
        {ks.map((item) => (
          <div
            key={item.k}
            className={cn(
              "flex-1 text-center pb-2 border-b border-transparent transition-all duration-300 cursor-pointer",
              activeKey === item.k ? "border-[#1EBE04]" : ""
            )}
            onClick={() => setActiveKey(item.k)}>
            {item.label}
          </div>
        ))}
      </div>
      <div className="py-2">
        {activeKey === "k1" ? <BasicInfo></BasicInfo> : <Source></Source>}
      </div>
    </div>
  );
}

// 基础信息
function BasicInfo() {
  const [sourceData, setSource] = useState<SourceResponse>();

  useEffect(() => {
    postSourceData({
      q: "IkfEBfORsaP7LsAJ1/5BmUhCFdDVaTAAuQb8EIyyJ7Lty+fKeBc7llTsqK4M1TH1"
    })
      .then((res) => {
        console.log(res);
        setSource(res);
      })
      .catch((err: string) => {
        Toast.show({
          icon: "fail",
          content: err
        });
      });
  }, []);

  return (
    <div>
      <Space direction="vertical" block>
        <Line label="产品名称">{sourceData?.crop_name}</Line>
        <BlockInfo></BlockInfo>
        {/* <Line label="种植日期">{sourceData?.batch_started_at}</Line> */}
        <Line label="当前生长期">{sourceData?.current_stage}</Line>
        <Line label="生长周期">{sourceData?.growth_stage}</Line>
        <Line label="生产批次号">{sourceData?.batch_number}</Line>
        {/* <Line label="出库日期">{sourceData?.growth_stage}</Line> */}
        <Line label="生产基地">{sourceData?.production_area}</Line>
        <Line label="生产场地">{sourceData?.production_address}</Line>
      </Space>
    </div>
  );
}

// 局部分提出
function BlockInfo() {
  return (
    <Space direction="vertical" block>
      <Space block justify="between">
        <Line label="监控信息"></Line>

        <Line label="更新时间">12</Line>
      </Space>
      {/* 显示图片得 */}
      <div className="aspect-video bg-[#d9d9d9]"></div>

      <div className="flex justify-between">
        <Line className="flex-1" label="仓内温度">
          {" "}
        </Line>
        <Line className="flex-1" label="仓内湿度">
          12
        </Line>
      </div>
      <div className="flex justify-between">
        <Line className="flex-1" label="二氧化碳">
          12
        </Line>
        <Line className="flex-1" label="光照强度">
          12
        </Line>
      </div>
    </Space>
  );
}

// 生长记录
function Source() {
  // 我把选择日期部分放到生长记录 在 公共部分获取数据
  // 传入到这里 然后再向外触发 修改时间获取
  return (
    <div className="bd">
      <Space direction="vertical" block>
        <span className="text-xs mr-2 text-[#4F4F4F]">选择日期</span>
        <div className=" bg-white flex items-center justify-between py-2 px-2 rounded-xl ">
          <span className="text-xs">{"2023-07-01" ?? "选择日期"}</span>
          <RightOutline />
        </div>
        <BlockInfo></BlockInfo>
      </Space>
    </div>
  );
}

// 名称对应值 label :  xxxx
function Line({
  label,
  children,
  className
}: {
  label: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-start", className)}>
      <span className="flex-[0_0_auto] text-xs leading-[1.2] mr-2 text-[#4F4F4F]">
        {label}:
      </span>
      <div className=" text-xs leading-[1.2] text-[#4F4F4F] flex[0_0_auto]">
        {children}
      </div>
    </div>
  );
}

function TitleHead() {
  const list = ["溯源追溯", "品质保证", "放心可查"];

  return (
    <>
      {list.map((item, index) => {
        return (
          <div key={index} className="flex items-center">
            {/* <ReactSVG className="bd" src={DSvg}></ReactSVG> */}
            <img src={DSvg} className="w-4 h-4" />
            <div className="text-sm text-[#11473E] ml-1 leading-none">
              {item}
            </div>
          </div>
        );
      })}
    </>
  );
}

export default TracePage;
