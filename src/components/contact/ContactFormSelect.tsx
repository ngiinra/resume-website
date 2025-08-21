export default function ContactFormSelect({
  label,
  setValues,
  name,
  value,
}: {
  label: string;
  setValues: Function;
  name: string;
  value: string;
}) {
  return (
    <div>
      <label className="w-full block mb-1 text-sm text-blue-800">{label}</label>
      <select
        className="text-sm px-3 py-2 outline-0 border-b-1 w-full border-stone-400"
        onChange={(e) => setValues(e)}
        name={name}
        value={value}
      >
        <option className="border-0 outline-0 rounded-xl" value="1">
          گزارش مشکل
        </option>
        <option className="border-0 outline-0" value="2">
          انتقاد و پیشنهاد
        </option>
        <option className="border-0 outline-0" value="3">
          همکاری
        </option>
      </select>
    </div>
  );
}
