import ReturnTop from "../../uiFuncs/ReturnTop";
import FooterSocial from "./FooterSocial";
import {
  TbBrandInstagram,
  TbBrandLinkedin,
  TbBrandStackoverflow,
  TbDownload,
} from "react-icons/tb";

function Footer() {
  return (
    <div className="relative w-full md:h-10 min-h-15 border-t-1 border-stone-300 mt-5 p-3 text-center flex flex-col md:flex-row gap-5 items-center justify-center">
      <ReturnTop />
      <p className="font-khodkar text-3xl"> نگین رحیمی نژاد</p>
      <div className="flex gap-1 items-center justify-center">
        <FooterSocial
          path="instagram.com"
          Icon={TbBrandInstagram}
          mainColor="pink"
        />
        <FooterSocial
          path="linkedin.com"
          Icon={TbBrandLinkedin}
          mainColor="blue"
        />
        <FooterSocial
          path="stackoverflow.com"
          Icon={TbBrandStackoverflow}
          mainColor="orange"
        />
        <FooterSocial
          path="stackoverflow.com"
          Icon={TbDownload}
          mainColor="black"
        />
      </div>
    </div>
  );
}

export default Footer;
