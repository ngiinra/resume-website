import useObsserver from "../../hooks/useObserver";

function Skill({
  title,
  percentage = "10%",
}: {
  title: string;
  percentage: string;
}) {
  const { ref, isVisible } = useObsserver();
  return (
    <div className="m-3 md:w-1/3 w-full" ref={ref}>
      <div className="flex items-center justify-between text-sm m-1">
        <p className="font-light">{percentage}</p>
        <p className="">{title}</p>
      </div>
      <div className="relative bg-stone-400 w-full h-2 rounded-full">
        <div
          style={{ width: isVisible ? percentage : "0%" }}
          className={`absolute left-0 h-full bg-blue-800 rounded-full transition-all duration-700 ease-out`}
        ></div>
      </div>
    </div>
  );
}

export default Skill;
