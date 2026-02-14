import { useState, useRef } from "react";
import styles from "./Map.module.css";

const Map = ({ imageUrl, onImageClick }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0, xPct: 0, yPct: 0 });
  const [showLens, setShowLens] = useState(false);
  const imgRef = useRef(null);

  const getCoords = (event) => {
    const rect = imgRef.current.getBoundingClientRect();
    const x    = event.clientX - rect.left;
    const y    = event.clientY - rect.top;
    const xPct = (x / rect.width) * 100;
    const yPct = (y / rect.height) * 100;
    const { width } = rect;

    return { x, y, xPct, yPct, containerWidth: width };
  };

  const handleMouseMove = (event) => {
    setCoords(getCoords(event));
  };

  const handleMouseClick = (event) => {
    const clickCoords = getCoords(event);
    if (onImageClick) onImageClick(clickCoords);
  };

  const zoomLevel = 2;
  const lensSize = 100;
  const backgroundSizeValue = (coords.containerWidth / lensSize) * zoomLevel * 100;

  return (
    <div
      className={styles.imageWrapper}
      onMouseEnter={() => setShowLens(true)}
      onMouseLeave={() => setShowLens(false)}
      onMouseMove={handleMouseMove}
      onClick={handleMouseClick}
      style={{
        '--x': `${coords.x}px`,
        '--y': `${coords.y}px`,
        '--x-pct': `${coords.xPct}%`,
        '--y-pct': `${coords.yPct}%`,
        '--img-w': coords.containerWidth,
        '--bg-url': `url(${imageUrl})`,
        '--bg-size': `${backgroundSizeValue}%`
      }}
    >
      <img ref={imgRef} src={imageUrl} className={styles.mainImage} alt="Waldo Map" />
      {showLens && <div className={styles.magnifier} />}
    </div>
  );
};

export default Map;
