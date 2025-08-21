import HeaderItem from "./HeaderItem";
import HeaderLogo from "./HeaderLogo";
import { FaBars } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";
import useHeader from "./useHeader";

function Header() {
  const {
    handleMouseEnter,
    handleMouseLeave,
    handleMobileView,
    isHeaderOpenInMobile,
    setIsHeaderOpenInMobile,
    isMobileSize,
    hoverBoxRef,
  } = useHeader();
  return (
    <div className="flex items-center justify-between py-5 px-10 border-b-1 border-stone-300 mx-5 lg:mx-10 relative">
      <div className="block lg:hidden">
        <button onClick={handleMobileView}>
          <FaBars className="size-9 md:size-12 text-blue-900" />
        </button>
      </div>
      <div
        className={`${
          isHeaderOpenInMobile && isMobileSize
            ? "z-3 flex flex-col fixed top-0 right-0 min-w-60 max-w-100 h-screen shadow-xl shadow-blue-900 pt-10 divide-y divide-gray-300 bg-gradient-to-br from-blue-200 to-blue-900 opacity-100 transition-all duration-400"
            : !isHeaderOpenInMobile && isMobileSize
            ? "w-0 opacity-0 relative h-0 transition-all duration-400"
            : !isMobileSize &&
              "z-3 flex flex-row items-center bg-white opacity-100 relative"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={hoverBoxRef}
          className="absolute opacity-0 pointer-events-none z-0 top-0 left-0"
        ></div>
        <HeaderItem path="/" handleMouseEnter={(e) => handleMouseEnter(e)}>
          معرفی
        </HeaderItem>
        <HeaderItem
          path="/projects"
          handleMouseEnter={(e) => handleMouseEnter(e)}
        >
          پروژه ها
        </HeaderItem>
        <HeaderItem
          path="/contact"
          handleMouseEnter={(e) => handleMouseEnter(e)}
        >
          راه ارتباطی
        </HeaderItem>
        <IoIosCloseCircle
          className="lg:hidden block absolute left-0 top-0 size-8 border-0 hover:text-red-600 cursor-pointer"
          onClick={() => setIsHeaderOpenInMobile(false)}
        />
      </div>
      <HeaderLogo text="نگین رحیمی نژاد" />
    </div>
  );
}

export default Header;
