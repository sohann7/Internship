import React, { useState } from "react";
import "./App.css";
import { first, pho, Pic, Pic_2, Pic_3, Pic_4, wow } from "./image";

const App = () => {
  const [current, setCurrent] = useState(0);
  const slides = [0];
  const total = 0;
  const goTo = (index: number) =>
    setCurrent((index + slides.length) % slides.length);

  return (
    <div>
      <div className="container max-auto px-4 ">
        <div className=" mb-8 ">
          <p className="font-normal text-xl mb-2 group">
            Your SkillShikhya Journey
          </p>
          <h3 className="text-3xl font-bold">
            <span className="text-green-600">Step</span> In.
            <span className="text-green-600">Skill</span> Up.
            <span className="text-green-600">Stand</span> Out.
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative">
          <div className="relative overflow-hidden rounded-3xl min-h-[341px] group">
            {/* Original card - slides left on hover */}
            <div
              className="bg-red-400 rounded-3xl p-6 relative min-h-[341px] 
      transition-transform duration-500 ease-in-out 
      group-hover:-translate-x-full"
            >
              <img
                src={Pic}
                alt="img"
                className=" absolute top-4 -left-25 w-110 h-110 object-contain group-hover:animate-bounce-x"
              />
              <div className="absolute top-6 right-6 max-w-[55%] space-y-4">
                <p className="heading">Start with Clarity</p>
                <p className="sub-heading">Step into a better learning path</p>
                <p className="para">
                  Overwhelmed by too many learning options? SkillShikhya
                  provides a clear, curated roadmap from the start.
                </p>
              </div>
            </div>

            {/* New card - slides in from right on hover */}
            <div
              className="bg-red-400 rounded-3xl p-6 absolute inset-0 
      translate-x-full transition-transform duration-500 ease-in-out 
      group-hover:translate-x-0"
            >
              <img
                src={first}
                alt="img"
                className=" absolute top-2 left-[30px] w-100 h-100 object-contain group-hover:animate-bounce-x"
              />
              <img
                src={wow}
                alt="img"
                className=" absolute top-45 left-[400px] w-28 h-28 object-contain group-hover:animate-bounce-x"
              />
              <img
                src={wow}
                alt="img"
                className=" absolute top-6 left-[40px] w-28 h-28 object-contain group-hover:animate-bounce-x"
              />
              <div className="absolute top-6 left-90 max-w-[55%] space-y-4">
                <button
                  onClick={() => setCurrent((current - 1 + total) % total)}
                  className="absolute left-[-320px] top-[150px] -translate-y-1/2 -translate-x-1/2
                   w-14 h-14 rounded-full bg-white flex items-center justify-center"
                >
                  ‹
                </button>
                <p className="sub-heading font-semibold">Clarity unlocked-</p>
                <p className="sub-heading font-semibold">
                  stickers,sips and skills
                </p>
                <p className="sub-heading font-semibold relative">all in one go!</p>
                <button
                  onClick={() => setCurrent((current + 1) % total)}
                  className="absolute right-4 top-[150px] -translate-y-1/2 translate-x-1/2
                             w-14 h-14 rounded-full bg-white z-10
                             flex items-center justify-center text-xl">›
                </button>
              </div>
            </div>
          </div>
          {/* right */}

          <div className="relative overflow-hidden rounded-3xl min-h-[341px] group">
            <div
              className="custom-rightColor rounded-3xl p-6 relative min-h-[341px]
                            transition-transform duration-500 ease-in-out 
      group-hover:-translate-x-full"
            >
              <div className="absolute top-6 left-6 max-w-[55%] space-y-4">
                <p className="heading">Learn by Doing</p>
                <p className="sub-heading">Practical skills, real projects.</p>
                <p className="para">
                  Theory is great, but action is better. At SkillShikshya, you
                  learn by doing. Hands-on projects and real-world scenarios
                  help you build, break, and create—leading to true mastery.
                </p>
              </div>
              <img
                src={Pic_2}
                alt="img"
                className="absolute top-4 -right-20 w-110 h-100 object-contain"
              />
            </div>

            {/* New card - slides in from LEFT on hover */}
             <div
              className="custom-rightColor rounded-3xl p-6 absolute inset-0 
      translate-x-full transition-transform duration-500 ease-in-out 
      group-hover:translate-x-0"
            >
              <img
                src={pho}
                alt="img"
                className=" absolute top-2 left-[40px] w-120 h-110 object-contain group-hover:animate-bounce-x"
              />
              <div className="absolute top-10 left-20 max-w-[55%] space-y-2">
               <p className="sub-heading font-semibold">Focused faces-learning</p>
                <p className="sub-heading font-semibold">
                  mode:ON!
                </p>
                
                <button
                  onClick={() => setCurrent((current - 1 + total) % total)}
                  className="absolute left-[-30px] top-[150px] -translate-y-1/2 -translate-x-1/2
                   w-14 h-14 rounded-full bg-white flex items-center justify-center"
                >
                  ‹
                </button>
                
                <button
                  onClick={() => setCurrent((current + 1) % total)}
                  className="absolute -right-[230px] top-[150px] -translate-y-1/2 translate-x-1/2
                             w-14 h-14 rounded-full bg-white z-10 
                             flex items-center justify-center text-xl">›
                </button>
              </div>
            </div>
          </div>

          {/* bottom-left */}
          <div className="custom-btLeft rounded-3xl p-6 relative min-h-[341px]">
            <img
              src={Pic_3}
              alt="img"
              className=" group-hover:animate-bounce-x absolute top-6 -left-20 w-110 h-110 object-contain"
            />

            <div className="absolute top-6 right-6 max-w-[55%] space-y-4">
              <p className="heading">Get Mentored & Supported</p>
              <p className="sub-heading">You're not learning alone.</p>
              <p className="para">
                Stuck or need feedback? SkillShikshya’s community of mentors and
                learners has your back with live support, interactive
                discussions, and expert insights. You’re never on your own.
              </p>
            </div>
          </div>

          {/* bottom-right*/}

          <div className="custom-btRight rounded-3xl p-6 relative min-h-[341px]">
            <div className="absolute top-6 left-6 max-w-[55%] space-y-4">
              <p className="heading">Learn by Doing</p>
              <p className="sub-heading">Practical skills, real projects.</p>
              <p className="para">
                Theory is great, but action is better. At SkillShikshya, you
                learn by doing. Hands-on projects and real-world scenarios help
                you build, break, and create—leading to true mastery.
              </p>
            </div>
            <img
              src={Pic_4}
              alt="img"
              className="absolute top-8 -right-20 w-110 h-100 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
