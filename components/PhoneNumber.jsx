function PhoneNumber({ id, placeholder, value, onChange }) {

    return (
        <input
            id={id}
            inputMode="tel"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            maxLength={11}
            className={`p-4 text-xs border border-black-50 rounded-lg focus:border-primary-shade02 focus:outline-none
                        ${value ? "border-black-200 text-black-200" : ""}
            `}
        />
    )
}


export default PhoneNumber;