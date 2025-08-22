function RadioButton({ label, name, checked, onChange }) {
    return (
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                type="radio"
                name={name}
                checked={checked}
                onChange={onChange}
                className="w-4 h-4 text-pink-600 border-gray-300 focus:ring-pink-500 cursor-pointer"
            />
            <span className="text-black-200 text-xs">{label}</span>
        </label>
    )
}

export default RadioButton