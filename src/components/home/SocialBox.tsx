import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { ColorKey } from "../../utility/colors";
import { colors } from "../../utility/colors";

export default function SocialBox({
  path,
  Icon,
  text,
  mainColor = "black",
}: {
  path: string;
  Icon: React.ComponentType<{ className?: string }>;
  text: string;
  mainColor: ColorKey;
}) {
  const linkRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      className={`rounded-lg ${colors[mainColor].textColor} py-2 px-3 flex items-center transition-all duration-300 justify-center gap-2 border-1 ${colors[mainColor].borderColor} my-1 hover:text-white hover:shadow-lg hover:scale-90 ${colors[mainColor].hoveredBgColor} ${colors[mainColor].hoveredShadow}`}
      to={path}
      ref={linkRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Icon className={`size-8`} />
      {hovered ? <p className="duration-300">{text}</p> : null}
    </Link>
  );
}
