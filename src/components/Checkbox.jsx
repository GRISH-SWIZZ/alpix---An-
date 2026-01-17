export default function Checkbox({ 
  id, 
  name,
  label, 
  checked, 
  onChange, 
  disabled = false 
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-5 h-5 rounded border-2 border-gray-300 text-sage bg-white cursor-pointer transition-colors hover:border-sage focus:ring-2 focus:ring-sage/20 accent-sage"
      />
      {label && (
        <label 
          htmlFor={id} 
          className="font-body text-sm text-gray-700 cursor-pointer hover:text-sage transition-colors"
        >
          {label}
        </label>
      )}
    </div>
  );
}
