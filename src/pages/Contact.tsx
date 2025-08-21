import { OverlayProvider } from "../context/OverlayContext";
import ContactPrePage from "../components/prePage/ContactPrePage";

function Contact() {
  return (
    <OverlayProvider>
      <ContactPrePage />
    </OverlayProvider>
  );
}
export default Contact;
