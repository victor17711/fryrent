import DatePicker from "react-datepicker";
import { Calendar as CalIcon, Clock } from "lucide-react";
import { forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput({ value, onClick, placeholder, testid }, ref) {
  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-[10px] border border-zinc-200 bg-white px-3 py-2.5 text-sm text-left transition hover:border-lime-400 focus-visible:border-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-200"
      data-testid={testid}
    >
      <CalIcon className="h-4 w-4 text-lime-500 flex-shrink-0" />
      <span className={value ? "text-zinc-900 font-medium" : "text-zinc-400"}>{value || placeholder}</span>
    </button>
  );
});

export default function DateTimePicker({ value, onChange, minDate, placeholder = "Selectează dată", testid, label }) {
  return (
    <div>
      {label && <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-zinc-700">{label}</label>}
      <DatePicker
        selected={value}
        onChange={onChange}
        showTimeSelect
        timeFormat="HH:mm"
        timeIntervals={30}
        timeCaption={<span className="flex items-center gap-1 text-xs"><Clock className="h-3 w-3" /> Ora</span>}
        dateFormat="dd MMM yyyy · HH:mm"
        minDate={minDate}
        customInput={<CustomInput placeholder={placeholder} testid={testid} />}
        popperClassName="fryrent-datepicker-popper"
        calendarClassName="fryrent-datepicker"
      />
    </div>
  );
}
