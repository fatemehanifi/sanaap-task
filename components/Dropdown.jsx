import { useEffect, useState, useRef } from "react";
import { ArrowDown2, SearchNormal1 } from "iconsax-react";

function Dropdown({
  searchFeature = false,
  title,
  disabled,
  placeholder,
  value,
  setValue,
  options = []
}) {
    const wrapperRef = useRef(null);

    const [showOptions, setShowOptions] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const handler = (event) => {
            /**
             * closing the options box when clicking outside of it
             * @param {Event} event
             * @return {void}
             */
            if (!wrapperRef.current?.contains(event.target)) {
                setShowOptions(false);
                setSearchTerm("");
            }
        };

        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const filteredOptions = options?.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative w-full flex flex-col gap-2" ref={wrapperRef}>
            <p className="text-black-200 block text-xs font-normal">{title}</p>

            <div className="relative">
                {searchFeature ? (
                    <input
                        type="text"
                        disabled={disabled}
                        placeholder={placeholder}
                        className={`w-full border rounded-lg py-3 px-4 text-xs focus:outline-none focus:border-primary-shade02
                                    disabled:bg-black-eb disabled:border-none disabled:cursor-not-allowed disabled:pointer-events-none 
                                    disabled:text-black-50 placeholder:text-black-50
                                    ${value ? "border-black-200 text-black-200" : "border-black-50"}
                            `}
                        value={searchTerm || value}
                        onFocus={() => setShowOptions(true)}
                        onChange={(e) => {
                            // update search term and also value of the input
                            setValue(e.target.value);
                            setSearchTerm(e.target.value);
                            setShowOptions(true);
                        }}
                    />
                ) : (
                    <div
                        className={`w-full border rounded-lg py-3 px-4 text-xs flex justify-between items-center
                              ${value ? "border-black-200 text-black-200" : "border-black-50 text-black-50"}
                              ${disabled ? "bg-black-eb border-none cursor-not-allowed pointer-events-none text-black-50" : "cursor-pointer"}
                            `}
                        onClick={() => setShowOptions(!showOptions)}
                    >
                        <p>{value || placeholder}</p>
                        <ArrowDown2 size={16} color="#909090" />
                    </div>
                )}

                {searchFeature ? (
                    <SearchNormal1
                        size={16}
                        color="#909090"
                        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                ) : null}
            </div>

            {showOptions && (
                <div
                    className="absolute z-10 w-full max-h-[200px] min-h-[50px] overflow-y-auto top-18 bg-white border border-black-50 rounded-lg scrollbar-hide"
                    style={{ boxShadow: "0px 3px 6px 0px rgba(28, 72, 112, 0.16)" }}
                >
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((option, i) => (
                            <p
                                key={option.value ?? i}
                                className="text-black-200 cursor-pointer hover:bg-black-eb p-4 rounded-lg text-xs"
                                onClick={() => {
                                    // update value state and clear the search state
                                    setValue(option);
                                    setSearchTerm("");
                                    setShowOptions(false);
                                }}
                            >
                                {option.label}
                            </p>
                        ))
                    ) : (
                        <p className="text-black-200 text-xs p-4">نتیجه‌ای یافت نشد</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Dropdown;
