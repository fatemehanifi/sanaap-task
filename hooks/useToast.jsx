import { useState } from "react";

import Toast from "../components/Toast.jsx";

function useToast() {
    const [toast, setToast] = useState(null);

    function showToast(type, message = "error") {
        setToast({ type, message });
        setTimeout(() => setToast(null), 5000); // hide after 5s
    }

    return {
        showToast,
        ToastElement: toast ? (
            <Toast type={toast.type} message={toast.message} />
        ) : null,
    };
}

export default useToast;
