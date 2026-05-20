import { icon, icon_2, icon_3, icon_4 } from "./image";
import { FaArrowRight } from "react-icons/fa";

const App = () => {
  return (
    
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-10">

      {/* heading */}
       <div className="w-full" style={{ marginLeft: '55vh' }}>
        <p className="text-lg">Explore our classes and master trending skills!</p>
        <p className="text-black font-bold text-3xl">
          Dive Into
          <span className="text-green-600 font-bold text-3xl">What's Hot Right Now!</span>
          <span className="text-2xl">🔥</span>
        </p>
      </div>


      <div className="flex items-center gap-6">
        {/* Big Card */}
        <div
          className="bg-red-800 h-[460px] w-[592px] rounded-4xl flex flex-col"
          style={{ padding: "24px 32px" }}
        >
          {/* Top */}
          <div
            className="flex justify-end items-center gap-2 text-white font-semibold cursor-pointer group"
            style={{ marginBottom: "2px", paddingTop: "8px" }}
          >
            <p> View all Courses</p>{" "}
            <span className="group-hover:animate-bounce-x">
              <FaArrowRight color="white" />
            </span>
          </div>

          {/* Middle - Icons */}
          <div className="flex justify-evenly items-center flex-1">
            <img src={icon} alt="react" className="w-24 h-24 object-contain" />
            <img src={icon_2} alt="Hash" className="w-24 h-24 object-contain" />
            <img src={icon_3} alt="icon" className="w-24 h-24 object-contain" />
            <img
              src={icon_4}
              alt="Design"
              className="w-24 h-24 object-contain"
            />
          </div>

          {/* Bottom */}
          <div
            className="flex justify-center gap-4 pb-4"
            style={{ marginBottom: "24px" }}
          >
            <div className="font-bold text-white text-[160px] leading-none">
              23<sup className="text-6xl align-super">+</sup>
            </div>
            <div className="flex flex-col" style={{ marginTop: "24px" }}>
              <p
                className="font-bold text-white text-3xl"
                style={{ marginBottom: "24px" }} >
                All Courses
              </p>
              <p className="text-white font-normal text-lg ">
                courses you're powering
              </p>
              <p className="text-white  font-normal text-lg">
                through right now.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 group">
          {/* Small Card 1 */}
          <div className="box-color rounded-3xl h-[460px] w-[250px] px-6 py-6 flex flex-col justify-evenly cursor-pointer group relative">
            <div className="flex justify-center">
              <span className="text-red-700 font-bold text-3xl [writing-mode:vertical-rl] rotate-180">
                Upcoming{" "}
              </span>
              <span className="text-red-700 font-bold text-3xl [writing-mode:vertical-rl] rotate-180">
                Courses
              </span>
              <span className="text-red-700 font-semibold [writing-mode:vertical-rl] rotate-180">
                exciting new courses
              </span>
              <span className="text-red-700 font-semibold [writing-mode:vertical-rl] rotate-180">
                waiting to boost your skills.
              </span>
            </div>
            <div className="flex justify-center items-center ">
              <div className="font-bold text-red-700 text-9xl relative">
                05
                <span
                  className="text-6xl absolute -top-4 -right-6 transition-transform duration-300 group-hover:translate-y-2
              group-hover:translate-x-2"
                >
                  +
                </span>
              </div>
            </div>
          </div>

          {/* Small Card 2 */}
          <div className="box-color rounded-3xl h-[460px] w-[250px] px-6 py-6 flex flex-col justify-evenly cursor-pointer group relative">
            <div className="flex justify-center  ">
              <span className="text-red-700 font-bold text-3xl [writing-mode:vertical-rl] rotate-180">
                Ongoing
              </span>
              <span className="text-red-700 font-bold text-3xl [writing-mode:vertical-rl] rotate-180">
                Courses
              </span>
              <span className="text-red-700 font-semibold [writing-mode:vertical-rl] rotate-180">
                currently happening—don't
              </span>
              <span className="text-red-700 font-semibold [writing-mode:vertical-rl] rotate-180">
                miss out on the action!
              </span>
            </div>

            <div className="flex justify-center items-center">
              <div className="font-bold text-red-700 text-9xl relative">
                10
                <span
                  className="text-6xl absolute -top-4 -right-6 transition-transform duration-300 group-hover:translate-y-2
              group-hover:translate-x-2"
                >
                  +
                </span>
              </div>
            </div>

            {/* Click me  */}
            <div className="absolute -top-8 right-4 flex items-center gap-1 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <p className="text-red-700 font-semibold text-sm">Click me</p>
              <FaArrowRight color="red" size={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
