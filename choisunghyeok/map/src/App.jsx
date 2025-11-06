import {Map, MapMarker, CustomOverlayMap} from "react-kakao-maps-sdk";
import "./App.css";
import React, { useState } from "react";

export default function App() {
  const [mapCenter] = useState({lat: 37.6152686898331, lng: 126.715657922927});
  const [level, setLevel] = useState(8);
  const [selectedMarker, setSelectedMarker] = useState(null);

  const zoomIn = () => setLevel((prev) => (prev > 1 ? prev - 1 : prev));
  const zoomOut = () => setLevel((prev) => prev +1);

  const places = [
    {
      name: "시골향기",
      lat: 37.6442343, 
      lng: 126.7019779,
      desc: "한식 맛집, 다 맛있음",
    },
    {
      name: "한성치킨", 
      lat: 37.6495052, 
      lng: 126.6427931,
      desc: "무조건 후라이드!, 배달이 안됨ㅠ"
    },
    {
      name: "홍스시", 
      lat: 37.644923, 
      lng: 126.6701544,
      desc: "스페셜 세트로!, 단골이면 서비스 갈 때마다 주심"
    },
    {
      name: "모퉁이식당", 
      lat: 37.60582977, 
      lng: 126.769252285,
      desc: "원조갈비 추천!"
    },
    {
      name: "밤가시버거", 
      lat: 37.64410226, 
      lng: 126.67368666,
      desc: "감튀말고 고구마튀김으로!, 밀크쉐이크 변경!"
    },
    {
      name: "취빈",
      lat: 37.6399043,
      lng: 126.6806868,
      desc: "맛있는 중국집"
    },
    {
      name: "평화네 국밥",
      lat: 37.7024766 ,
      lng: 126.6605641,
      desc: "뼈해장국이 끝내줘요~"
    },
  ];

  return (
    <div className="mapWrapper">
      <div className="controls">
        <button onClick={zoomIn}>+</button>
        <button onClick={zoomOut}>-</button>
      </div>

      <Map className="map" center={mapCenter} level={level} draggable>
        {places.map((place, index) => (
          <div key={index}>
            <MapMarker
              position={{lat: place.lat, lng: place.lng}}
              clickable={true}
              onClick={() => setSelectedMarker(place.name)}
            />
        {selectedMarker === place.name && (
          <CustomOverlayMap position={{lat: place.lat, lng: place.lng}}>
            <div className="overlay">
              <div className="overlay-content">
                <b className="overlay-title">{place.name}</b>
                <b className="overlay-desc">{place.desc}</b>
                <button
                className="close-btn"
                onClick={() => setSelectedMarker(null)}
              >닫기</button>
              </div>
            </div>
          </CustomOverlayMap>
        )}
      </div>
    ))}
  </Map>
</div>
  );
}