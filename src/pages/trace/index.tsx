import DSvg from "./svg/d.svg";
import baoImg from "./image/bao.png";
import bgImg from "./image/bg.png";
import S1 from "./image/s1.png";
import S2 from "./image/s2.png";
import { cn } from "@/utils/lib";
import dayjs from "dayjs";
import "@/styles/font.css";

import {
  Button,
  Space,
  Toast,
  Tabs,
  DatePicker,
  createErrorBlock,
  ImageViewer
} from "antd-mobile";
import { RightOutline, ExclamationCircleFill } from "antd-mobile-icons";
import {
  useEffect,
  useState,
  createContext,
  useContext,
  useCallback
} from "react";
import { useSearchParams } from "react-router-dom";

import { postSourceData, postGrowthData } from "./api/index";
import { weekdayToZh } from "./weekdayToZh.ts";

// 透传生长记录数据
type Tabs = {
  k: "k1" | "k2";
  label: string;
};

interface ContentValue {
  activePageKey: Tabs["k"];
  setActivePageKey: React.Dispatch<React.SetStateAction<Tabs["k"]>>;
  growthRecordData: GrowthRecord;
  setGrowthRecordData: React.Dispatch<React.SetStateAction<GrowthRecord>>;
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
}

const growthRecordDefaultData: GrowthRecord = {
  plc_data: {
    air_temp_3: [{ time: "yyyy-mm-dd HH:mm:ss", value: 0 }],
    air_hum_3: [{ time: "yyyy-mm-dd HH:mm:ss", value: 0 }],
    co2: [{ time: "yyyy-mm-dd HH:mm:ss", value: 0 }],
    illumination: [{ time: "yyyy-mm-dd HH:mm:ss", value: 0 }]
  },
  camera_data: [{ url: "" }]
};

const ContentContext = createContext<(ContentValue & SourceParams) | null>(
  null
);

function useContent() {
  const context = useContext(ContentContext);

  if (!context) {
    throw new Error("正确使用 useCarousel ");
  }

  return context;
}

// 溯源单页  手机端网页
function TracePage() {
  const [activePageKey, setActivePageKey] = useState<Tabs["k"]>("k1");
  // 懒得往上提了 就写下面 来回传吧
  // 设置 生长记录的data
  const [growthRecordData, setGrowthRecordData] = useState<GrowthRecord>(
    growthRecordDefaultData
  );
  // 获取 url 的参数
  const [searchParams] = useSearchParams();
  const [date, setDate] = useState<string>(dayjs().format("YYYY-MM-DD"));

  // 增加 减去时间
  function handlerDate(t: "add" | "subtract", n: number = 1) {
    if (t === "add") {
      // 下一天
      const nextDayjs = dayjs(date).add(n, "day");
      if (nextDayjs.isAfter(dayjs())) {
        Toast.show("不能选择今天之后的日期");
        return;
      }

      setDate(nextDayjs.format("YYYY-MM-DD"));
    } else {
      setDate(dayjs(date).subtract(n, "day").format("YYYY-MM-DD"));
    }
  }

  return (
    <ContentContext.Provider
      value={{
        activePageKey,
        setActivePageKey,
        growthRecordData,
        setGrowthRecordData,
        date,
        setDate,
        q: searchParams.get("q") ?? "" // 参数
      }}>
      <div className="px-3 py-2 font-[ali55] font-thin bg-[#F3F5F3] min-h-screen">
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
          <div className="bg-[#FFFFFD] rounded-xl pb-30">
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
        {/* 只在生长记录的时候出现  */}
        {activePageKey === "k2" && (
          <div className="mt-2 flex mb-4">
            <div className="flex-1 mr-4">
              <Button
                onClick={() => handlerDate("subtract")}
                block
                color="warning"
                style={{
                  "--border-radius": "10px",
                  "--background-color": "#EBB643",
                  fontSize: "14px",
                  padding: "12px 0px"
                }}>
                上一天
              </Button>
            </div>
            <div className="flex-1">
              <Button
                onClick={() => handlerDate("add")}
                className="py-2"
                block
                color="success"
                style={{
                  "--border-radius": "10px",
                  "--background-color": "#1EBE04",
                  fontSize: "14px",
                  padding: "12px 0px"
                }}>
                下一天
              </Button>
            </div>
          </div>
        )}
      </div>
    </ContentContext.Provider>
  );
}

function Content() {
  const content = useContent();
  console.log("content render");
  const ks: Tabs[] = [
    { k: "k1", label: "基础信息" },
    { k: "k2", label: "生长记录" }
  ];

  //  在这里去获取 生长记录
  function handGetGrowthData() {
    postGrowthData({
      q: content.q,
      date: content.date
    })
      .then((res) => {
        // console.log(res);
        content.setGrowthRecordData(res);
      })
      .catch((err: string) => {
        Toast.show({
          icon: "fail",
          content: err
        });
      });
  }

  useEffect(() => {
    handGetGrowthData();
  }, [content.date]);

  return (
    <div className="px-5 ">
      <div className="flex">
        {ks.map((item) => (
          <div
            key={item.k}
            className={cn(
              "flex-1 text-center pb-2 border-b border-transparent transition-all duration-300 cursor-pointer",
              content.activePageKey === item.k ? "border-[#1EBE04]" : ""
            )}
            onClick={() => content.setActivePageKey(item.k)}>
            {item.label}
          </div>
        ))}
      </div>
      <div className="py-2">
        {content.activePageKey === "k1" ? (
          <BasicInfo></BasicInfo>
        ) : (
          <Source></Source>
        )}
      </div>
    </div>
  );
}

// 基础信息
function BasicInfo() {
  const context = useContent();
  const [sourceData, setSource] = useState<SourceResponse>();

  useEffect(() => {
    postSourceData({
      q: context.q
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

const ErrorBlock = createErrorBlock({
  empty: (
    <ExclamationCircleFill
      className="text-5xl"
      color="#fff"></ExclamationCircleFill>
  )
});

// 局部分提出
function BlockInfo() {
  const context = useContent();
  const [visible, setVisible] = useState(false);
  const data = context.growthRecordData;
  const url = data.camera_data[0].url;
  return (
    <Space direction="vertical" block>
      <Space block justify="between">
        <Line label="监控信息"></Line>

        <Line label="更新时间">{context.date}</Line>
      </Space>
      {/* 显示图片得 */}
      <div className="aspect-video bg-[#d9d9d9]">
        {Boolean(url) ? (
          <img
            src={url}
            onClick={() => {
              setVisible(true);
            }}
            className="w-full h-full"
            alt=""
          />
        ) : (
          <ErrorBlock
            description={<span className="text-white">暂无图片</span>}
            title=""
            status="empty"></ErrorBlock>
        )}
      </div>

      <ImageViewer
        classNames={{
          mask: "customize-mask",
          body: "customize-body"
        }}
        image={url}
        visible={visible}
        onClose={() => {
          setVisible(false);
        }}
      />

      <div className="flex justify-between">
        <Line className="flex-1" label="仓内温度">
          {data.plc_data.air_temp_3[0].value}
        </Line>
        <Line className="flex-1" label="仓内湿度">
          {data.plc_data.air_hum_3[0].value}
        </Line>
      </div>
      <div className="flex justify-between">
        <Line className="flex-1" label="二氧化碳">
          {data.plc_data.co2[0].value}
        </Line>
        <Line className="flex-1" label="光照强度">
          {data.plc_data.illumination[0].value}
        </Line>
      </div>
    </Space>
  );
}

const now = new Date();
// 生长记录
function Source() {
  // 我把选择日期部分放到生长记录 在 公共部分获取数据
  // 传入到这里 然后再向外触发 修改时间获取
  const [visible, setVisible] = useState(false);
  const context = useContent();

  function onClickDate() {
    console.log("选择日期");
    setVisible(true);
  }

  const labelRenderer = useCallback((type: string, data: number) => {
    switch (type) {
      case "year":
        return data + "年";
      case "month":
        return data + "月";
      case "day":
        return data + "日";
      case "hour":
        return data + "时";
      case "week-day":
        return weekdayToZh(data);
      default:
        return data;
    }
  }, []);

  return (
    <>
      <div className="">
        <Space direction="vertical" block>
          <span className="text-xs mr-2 text-[#4F4F4F]">选择日期</span>
          <div
            onClick={onClickDate}
            className=" bg-white flex items-center justify-between py-2 px-2 rounded-xl ">
            <span className="text-xs">{context.date}</span>
            <RightOutline />
          </div>
          <BlockInfo></BlockInfo>
        </Space>
      </div>
      <DatePicker
        title="时间选择"
        visible={visible}
        onClose={() => {
          setVisible(false);
        }}
        defaultValue={now}
        max={now}
        onConfirm={(val) => {
          context.setDate(dayjs(val).format("YYYY-MM-DD"));
        }}
        renderLabel={labelRenderer}
      />
    </>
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
            {/* <ReactSVG className="" src={DSvg}></ReactSVG> */}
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
