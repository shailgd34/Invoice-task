function InputField({ label, name, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>

      <input
        type="number"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        min="0"
        step="any"
        placeholder="0"
        className="w-full rounded-lg border border-gray-300 px-3 py-3 focus:border-primary focus:outline-none"
      />
    </div>
  );
}

export default InputField;
