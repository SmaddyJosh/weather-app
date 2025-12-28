import React,{useState,useEffect} from "react";

import "./main.css";
function TimeBar(){
    const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000); // update every second
    return () => clearInterval(timer); // cleanup when component unmounts
  }, []);
   
  return(
    <div className="time-bar">
        {time.toLocaleTimeString()}
    </div>
  );


}
export default TimeBar;