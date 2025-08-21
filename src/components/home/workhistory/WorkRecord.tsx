import { FaAngleDown } from "react-icons/fa6";
import { useWorkRecordContext } from "../../../context/ActiveWorkRecord";
import useObsserver from "../../../hooks/useObserver";

export default function WorkRecord({
  title,
  companyIcon = "/pics/new-projects-bg.svg",
  companyName,
  children,
  id,
}: {
  title: string;
  companyIcon: string;
  companyName: string;
  children: React.ReactNode;
  id: number;
}) {
  const { activeCont, setActiveCont } = useWorkRecordContext();
  const { isVisible, ref } = useObsserver();
  return (
    <div
      className={`rounded-xl shadow-sm cursor-pointer border-1 border-stone-300 ${
        isVisible ? "translate-0 opacity-100" : "translate-y-40 opacity-0"
      } duration-700 transition-all`}
      onClick={() => setActiveCont(id)}
      ref={ref}
    >
      <div className="bg-blue-800 text-white px-7 py-4 rounded-t-md flex justify-between items-center">
        <p>{title}</p>
        <div className="flex items-center gap-2">
          <img src={companyIcon} className="size-7" />
          <p>{companyName}</p>
        </div>
        <FaAngleDown className="size-5" />
      </div>
      <div
        className={`
          ${
            activeCont === id
              ? "visible max-h-1000 opacity-100"
              : "invisible max-h-0 opacity-0"
          } duration-400 transition-all`}
      >
        {children}
      </div>
    </div>
  );
}

function Desc({ children }: { children: React.ReactNode }) {
  return <div className="p-5 text-sm">{children}</div>;
}

function Point({ children }: { children: React.ReactNode }) {
  return <li className="list-disc">{children}</li>;
}

function PointList({ children }: { children: React.ReactNode }) {
  return <ul className="px-4 pt-4">{children}</ul>;
}

WorkRecord.Desc = Desc;
WorkRecord.Point = Point;
WorkRecord.PointList = PointList;
