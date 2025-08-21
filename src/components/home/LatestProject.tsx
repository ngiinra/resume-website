import { Link } from "react-router-dom";

export default function LatestProjectCard({
  width,
  img,
  title,
  desc,
  page,
}: {
  width: string;
  img: string;
  title: string;
  desc: string;
  page: string;
}) {
  return (
    <div
      className={`relative ${width} h-[500px] rounded-2xl shadow-2xl overflow-hidden border-3 border-white hover:shadow-black transition-all duration-300`}
    >
      <img src={img} className="w-full h-full object-cover rounded-2xl" />
      {!!title && !!desc && !!page && (
        <div className="absolute bottom-0 left-0 w-full h-30 backdrop-blur-md rounded-2xl">
          <div className="w-full h-full text-center bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white p-3">
            <h3 className="w-full mb-2 font-bold">{title}</h3>
            <div className="flex items-center justify-between">
              <p className=" text-sm">{desc}</p>
              <Link
                to={page}
                className="rounded-full text-sm bg-blue-800 text-white shadom-md text-center px-3 py-2 hover:bg-blue-600 transition-all duration-300"
              >
                جزئیات
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
