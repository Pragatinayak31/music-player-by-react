import React from "react";

const MainPage = () => {
  let card = [
    {
      img: "https://imgs.search.brave.com/x0Ka_WZl7TzH0ziQmQGs2lKX_avik5GWkQuxED4RvHc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGFsbGVuZ2VzdG9y/ZS5jb20vY2RuL3No/b3AvcHJvZHVjdHMv/UmFhbV9MZWVsYV8t/X0RlZXBpa2FfUGFk/dWtvbmVfLV9Cb2xs/eXdvb2RfQ2xhc3Np/Y19IaW5kaV9Nb3Zp/ZV9Qb3N0ZXJfMWNk/MmNkMTktMTcxNi00/NGUyLTkxNzEtZTAz/ODc0NGQxYjMxX2dy/YW5kZS5qcGc_dj0x/NTcwMTI2OTY5",
      sname: "Shreya Ghoshal",
      mname: "Nagada Sang Dhol",
    },
    {
      img: "https://imgs.search.brave.com/3A9JkI9AuYStuCRagVj0Y-ckQ0NR2XDFSvhaw4vZ2lI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudGltZXNub3du/ZXdzLmNvbS90aHVt/Yi9tc2lkLTEwNjEy/NzY1Nyx0aHVtYnNp/emUtNzU2ODYsd2lk/dGgtMTI4MCxoZWln/aHQtNzIwLHJlc2l6/ZW1vZGUtNzUvMTA2/MTI3NjU3LmpwZw",
      sname: "Shilpa Rao",
      mname: "Besharam Rang",
    },
    {
      img: "https://imgs.search.brave.com/3nIbIBCmQ6DrpY6wmhUGXgSb-ZfbY-cDgV1NIk_54Ng/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9maWxt/ZmFyZS53d21pbmRp/YS5jb20vY29udGVu/dC8yMDIxL2p1bC9r/YXRyaW5hLWthaWYt/c29uZy1oZWVyLWJh/ZG5hYW0uanBn",
      sname: "Romy",
      mname: "Heer Badnam",
    },
    {
      img: "https://imgs.search.brave.com/_DW-gGg1NjURiZF32FKWBCTCr6IgNUKNPrp9lWdBNyg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMxLmh1bmdhbWEu/Y29tL3RyOm4tYV8x/MV94cy9jLzEvMjE5/L2M3ZS85NTI5Njgy/NS85NTI5NjgyNV84/MDB4ODAwLmpwZz92/ZXJzaW9uPTEyXzU1",
      sname: "Arijit Singh",
      mname: "Apna Bana le",
    },
    {
      img: "https://imgs.search.brave.com/HlnMtjORR-kG9ARuQE0nZid004kq-S91Wak7KpxnGVI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDg4MDcz/OTAuanBn",
      sname: "Yo-Y0 Honey singh",
      mname: "Ke menu pyaar na mile",
    },
    {
      img: "https://imgs.search.brave.com/ebD-wL5NiM3xm9dwf1-jCY_XUz9tXkOltEcCRVoH4dA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDg4MDc0/MTEuanBn",
      sname: "HarshDeep Kaur",
      mname: "Hichki",
    },
    {
      img: "https://imgs.search.brave.com/2fQoMsMOV69O4NLtg5MMjhWUvjalj5FmGduy1IXiyx0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzZjLzBm/LzdhLzZjMGY3YWI5/ZTI1ZTI1NDk0ZjE4/NTkyNjc4NTVhNDEx/LmpwZw",
      sname: "Guru Randhava",
      mname: "Azul ",
    },
    {
      img: "https://imgs.search.brave.com/pvklPDq76N7tJXt63HuX1QpkTho5cqCnO13URxfijYM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hMTAu/Z2FhbmFjZG4uY29t/L2duX2ltZy9hbGJ1/bXMvZHdOMzl5ODNE/UC9OMzlNcVhWWDNE/L3NpemVfbV8xNzU0/NDc5MDk1LmpwZw",
      sname: "Arijit Singh",
      mname: "Tum Hi Ho",
    },

  ];

  return (
    
    <div className="w-full flex-1 overflow-x-auto scrollbar-hide">
      <div className="w-full  mt-10 px-2 flex  items-center gap-5 overflow-x-auto  scroll-smooth scrollbar-hide">
        {card.map((elem, index) => (
          <div
            key={index}
            className="flex-shrink-0 overflow-hidden w-[200px] h-[250px] relative rounded-[10px] shadow-[0_0_10px_transparent] hover:shadow-[0_0_20px_white] transition-all duration-300 ease-in-out group"
          >
            <img
              className="w-full h-full object-cover rounded-[10px] transition-all duration-300 ease-in-out opacity-90 group-hover:opacity-30 group-hover:scale-110"
              src={elem.img}
              alt={elem.mname}
            />
            <h3 className="absolute bottom-[40px] left-[10px] text-[18px] text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {elem.sname}
            </h3>
            <h4 className="absolute bottom-[15px] left-[10px] text-[15px] text-white/70 font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {elem.mname}
            </h4>
          </div>
        ))}
      </div> 
    </div>
  );
};

export default MainPage;
