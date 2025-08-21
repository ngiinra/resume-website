import { useEffect, useState } from "react";
import { useOverlay } from "../../context/OverlayContext";
import type { ProjectType } from "./ProjectType";
import axios from "axios";

export default function () {
  const { showOverlay, handleNavigation } = useOverlay();
  const [menuData, setMenuData] = useState<{
    activeMenu: string;
    menuItems: string[];
  }>({ activeMenu: "", menuItems: [] });
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [err, setErr] = useState<string>("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setErr("");
        const { data } = await axios.get<ProjectType[]>(
          "http://localhost:5000/projects"
        );
        const menuItemsArr = [...new Set(data.map((p: ProjectType) => p.cat))];
        menuItemsArr.push("همه");
        setMenuData({
          activeMenu: menuItemsArr[menuItemsArr.length - 1],
          menuItems: menuItemsArr,
        });
        setProjects(data);
      } catch (e: any) {
        setErr(e.message);
      }
    };
    handleNavigation(loadData);
  }, []);

  return { showOverlay, menuData, setMenuData, projects, err };
}
