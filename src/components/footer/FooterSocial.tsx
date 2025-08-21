import { Link } from "react-router-dom";
import type { ColorKey } from "../../utility/colors";
import { colors } from "../../utility/colors";

export default function FooterSocial({
  path,
  Icon,
  mainColor = "black",
}: {
  path: string;
  Icon: React.ComponentType<{ className?: string }>;
  mainColor: ColorKey;
}) {
  return (
    <Link
      className={`rounded-md ${colors[mainColor].textColor} transition-all duration-300 justify-center gap-2  my-1 hover:text-white hover:scale-90 ${colors[mainColor].hoveredBgColor} ${colors[mainColor].hoveredShadow}`}
      to={path}
    >
      <Icon className={`size-6`} />
    </Link>
  );
}
