import { BsArrowUpSquare } from "react-icons/bs";

function ReturnTop() {
  return (
    <button
      className="group -top-5 absolute right-10 flex items-center gap-1 "
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <BsArrowUpSquare className="size-9 cursor-pointer rounded-md text-blue-800 transition-all duration-300 bg-[var(--bg-color)] group-hover:text-[var(--bg-color)] group-hover:bg-blue-800" />
      <p
        className={`shadow-sm text-sm font-bold opacity-0 group-hover:opacity-100 text-blue-800 transition-all duration-300`}
      >
        بازگشت به ابتدا
      </p>
    </button>
  );
}

export default ReturnTop;
