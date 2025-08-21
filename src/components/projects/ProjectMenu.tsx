function ProjectMenu({
  menuItems,
  activeMenu,
  setActiveMenu,
}: {
  menuItems: Array<string>;
  activeMenu: string;
  setActiveMenu: Function;
}) {
  return (
    <div className="flex gap-3 m-10 font-sm md:font-medium justify-end-safe">
      {menuItems.map((menuItem: string) => (
        <ProjectMenuItem
          key={menuItem}
          text={menuItem}
          active={menuItem === activeMenu}
          setActiveMenu={setActiveMenu}
        />
      ))}
    </div>
  );
}

export default ProjectMenu;

function ProjectMenuItem({
  text,
  active,
  setActiveMenu,
}: {
  text: string;
  active: boolean;
  setActiveMenu: Function;
}) {
  return (
    <button
      className={`py-2 px-3 rounded-lg ${active ? "bg-blue-400" : ""}`}
      onClick={() => setActiveMenu(text)}
    >
      {text}
    </button>
  );
}
