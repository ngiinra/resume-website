import useObsserver from "../../hooks/useObserver";
import GetResume from "./GetResume";
import SocialBox from "./SocialBox";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaStackOverflow,
} from "react-icons/fa";

export default function Intro() {
  const { ref, isVisible } = useObsserver();
  return (
    <div
      className={`max-w-6xl transition-all duration-700 ease-out mx-auto min-h-[80vh] flex flex-col gap-y-1 items-center justify-center text-[var(--text-color)] bg-[url('pics/bg1.svg')] bg-no-repeat ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-40"
      }`}
      ref={ref}
    >
      <h1 className="text-4xl text-blue-800 mb-2 pb-2 text-right w-full">
        نگین رحیمی نژاد
      </h1>
      <h2 className="text-3xl text-blue-900 text-right pb-2 mb-2 w-full">
        کارشناس تست نرم افزار، برنامه نویس React
      </h2>
      <div
        className={`flex flex-col md:flex-row gap-x-8 gap-y-2 max-w-6xl p-2 `}
      >
        <div className="md:flex-3/4">
          <p className=" text-justify pb-2">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
            و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای
            زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و
            متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان
            رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد
            کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه
            راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
            حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود
            طراحی اساسا مورد استفاده قرار گیرد.
          </p>
          <GetResume />
        </div>
        <div className="md:flex-1/4 flex justify-center items-center gap-1 flex-col">
          <SocialBox
            path="https://stackoverflow.com"
            text="Stack overflow"
            Icon={FaStackOverflow}
            mainColor="orange"
          />
          <SocialBox
            path="https://github.com/ngiinra"
            text="Github"
            Icon={FaGithub}
            mainColor="black"
          />
          <SocialBox
            path="https://linkedin.com/ngiinra"
            text="LinkedIn"
            Icon={FaLinkedin}
            mainColor="blue"
          />
          <SocialBox
            path="https://instagram.com"
            text="Instagram"
            Icon={FaInstagram}
            mainColor="pink"
          />
          <SocialBox
            path="https://pinterest.com"
            text="Pinterest"
            Icon={FaPinterest}
            mainColor="red"
          />
        </div>
      </div>
    </div>
  );
}
