function Input ({
    id,
    inputType,
    title,
    disabled,
    placeholder,
    value,
    setValue,
}) {

    return (
        <div className="w-full flex flex-col gap-2">
            <label
                htmlFor={id}
                className="text-black-200 block text-xs font-normal"
            >
                {title}
            </label>
            <input
                id={id}
                inputMode={inputType}
                disabled={disabled}
                placeholder={placeholder}
                value={value}
                onChange={setValue}
                className={`px-4 py-3 rounded-lg text-xs border border-black-50 placeholder:text-black-50 focus:outline-none focus:border-primary-shade02 ${
                    value ? "border-black-200 text-black-200" : ""
                } `}
            />
        </div>
    );
};

export default Input;
