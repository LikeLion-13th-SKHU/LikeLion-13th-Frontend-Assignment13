import { useState } from "react";
import { Map, MapMarker, ZoomControl, MapTypeControl } from "react-kakao-maps-sdk";
import "./App.css";

export default function App() {
  // 시작
  const [center, setCenter] = useState({ lat: 37.48750415432594, lng: 126.82580887749724 });
  // 지도 클릭으로 추가되는 핀들
  const [pins, setPins] = useState([]);

  // 이벤트: 클릭 지점에 핀 추가
  const handleMapClick = (_t, mouseEvent) => {
    const latlng = mouseEvent.latLng;
    setPins((prev) => [
      ...prev,
      { id: Date.now(), lat: latlng.getLat(), lng: latlng.getLng() },
    ]);
  };

  return (
    <div className="mapWrapper">
      <Map
        center={center}
        level={5}
        style={{ width: "100%", height: "560px", borderRadius: 12 }}
        onClick={handleMapClick}
        onDragEnd={(map) => {
          const c = map.getCenter();
          setCenter({ lat: c.getLat(), lng: c.getLng() });
        }}
      >
        {/* 타입 전환, 줌 */}
        <MapTypeControl position={"TOPRIGHT"} />
        <ZoomControl position={"RIGHT"} />

        {/* 성공회대학교 마커 */}
        <MapMarker position={{ lat: 37.48750415432594, lng: 126.82580887749724 }}>
          <div style={{ fontSize: 12 }}>성공회대학교</div>
        </MapMarker>

        {/* 지도 클릭 추가 핀 */}
        {pins.map((p) => (
          <MapMarker key={p.id} position={{ lat: p.lat, lng: p.lng }} />
        ))}
      </Map>
    </div>
  );
}



