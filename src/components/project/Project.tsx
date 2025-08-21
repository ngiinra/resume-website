import React from "react";
import { Link } from "react-router-dom";
import { TiArrowBack } from "react-icons/ti";
import type { ProjectType } from "../projects/ProjectType";
import ProjectTags from "../projects/ProjectTags";
import { FaGithub } from "react-icons/fa6";
import { colors } from "../../utility/colors.ts";
import type { ColorKey } from "../../utility/colors.ts";
import { HiMiniLink } from "react-icons/hi2";

function Project({ projectData }: { projectData: ProjectType }) {
  return (
    <div className="mx-auto max-w-7xl mt-5 p-3 lg:p-0">
      <Link
        to="/projects"
        className="mr-auto w-50 mb-4 flex gap-2 items-center px-5 py-3 transition-all duration-300 rounded-lg bg-stone-300 text-[var(--text-color)] hover:bg-blue-900 hover:text-[var(--bg-color)]"
      >
        <p>بازگشت به پروژه ها</p>
        <TiArrowBack className="size-5" />
      </Link>
      <div className="relative overflow-hidden rounded-lg">
        <div className=" h-[300px] w-full md:h-full md:w-full overflow-hidden rounded-lg object-fill">
          <img
            src={`/${projectData.img}`}
            className="m-1 max-h-[450px] object-cover w-full h-full rounded-lg"
          />
        </div>
        <div className="md:absolute w-full h-full bottom-0 md:bg-gradient-to-t md:from-black md:to-[rgba(0,0,0,0.1)] text-sm pointer-events-none">
          <div className="md:absolute w-full h-1/3 max-w-xl md:pr-10 mx-auto bottom-0">
            <p className="md:border-b-1 md:text-white text-black pb-2 mb-2 font-khodkar text-5xl">
              {projectData.title}
            </p>
            <ProjectTags tags={projectData.tags} />
          </div>
        </div>
      </div>
      <div className="mt-2 pt-3 border-t-1 border-stone-300 md:border-0 flex flex-col md:flex-row gap-5 justify-between">
        <div>
          <p className="mb-2">{projectData.desc}</p>
          <p className="text-justify text-sm">{projectData.more}</p>
        </div>
        <div className="flex flex-col gap-5">
          {!!projectData.github && (
            <Repo path={projectData.github} color="black" Icon={FaGithub} />
          )}
          {!!projectData.link && (
            <Repo path={projectData.link} color="blue" Icon={HiMiniLink} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Project;

function Repo({
  path,
  Icon,
  color,
}: {
  path: string;
  Icon: React.ComponentType<{ className?: string }>;
  color: ColorKey;
}) {
  return (
    <a
      href={path}
      target="_blank"
      rel="noopener noreferrer"
      className={`transition-all duration-300 ${colors[color].bgColor} text-[var(--bg-color)] ${colors[color].hoveredShadow} shadow-2xl inline-block rounded-2xl w-28 md:w-auto`}
    >
      <Icon className={`lg:size-30 size-25 rounded-lg m-1 lg:m-10`} />
    </a>
  );
}
