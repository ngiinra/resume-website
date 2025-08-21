import { useEffect } from "react";
import { useOverlay } from "../../context/OverlayContext";
import Overlay from "../overlay";
import ContactHeader from "../contact/ContactHeader";
import ContactForm from "../contact/ContactForm";

export default function ContactPrePage() {
  const { showOverlay, handleNavigation } = useOverlay();
  useEffect(() => {
    const loadData = async () => await new Promise((r) => setTimeout(r, 50));
    handleNavigation(loadData);
  }, []);
  return (
    <div className="md:bg-[url('/pics/cont.svg')] bg-cover bg-no-repeat min-h-screen">
      <Overlay showOverlay={showOverlay} />
      {!showOverlay && (
        <div className="flex flex-col lg:flex-row gap-5 items-center mb-15 md:mb-5 justify-center mt-10 mx-2">
          <ContactHeader />
          <ContactForm />
        </div>
      )}
    </div>
  );
}
