import React, { useState } from "react";
import { Heart } from "lucide-react";
import { Play } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { playSong } from "../Features/MusicSlice";
import { Pause } from "lucide-react";
import { CircleArrowDown } from 'lucide-react';

const SidePage = ({ elem }) => {
  const { currentMusic, isPlaying } = useSelector((state) => state.music);
  const dispatch = useDispatch();

  // const [icon, setIcon] = useState(false)

  

  return (
    <div className="w-90 h-full top-0 left-0 bottom-0  mt-3">
      <div
      
        className="w-full h-[10%] flex items-center justify-around cursor-pointer transition duration-300 hover:scale-110 mt-3"
      >
        <h4>{elem.id}</h4>

        <div className="w-16 ml-10 h-16">
          <img
            className="w-full h-full object-cover rounded-md"
            src={elem.img}
            alt={elem.name}
          />
        </div>

        <h2 className="w-40 text-lg font-semibold ml-10">{elem.name}</h2>

        <div className=" ml-2 " onClick={() => dispatch(playSong(elem))}>
          {currentMusic?.id === elem.id && isPlaying ? <Pause /> : <Play />}
        </div>
        <div className=" ml-2 " >
          {/* {icon ? <CircleArrowDown/>:<Heart/> } */}
        </div>
      </div>
    </div>
  );
};

export default SidePage;
