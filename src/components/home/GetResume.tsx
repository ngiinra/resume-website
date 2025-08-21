import { FaCircleLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";

function GetResume() {
  return (
    <div className="border-t-1 border-stone-200 p-1 mx-auto">
      <Link
        to="/resume.txt"
        className="text-xl text-blue-800 p-3 flex gap-3 items-center duration-400"
        download={true}
      >
        <div className="">مشاهده رزومه</div>
        <FaCircleLeft className="size-5" />
      </Link>
    </div>
  );
}

export default GetResume;
