import { useEffect, useState } from "react";
import { useOverlay } from "../../context/OverlayContext";
import type { ProjectType } from "../projects/ProjectType";
import { useParams } from "react-router-dom";
import axios from "axios";

function useProjectPage() {
  const { showOverlay, handleNavigation } = useOverlay();
  const [project, setProject] = useState<ProjectType | null>(null);
  const { id } = useParams();
  const [err, setErr] = useState<string>("");

  useEffect(() => {
    const loadProject = async () => {
      try {
        const res = await axios.get<ProjectType[]>(
          `http://localhost:5000/projects?id=${id}`
        );
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        setProject(data);
      } catch (err: any) {
        setErr(err);
      }
    };
    handleNavigation(loadProject);
  }, [id]);

  return { showOverlay, project, err };
}

export default useProjectPage;
