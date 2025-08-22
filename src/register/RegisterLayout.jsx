import { Outlet, useLocation, Navigate, useNavigate } from "react-router-dom";
import { useRegister } from "./RegisterProvider.jsx";
import { ArrowRight2 } from "iconsax-react";
import Cookies from "js-cookie";

export const RegisterLayout = () => {
    const { state } = useRegister();
    const { pathname } = useLocation();
    const navigate = useNavigate();

    // basic route protection
    // navigate user to /register/phone route if no token and not in register status route
    if (!Cookies.get("access") && pathname.endsWith("register")) return <Navigate to="/register/phone" replace />

    // navigate user to /register route if there is token and not in register status route
    if (Cookies.get("access") && !pathname.endsWith("register")) return <Navigate to="/register" replace />

    // protect otp route if there is no valid phone number
    if (pathname.endsWith("/otp") && !state.phone) return <Navigate to="/register/phone" replace />;

    // protect agent forms routes if the otp is not verified
    if ((pathname.endsWith("/name") || pathname.endsWith("/agent-details")) && !state.isOtpVerified)
        return <Navigate to="/register/phone" replace />;

    return (
        <div className="relative w-full h-svh grid grid-rows-3">
            <div className="row-span-1 bg-primary rounded-bl-15 rounded-br-15 p-4">
                <div className="grid grid-cols-3">
                    <div className="w-full col-span-1 flex justify-start items-center">
                        <ArrowRight2 size={24} color="#fff" className="cursor-pointer" onClick={() => navigate(-1)} />
                    </div>
                    <div className="w-full col-span-1 flex justify-center items-center">
                        <img src="/assets/logo-type.svg" alt="logo" width={47} height={62} />
                    </div>
                </div>
            </div>
            <div className="w-full absolute left-1/2 top-28 -translate-x-1/2 transform px-6">
                <Outlet />
            </div>
        </div>
    );
};
