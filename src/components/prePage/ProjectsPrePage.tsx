import Overlay from "../overlay";
import ProjectMenu from "../projects/ProjectMenu";
import ProjectsSection from "../projects/ProjectsSection";
import useProjectsPage from "../projects/useProjectsPage";

export default function ProjectsPrePage() {
  const { showOverlay, menuData, setMenuData, projects, err } =
    useProjectsPage();
  if (err)
    return (
      <div>
        در برقراری با سرور مشکلی پیش آمده است. از اتصال خود به اینترنت مطمئن
        شوید.
      </div>
    );
  return (
    <div className="min-h-screen p-5 lg:p-0">
      <Overlay showOverlay={showOverlay} />
      {!showOverlay && (
        <div>
          <ProjectMenu
            menuItems={menuData.menuItems}
            activeMenu={menuData.activeMenu}
            setActiveMenu={(am: string) =>
              setMenuData((pre) => ({ ...pre, activeMenu: am }))
            }
          />
          <ProjectsSection
            activeMenu={menuData.activeMenu}
            projects={projects}
          />
        </div>
      )}
    </div>
  );
}
