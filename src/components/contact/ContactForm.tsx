import ContactFormField from "./ContactFormField";
import ContactFormSelect from "./ContactFormSelect";
import useContactForm from "./useContactForm";

function ContactForm() {
  const { values, ref, isVisible, onChangeValues, onSave } = useContactForm();
  return (
    <div
      className={`max-w-xl space-y-5 mx-3 w-full rounded-lg shadow-lg p-10 bg-[rgba(255,255,255,0.85)] transition-all duration-700 ${
        isVisible ? "translate-0 opacity-100" : "translate-y-40 opacity-0"
      }`}
      ref={ref}
    >
      <ContactFormField
        label="نام و نام خانوادگی"
        type="text"
        setValues={onChangeValues}
        name="name"
        value={values.name}
      />
      <ContactFormSelect
        label="موضوع پیام"
        setValues={onChangeValues}
        value={values.type}
        name="type"
      />
      <ContactFormField
        label="ایمیل"
        type="email"
        setValues={onChangeValues}
        value={values.email}
        name="email"
      />
      <ContactFormField
        value={values.phone}
        name="phone"
        label="شماره تماس"
        type="number"
        setValues={onChangeValues}
      />
      <div className="w-full">
        <label className="block text-sm mb-1 text-blue-800">پیام</label>
        <textarea
          onChange={(e) => onChangeValues(e)}
          value={values.msg}
          className="text-sm border-b-1 border-stone-400 w-full min-h-20 outline-0 px-3 py-2"
          name="msg"
        ></textarea>
      </div>
      <input
        className="text-center w-full bg-blue-800 rounded-lg py-2 shadow-sm hover:shadow-lg text-white disabled:opacity-50"
        value="ارسال"
        type="submit"
        onClick={onSave}
        disabled={
          !(
            !!values.name.trim() &&
            !!values.msg.trim() &&
            !!values.email.trim() &&
            !!values.phone.trim()
          )
        }
      />
    </div>
  );
}

export default ContactForm;
