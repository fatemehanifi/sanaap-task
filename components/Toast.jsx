import { Danger } from "iconsax-react";

function Toast({ type, message }) {
    return (
        <div
            className="fixed left-1/2 -top-24 z-10 w-full max-w-2xl -translate-x-1/2 px-4 pointer-events-none"
        >
            <div
                className={`flex transform items-center justify-start border-2 p-4 rounded-10 ${
                    type === "error"
                        ? "border-error bg-error-light"
                        : type === "warning"
                            ? "border-warning-500 bg-warning-50"
                            : ""
                }`}
            >
                <div className="flex items-center justify-between gap-2">
                    <div className={`w-7 h-7 rounded-lg flex justify-center items-center ${
                            type === "error" ? "bg-error" : "bg-warning-500"
                            }
                        `}
                    >
                        <Danger size={16} color="#fff" />
                    </div>
                    <p className="text-xs text-black-200 font-medium">{message}</p>
                </div>
            </div>
        </div>
    )
}

export default Toast