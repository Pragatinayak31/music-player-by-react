import React from "react";
import { Outlet } from "react-router";
import SidePage from "../Pages/SidePage";
import Navbar from "../Pages/Navbar";
import Song from "../Pages/Song";

const HomeLayout = () => {
  let musicArr = [
    {
      id: "01",
      img: "https://imgs.search.brave.com/2fQoMsMOV69O4NLtg5MMjhWUvjalj5FmGduy1IXiyx0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzZjLzBm/LzdhLzZjMGY3YWI5/ZTI1ZTI1NDk0ZjE4/NTkyNjc4NTVhNDEx/LmpwZw",
      name: "Kuch to Hua",
      src:"/musics/kuch-to-hua-hai.mp3"
    },
    {
      id: "02",
      img: "https://imgs.search.brave.com/socIpAzAp7W8Hk6y__Fih-I-oCIqFOe0eWuOJNZZdxs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE4L2U5/LzRkLzE4ZTk0ZDM5/MzYyNmQyOTBkYjNk/MDdkNjNlZjc2MzM3/LmpwZw",
      name: "Agar tum saat ho ",
      src:"/musics/agar-tum-saat-ho.mp3"
    },
    {
      id: "03",
      img: "https://imgs.search.brave.com/3A9JkI9AuYStuCRagVj0Y-ckQ0NR2XDFSvhaw4vZ2lI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudGltZXNub3du/ZXdzLmNvbS90aHVt/Yi9tc2lkLTEwNjEy/NzY1Nyx0aHVtYnNp/emUtNzU2ODYsd2lk/dGgtMTI4MCxoZWln/aHQtNzIwLHJlc2l6/ZW1vZGUtNzUvMTA2/MTI3NjU3LmpwZw",
      name: "Besharam Rang",
      src:"/musics/besharam-rang.mp3"
    },
    {
      id: "04",
      img: "https://imgs.search.brave.com/d9ta4nIk5mmye-q95b2-FqKDbf9zo--smmrIBSDBcZc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS1jYWNoZS5jaW5l/bWF0ZXJpYWwuY29t/L3AvNTAweC9taXNy/cmlqZy9odW0tdHVt/LWluZGlhbi1kdmQt/bW92aWUtY292ZXIu/anBnP3Y9MTQ1NjU1/MDYwMA",
      name: "Hum tum",
      src:"/musics/huum-tum.mp3"
    },
    {
      id: "05",
      img: "https://imgs.search.brave.com/VVznpm7hbHryFCGFHTgQxkOlD_ITuDZrmQDtCT21jyo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hLnRo/dW1icy5yZWRkaXRt/ZWRpYS5jb20vZno2/d2NNNHhhXzlQY1pN/Tm1mckVsVm5VVGUz/VVVBdmQ5aG5PX1U3/NjNoNC5qcGc",
    name: "Sawaar-loon",
      src:"/musics/swaar-loon.mp3"
    },
    {
      id: "06",
      img: "https://imgs.search.brave.com/Z9NnCt-zqbg1HCv8BnEfEepdolVidslC6ZcVvKYsNpU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jLnNh/YXZuY2RuLmNvbS84/MjUvQVpVTC1QdW5q/YWJpLTIwMjUtMjAy/NTA4MDYxNjMyMDYt/NTAweDUwMC5qcGc",
      name: "Azul",
      src:"/musics/azul.mp3"
    },
    {
      id: "07",
      img: "https://imgs.search.brave.com/VxK64DgrIEjj6zOUaYqHuT7SYJfvvsTzf3EGpgvoYQQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuc29jaW9meW1l/LmNvbS90aHVtYi9p/bWdzaXplLTE2ODA5/Mixtc2lkLTE1MTA0/Mzg4OSx3aWR0aC04/MDAsaGVpZ2h0LTQ1/MCxyZXNpemVtb2Rl/LTEsd2VicC0xLzE1/MTA0Mzg4OS5qcGc",
      name: "Raanjhan",
      src:"/musics/raanjhan.mp3"
    },

    {
      id: "08",
      img: "https://imgs.search.brave.com/Ir19mLbNFntl1vOyxWamISE9iiLhQab5DgYJbbwyksY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMS5z/bmRjZG4uY29tL2Fy/dHdvcmtzLXlRYWJ6/WThUUHdVVjBLY1Et/d21hY2pBLXQxMDgw/eDEwODAuanBn",
      src: "/musics/dekha-tenu.mp3",
      name: "Dekha tenu ",
    },
  ];
  return (
    <div className="flex h-screen w-full bg-black text-white p-2 overflow-hidden ">
      <div className="    flex flex-col p-2 ">
        <h1 className="w-full flex  justify-around items-center mt-5 mb-2 text-xl font-semibold">
          Music
        </h1>
        {musicArr.map((elem) => {
          return <SidePage key={elem.id} elem={elem} />;
        })}
      </div>

      <div className="w-full h-full overflow-y-auto scrollbar-hide ml-4">
        <Navbar />
        <Outlet />
        <Song />
      </div>
    </div>
  );
};

export default HomeLayout;
