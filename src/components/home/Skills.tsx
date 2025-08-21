import { FaReact } from "react-icons/fa6";
import Skill from "./Skill";

function Skills() {
  return (
    <div className="max-w-6xl m-auto min-h-screen bg-[url('pics/bg2.svg')] bg-no-repeat">
      <h1 className="max-w-6xl m-auto font-khodkar text-5xl text-blue-900 mb-2 pb-2 text-right w-full">
        مهارت ها:
      </h1>
      <div className="flex flex-col lg:flex-row justify-between items-center my-2 mx-auto gap-5">
        <FaReact className="size-50 sm:size-80 mx-auto md:size-120 lg:size-150 text-blue-800 animate-spin-slow" />
        <div className="flex flex-col md:flex-row gap-3 flex-wrap lg:justify-end md:justify-center">
          <Skill title="HTML" percentage="90%" />
          <Skill title="JavaScript" percentage="70%" />
          <Skill title="Css" percentage="50%" />
          <Skill title="PHP" percentage="60%" />
          <Skill title="React Js" percentage="60%" />
          <Skill title="TailwindCss" percentage="70%" />
          <Skill title="Redux/ Redux toolkit" percentage="30%" />
          <Skill title="C++" percentage="30%" />
          <Skill title="Manual Testing" percentage="80%" />
          <Skill title="Blackbox Testing" percentage="100%" />
        </div>
      </div>
    </div>
  );
}

export default Skills;
