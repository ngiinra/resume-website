import { Link } from "react-router-dom";
import useObsserver from "../../hooks/useObserver";
import ProjectTags from "../projects/ProjectTags";

function ProjectItemInSection({
  id,
  img,
  desc,
  tags,
}: {
  id: string;
  img: string;
  desc: string;
  tags: string[];
}) {
  const { ref, isVisible } = useObsserver();
  return (
    <Link to={`/projects/${id}`} key={id}>
      <div
        className={`md:h-[400px] w-screen lg:h-[450px] min-h-7/10  lg:w-auto md:rounded-lg overflow-hidden relative rounded-lg border-b-1 border-stone-300 md:border-0 pt-10 md:pt-0 transform transition-all duration-800 ease-out
          ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-40"
          }`}
        ref={ref}
      >
        <div className="rounded-lg h-[200px] w-full md:h-full md:w-full overflow-hidden object-cover hover:bg-[rgba(0,0,0,0.1)]">
          <img
            src={img}
            className="h-full w-full overflow-hidden object-cover transition-transform duration-500 hover:scale-110 rounded-lg"
          />
        </div>
        <div className="md:absolute w-full h-full bottom-0 md:bg-gradient-to-t md:from-black md:to-[rgba(0,0,0,0.1)] text-sm pointer-events-none">
          <div className="md:absolute w-full h-1/2 max-w-xl md:pr-10 mx-auto bottom-0 p-5">
            <p className="my-5 md:border-b-1 md:text-white text-black pb-2">
              {desc}
            </p>
            <ProjectTags tags={tags} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectItemInSection;
