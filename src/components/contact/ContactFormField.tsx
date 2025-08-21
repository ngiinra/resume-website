function ContactFormField({
  label,
  type,
  setValues,
  name,
  value,
}: {
  label: string;
  type: string;
  setValues: Function;
  name: string;
  value: string;
}) {
  return (
    <div>
      <label className="w-full block mb-1 text-sm text-blue-800">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => setValues(e)}
        className="text-sm px-3 py-2 outline-0 border-b-1 w-full border-stone-400"
      />
    </div>
  );
}
export default ContactFormField;
