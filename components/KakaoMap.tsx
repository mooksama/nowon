"use client";

import { Latest } from "@/types/index";
import { useEffect, useState } from "react";

export function KakaoMap({ data, pinType, init, targetId }: any) {
  const [kakaoMap, setKakaoMap] = useState<any>(null);
  const [zoomStart, setZoomStart] = useState(false);
  const [pinRefresh, setPinRefresh] = useState(false);
  const [pinWidth, setPinWidth] = useState<number>(init.pinWidth);
  const [targetPin, setTargetPin] = useState<any>();
  const [pinArray, setPinArray] = useState([]);

  useEffect(() => {
    if (kakaoMap == null) {
      return;
    }
    kakaoMap.relayout();
  }, [kakaoMap, init]);

  const pinContent = `
        <div style="
          position: relative;
          left: -50%;
          transform: translateX(50%);
          top: 50%;
          width: ${Math.round(pinWidth)}px;
          height: ${Math.round(pinWidth)}px;
          border-radius: ${Math.round(pinWidth / 2)}px;
          background-color: #3D62AD99;
          border: solid ${Math.round(pinWidth / 25)}px #ffffff;
          box-shadow: ${
            pinWidth < 8
              ? `1px 1px 2px 1px #00000010;`
              : `1px 1px 3px 2px #00000020;`
          }
          transform-origin: 100% 50%;
          animation: pinIntro 0.25s cubic-bezier(0, 0.17, 0.28, 1);
        "></div>
        `;

  useEffect(() => {
    if (pinType !== "latest") {
      if (kakaoMap == null) {
        return;
      }
      kakaoMap.setCenter(
        new window.kakao.maps.LatLng(data?.latitude, data?.longitude)
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    if (pinType !== "latest") {
      targetPin?.setMap(null);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, pinWidth]);

  useEffect(() => {
    if (pinType !== "latest") {
      targetPin?.setMap(null);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomStart]);

  useEffect(() => {
    if (pinType !== "latest") {
      targetPin?.setMap(kakaoMap);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetPin]);

  useEffect(() => {
    if (pinType !== "latest") {
      if (kakaoMap == null) {
        return;
      }
      const pin = new window.kakao.maps.CustomOverlay({
        content: pinContent,
        position: new window.kakao.maps.LatLng(data?.latitude, data?.longitude),
        xAnchor: 0.5,
        yAnchor: 0.5,
        zIndex: 3,
      });
      setTargetPin(pin);
    }
  }, [data, pinContent, kakaoMap, pinWidth, pinType]);

  useEffect(() => {
    if (pinType == "latest") {
      pinArray.map((pin: any) => {
        pin.setMap(null);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    if (pinType == "latest") {
      pinArray.map((pin: any) => {
        pin.setMap(null);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomStart]);

  useEffect(() => {
    if (pinType == "latest") {
      if (kakaoMap == null) {
        return;
      }
      if (kakaoMap.getLevel() == 4) return;
      pinArray.map((pin: any) => {
        pin.setMap(null);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  useEffect(() => {
    if (pinType == "latest") {
      pinArray.map((pin: any) => {
        pin.setMap(kakaoMap);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinArray]);

  useEffect(() => {
    if (pinType == "latest") {
      if (kakaoMap == null) {
        return;
      }
      let pins = [] as any;
      data &&
        data.data.map((latest: Latest) => {
          const pin = new window.kakao.maps.CustomOverlay({
            content: `
                  <a href="/place?target=${latest.cust_no}">
                    <div
                      style="position: relative;"
                      onmouseenter="
                        this.children[1].style.display = 'block';
                        this.parentElement.style.zIndex = 4;
                      "
                      onmouseleave="
                        this.children[1].style.display = 'none';
                        this.parentElement.style.zIndex = 3;
                      "
                    >
                      <div style="
                        position: relative;
                        left: -50%;
                        transform: translateX(50%);
                        top: 50%;
                        width: ${Math.round(pinWidth)}px;
                        height: ${Math.round(pinWidth)}px;
                        border-radius: ${Math.round(pinWidth / 2)}px;
                        background-color: #3D62AD99;
                        border: solid ${Math.round(pinWidth / 10)}px #ffffff;
                        box-shadow: ${
                          pinWidth < 8
                            ? `1px 1px 2px 1px #00000010;`
                            : `1px 1px 3px 2px #00000020;`
                        }
                        transform-origin: 100% 50%;
                        animation: pinIntro 0.25s cubic-bezier(0, 0.17, 0.28, 1);
                      "></div>
                      <div style="
                        position: absolute;
                        display: none;
                        background-color: #33333399;
                        color: #ffffff;
                        font-size: 14px;
                        padding: 10px;
                        border-radius: 5px;
                        left: 50%;
                        bottom: ${Math.round(pinWidth + 10)}px;
                        transform: translateX(-50%);
                      ">
                        ${latest.cust_name}
                        <br/>
                      </div>
                    </div>
                  </a>
                `,
            position: new window.kakao.maps.LatLng(
              latest.latitude,
              latest.longitude
            ),
            xAnchor: 0.5,
            yAnchor: 0.5,
            zIndex: 3,
          });
          pins.push(pin);
        });
      setPinArray(pins);
    }
  }, [data, kakaoMap, pinWidth, pinRefresh, pinType]);

  useEffect(() => {
    if (pinType == "latest") {
      if (kakaoMap == null) {
        return;
      }
      const targetLatitude = data?.latest.filter(
        (item: Latest) => item.cust_no == targetId
      )[0].latitude;
      const targetLongitude = data?.latest.filter(
        (item: Latest) => item.cust_no == targetId
      )[0].longitude;
      kakaoMap.setCenter(
        new window.kakao.maps.LatLng(targetLatitude, targetLongitude)
      );
      kakaoMap.setLevel(4, { animate: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  useEffect(() => {
    const kakaoMapScript = document.createElement("script");
    kakaoMapScript.async = false;
    kakaoMapScript.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_API_KEY_KAKAO_MAP}&autoload=false`;
    document.head.appendChild(kakaoMapScript);

    const onLoadKakaoAPI = () => {
      window.kakao.maps.load(() => {
        const container = document.getElementById("map");
        const options = {
          center: new window.kakao.maps.LatLng(init.latitude, init.longitude),
          level: init.level,
        };
        const map = new window.kakao.maps.Map(container, options);
        window.kakao.maps.event.addListener(map, "zoom_start", function () {
          setZoomStart(true);
        });
        window.kakao.maps.event.addListener(map, "zoom_changed", function () {
          const level = map.getLevel();
          setZoomStart(false);
          setPinRefresh((prev) => !prev);
          pinType == "place"
            ? setPinWidth(280 / level)
            : pinType == "region"
            ? setPinWidth(2000 / level)
            : pinType == "latest"
            ? level < 9
              ? setPinWidth(160 / (level * 1.2))
              : setPinWidth(160 / (level * 2))
            : null;
        });
        setKakaoMap(map);
      });
    };

    kakaoMapScript.addEventListener("load", onLoadKakaoAPI);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      id="map"
      className={`w-[100%] mb-[20px]`}
      style={{ height: init.height }}
    ></div>
  );
}
