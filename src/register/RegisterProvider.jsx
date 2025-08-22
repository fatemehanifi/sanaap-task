import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const initial = { isOtpVerified: false };

function reducer(state, action) {
    /**
     * take state and action and apply required changes to the context
     * @param {Object} state
     * @param {Object} action
     * @return {state} return an object which is the updated state of context
     */
    switch (action.type) {
        case "SET_PHONE": return { ...state, phone: action.phone, isOtpVerified: false };
        case "VERIFY_OTP": return { ...state, isOtpVerified: action.verified };
        case "SET_NAME": return { ...state, firstName: action.firstName, lastName: action.lastName };
        case "SET_DETAILS": return { ...state, details: { ...state.details, ...action.details } };
        case "RESET": return initial;
        default: return state;
    }
}

const Ctx = createContext(null);

export const RegisterProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, undefined, () => {
        // persist the data in session storage for refresh safety
        const raw = sessionStorage.getItem("register_state");
        return raw ? (JSON.parse(raw)) : initial;
    });

    useEffect(() => {
        sessionStorage.setItem("register_state", JSON.stringify(state));
    }, [state]);

    const value = useMemo(() => ({ state, dispatch }), [state]);
    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useRegister() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("useRegistration must be used within RegistrationProvider");
    return ctx;
};
