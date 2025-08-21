import { NavLink } from "react-router-dom";

type HeaderItemProps = {
  path: string;
  children: React.ReactNode;
  handleMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};
export default function HeaderItem({
  path,
  children,
  handleMouseEnter,
}: HeaderItemProps) {
  return (
    <NavLink
      className={({ isActive }) =>
        isActive
          ? "w-full h-1/3 lg:h-auto px-2 py-3 relative lg:w-25 text-center text-black flex items-center justify-center font-bold lg:font-normal"
          : "w-full  h-1/3 lg:h-auto px-2 py-3 relative lg:w-25 text-center text-black  flex items-center justify-center font-bold lg:font-normal"
      }
      onMouseEnter={handleMouseEnter}
      to={path}
    >
      {children}
    </NavLink>
  );
}
