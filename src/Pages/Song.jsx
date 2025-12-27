import { Play } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { Pause } from "lucide-react";
import { playAndPause } from "../Features/MusicSlice";

const Song = () => {
  const { currentMusic, isPlaying } = useSelector((state) => state.music);
  const dispatch = useDispatch();
  const audioRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (audioRef.current && currentMusic) {
      audioRef.current.src = currentMusic.src;

      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentMusic, isPlaying]);

  let handelDuration = () => {
    setDuration(audioRef.current.duration);
    setCurrentTime(audioRef.current.currentTime);
  };

  let handleTime = (time) => {
    if (isNaN(time)) return "0:00";
    return moment.utc(time * 1000).format("m:ss");
  };
  // --------------------------------------------------------------------------------------------------------------------
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const percentage = (audio.currentTime / audio.duration) * 100;
      setProgress(percentage || 0);
      setCurrentTime(audio.currentTime); // 👈 ye line add kar
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

  let handleTimeBar = (e) => {
    const newTime = (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(e.target.value);
    setCurrentTime(newTime);
  };

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // -------------------------------------------------------------------------------------------------------------------------
  if (!currentMusic) return null;

  return (
    <div className="w-full h-[40%] p-[10px] flex items-center justify-between bg-gradient-to-b from-gray-700 to-black text-white shadow-lg">
      <div className="h-full w-[30%] flex items-center justify-center  ">
        <div className="w-60 h-60 rounded-lg overflow-hidden shadow-md">
          <img
            className="w-full h-full object-cover rounded"
            src={currentMusic.img}
            alt={currentMusic.name}
          />
        </div>
      </div>

      <div className="w-[70%] h-full flex flex-col justify-center px-6 space-y-4">
        <h1 className="text-3xl font-bold">{currentMusic.name}</h1>
        <h3 className="text-lg text-gray-300">Artist Name</h3>
        <div className="flex items-center justify-center gap-4 mt-4">
          <button className="px-4 py-2  ">
            <ChevronLeft />
          </button>
          <button
            onClick={() => dispatch(playAndPause())}
            className="px-4 py-2 text-white font-semibold  active:scale-95 transition-all duration-300"
          >
            {isPlaying ? <Pause /> : <Play />}
          </button>
          <button className="px-4 py-2">
            <ChevronRight />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm">{handleTime(currentTime)}</span>
          <input
            onChange={handleTimeBar}
            value={progress}
            type="range"
            className="w-full accent-pink-500 cursor-pointer"
          />
          <span className="text-sm">{handleTime(duration)}</span>
        </div>

        <audio ref={audioRef} onTimeUpdate={handelDuration} />
      </div>
    </div>
  );
};

export default Song;
