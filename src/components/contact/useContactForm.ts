import { useState } from "react";
import useObsserver from "../../hooks/useObserver";
import axios from "axios";
import toast from "react-hot-toast";

export default function useContactForm() {
  type ValuesType = {
    name: string;
    type: string;
    email: string;
    phone: string;
    msg: string;
  };

  const [values, setValues] = useState<ValuesType>({
    name: "",
    type: "",
    email: "",
    phone: "",
    msg: "",
  });

  const { ref, isVisible } = useObsserver();

  function onChangeValues(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function onSave() {
    if (!!values.name && !!values.msg && !!values.email && !!values.phone) {
      const res = await axios.post("http://localhost:5000/contact", values);
      if (res.status >= 200 && res.status < 300) toast.success("ارسال شد");
      else toast.error("مشکلی پیش آمده است مجدد تلاش کنید.");
    }
  }

  return { values, ref, isVisible, onChangeValues, onSave };
}
