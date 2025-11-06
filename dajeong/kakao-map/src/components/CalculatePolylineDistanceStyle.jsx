const CalculatePolylineDistanceStyle = () => (
  <style>{`
    /* 지도 위 점 스타일 */
    .dot {
      overflow: hidden;
      width: 12px;
      height: 12px;
      border-radius: 6px;
      background: #db4040;
      border: 2px solid #fff;
      box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
    }

    /* 거리 정보 말풍선 */
    .dotOverlay {
      background: #fff;
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 5px 10px;
      font-size: 12px;
      line-height: 1.5;
      white-space: nowrap;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    }

    /* 총거리/도보/자전거 정보 */
    .distanceInfo {
      list-style: none;
      margin: 0;
      padding: 5px 10px;
    }

    .distanceInfo .label {
      display: inline-block;
      width: 40px;
      color: #555;
      font-weight: 500;
    }

    .distanceInfo .number {
      font-weight: 700;
      color: #db4040;
    }
  `}</style>
);

export default CalculatePolylineDistanceStyle;
