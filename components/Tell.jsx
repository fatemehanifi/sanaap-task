function Tell({ id, title, disabled, phonePlaceholder, prefixPlaceholder, value, setValue }) {

    const baseInputClass = `px-4 py-3 rounded-lg text-xs text-left border border-black-50 
        placeholder:text-black-50 focus:outline-none focus:border-primary-shade02`;

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="text-black-200 block text-xs font-normal">{title}</label>
            <div className="grid grid-cols-6 gap-2" style={{ direction: "ltr" }}>
                <input
                    inputMode="tel"
                    disabled={disabled}
                    placeholder={prefixPlaceholder}
                    maxLength={3}
                    value={value.prefix}
                    onChange={(e) => setValue({...value, prefix: e.target.value})}
                    className={`col-span-2 ${baseInputClass} ${
                        value.prefix ? "border-black-200 text-black-200" : ""
                    }`}
                />
                <input
                    inputMode="tel"
                    disabled={disabled}
                    placeholder={phonePlaceholder}
                    maxLength={8}
                    value={value.phone}
                    onChange={(e) => setValue({...value, phone: e.target.value})}
                    className={`col-span-4 ${baseInputClass} ${
                        value.phone ? "border-black-200 text-black-200" : ""
                    }`}
                />
            </div>
        </div>
    )
}

export default Tell;