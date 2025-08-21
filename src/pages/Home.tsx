import HomePrePage from "../components/prePage/HomePrePage";
import { OverlayProvider } from "../context/OverlayContext";

export default function Home() {
  return (
    <OverlayProvider>
      <HomePrePage />
    </OverlayProvider>
  );
}
