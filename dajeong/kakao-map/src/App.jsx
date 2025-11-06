import { useState, useEffect } from "react";
import {
  Map,
  MapMarker,
  Polyline,
  CustomOverlayMap,
} from "react-kakao-maps-sdk";
import "./App.css";
import CalculatePolylineDistanceStyle from "./components/CalculatePolylineDistanceStyle";
export default function App() {
  // Map 기본 정보 저장
  const [state, setState] = useState({
    center: {
      lat: 37.566826,
      lng: 126.9786567,
    },
    errMsg: null,
    isLoading: true,
  });

  // 마커 Open 상태 저장
  const [isOpen, setIsOpen] = useState(false);

  // 선 긋기
  const [isdrawing, setIsdrawing] = useState(false);
  const [clickLine, setClickLine] = useState();
  const [paths, setPaths] = useState([]);
  const [distances, setDistances] = useState([]);
  const [mousePosition, setMousePosition] = useState({
    lat: 0,
    lng: 0,
  });
  const [moveLine, setMoveLine] = useState();

  const handleClick = (_map, mouseEvent) => {
    if (!isdrawing) {
      setDistances([]);
      setPaths([]);
    }
    setPaths((prev) => [
      ...prev,
      {
        lat: mouseEvent.latLng.getLat(),
        lng: mouseEvent.latLng.getLng(),
      },
    ]);
    setDistances((prev) => [
      ...prev,
      Math.round(clickLine.getLength() + moveLine.getLength()),
    ]);
    setIsdrawing(true);
  };

  const handleMouseMove = (_map, mouseEvent) => {
    setMousePosition({
      lat: mouseEvent.latLng.getLat(),
      lng: mouseEvent.latLng.getLng(),
    });
  };

  const handleRightClick = (_map, _mouseEvent) => {
    setIsdrawing(false);
  };

  const DistanceInfo = ({ distance }) => {
    const walkkTime = (distance / 67) | 0;
    const bycicleTime = (distance / 227) | 0;

    return (
      <ul className="dotOverlay distanceInfo">
        <li>
          <span className="label">총거리</span>{" "}
          <span className="number">{distance}</span>m
        </li>
        <li>
          <span className="label">도보</span>{" "}
          {walkkTime > 60 && (
            <>
              <span className="number">{Math.floor(walkkTime / 60)}</span> 시간{" "}
            </>
          )}
          <span className="number">{walkkTime % 60}</span> 분
        </li>
        <li>
          <span className="label">자전거</span>{" "}
          {bycicleTime > 60 && (
            <>
              <span className="number">{Math.floor(bycicleTime / 60)}</span>{" "}
              시간{" "}
            </>
          )}
          <span className="number">{bycicleTime % 60}</span> 분
        </li>
      </ul>
    );
  };

  // geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setState((prev) => ({
            ...prev,
            center: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
            isLoading: false,
          }));
        },
        (err) => {
          setState((prev) => ({
            ...prev,
            errMsg: err.message,
            isLoading: false,
          }));
        }
      );
    } else {
      setState((prev) => ({
        ...prev,
        errMsg: "geolocation을 사용할 수 없어요...",
        isLoading: false,
      }));
    }
  }, []);

  // 카페 이미지 불러오기 및 카페 좌표 저장
  const markerImageSrc =
    "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/category.png";

  const imageSize = { width: 22, height: 26 };
  const spriteSize = { width: 36, height: 98 };

  const coffeePositions = [
    { lat: 37.47988163465963, lng: 126.99901355764966 },
    { lat: 37.4792171431416, lng: 126.99944318790187 },
    { lat: 37.48635297619409, lng: 126.99389709820699 },
    { lat: 37.490209232422224, lng: 126.99286780326639 },
  ];
  const coffeeOrigin = { x: 10, y: 0 };

  return (
    <div className="mapWrapper">
      <CalculatePolylineDistanceStyle />
      <Map
        className="map"
        center={state.center}
        level={3}
        onClick={handleClick}
        onRightClick={handleRightClick}
        onMouseMove={handleMouseMove}
      >
        {/* 기능 1.  geolocation으로 현재 위치 불러오기*/}
        {!state.isLoading && (
          <MapMarker position={state.center} onClick={() => setIsOpen(!isOpen)}>
            {isOpen &&
              (state.errMsg ? (
                state.errMsg
              ) : (
                <div className="markerWrapper">
                  <img className="finger" src="./src/assets/finger.png" />
                  <p>당신은 여기 있어!</p>
                </div>
              ))}
          </MapMarker>
        )}

        {/* 기능 2. 다양한 이미지 마커 표시하기 - 카페 */}
        {coffeePositions.map((position) => (
          <MapMarker
            key={`coffee-${position.lat},${position.lng}`}
            position={position}
            image={{
              src: markerImageSrc,
              size: imageSize,
              options: {
                spriteSize: spriteSize,
                spriteOrigin: coffeeOrigin,
              },
            }}
          />
        ))}

        {/* 기능 3. 선의 거리 계산하기*/}
        <Polyline
          path={paths}
          strokeWeight={3} // 선의 두께
          strokeColor={"#db4040"} // 선의 색깔
          strokeOpacity={1} // 선의 불투명도
          strokeStyle={"solid"} // 선의 스타일
          onCreate={setClickLine}
        />
        {paths.map((path) => (
          <CustomOverlayMap
            key={`dot-${path.lat},${path.lng}`}
            position={path}
            zIndex={1}
          >
            <span className="dot"></span>
          </CustomOverlayMap>
        ))}
        {paths.length > 1 &&
          distances.slice(1, distances.length).map((distance, index) => (
            <CustomOverlayMap
              key={`distance-${paths[index + 1].lat},${paths[index + 1].lng}`}
              position={paths[index + 1]}
              yAnchor={1}
              zIndex={2}
            >
              {!isdrawing && distances.length === index + 2 ? (
                <DistanceInfo distance={distance} />
              ) : (
                <div className="dotOverlay">
                  거리 <span className="number">{distance}</span>m
                </div>
              )}
            </CustomOverlayMap>
          ))}
        <Polyline
          path={isdrawing ? [paths[paths.length - 1], mousePosition] : []}
          strokeWeight={3} // 선의 두께
          strokeColor={"#db4040"} // 선의 색깔
          strokeOpacity={0.5} // 선의 불투명도
          strokeStyle={"solid"} // 선의 스타일
          onCreate={setMoveLine}
        />
        {isdrawing && (
          <CustomOverlayMap position={mousePosition} yAnchor={1} zIndex={2}>
            <div className="dotOverlay distanceInfo">
              총거리{" "}
              <span className="number">
                {Math.round(clickLine.getLength() + moveLine.getLength())}
              </span>
              m
            </div>
          </CustomOverlayMap>
        )}
      </Map>
    </div>
  );
}
