import DSvg from "./svg/d.svg";
import baoImg from "./image/bao.png";
import bgImg from "./image/bg.png";
import S1 from "./image/s1.png";
import S2 from "./image/s2.png";
import { cn } from "@/utils/lib";
import "@/styles/font.css";

// 溯源单页  手机端网页
function TracePage() {
  return (
    <div className="bd px-6 py-4 min-h-screen font-[ali55] font-thin">
      <title>溯源信息</title>
      <div className="flex justify-between items-center mb-5">
        <TitleHead></TitleHead>
      </div>
      <div
        style={{
          // background:
          //   "linear-gradient(to bottom, rgba(255,255,255,0.1), #11473E)",
          background: `url(${bgImg}) no-repeat`,
          backgroundColor: "#11473E"
        }}
        className="rounded-xl px-4 py-4">
        <div className="pt-8 pb-11 relative">
          <div className="flex items-center mb-6">
            <img src={S1} className="mr-7 w-[20vw]" alt="" />
            <img src={S2} className="w-[20vw]" alt="" />
          </div>
          <p className="text-lg text-white leading-none font-thin">
            觅视蘑菇小镇农产品生长记录
          </p>
          <img
            src={baoImg}
            className="absolute right-0 -bottom-6 w-[28vw] z-2"
            style={{
              filter: "drop-shadow(1px 1px 0px #11473E)"
            }}
            alt=""
          />
        </div>
        <div className="bg-white rounded-xl h-50 ">
          <div className="relative w-full h-6.5">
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
          <div className=""></div>
        </div>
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
            <img src={DSvg} className="w-6 h-6" />
            <div className="text-lg text-[#11473E] ml-1 leading-none">
              {item}
            </div>
          </div>
        );
      })}
    </>
  );
}

export default TracePage;
