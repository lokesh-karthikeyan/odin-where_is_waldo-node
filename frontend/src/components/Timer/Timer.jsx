import { useEffect, useState } from "react";
import formatDuration from "../../utils/time";

const Timer = () => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setTime(Math.floor((Date.now() - start) / 1000));
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <div><h2>{formatDuration(time)}</h2></div>;
};

export default Timer;
