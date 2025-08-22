import { useEffect } from "react";
import Cookies from "js-cookie";

import { useNavigate } from "react-router-dom";
import { getRequest } from "../../lib/httpService.js";

import Button from "../../components/Button.jsx";
import BottomSheet from "../../components/BottomSheet.jsx";
import useFetch from "../../hooks/useFetch.js";
import Loading from "../../components/Loading.jsx";
import Toast from "../../components/Toast.jsx";

function RegistrationStatus() {
    const navigate = useNavigate();

    const { data, loading, error, fetchData } = useFetch(() => getRequest("https://stage.api.sanaap.co/api/v2/app/DEY/agent/app_user_status/"))

    useEffect(() => {
        fetchData()
    }, []);

    async function logout() {
        /**
         * Clear state from session storage and remove access token for new login
         * It does not take any params
         * @return {void}
         */
        sessionStorage.removeItem("register_state");
        await Cookies.remove("access");
        navigate("/register/phone")
    }

    return (
        <>
            {!error && data?.response.registration_status === "waiting_for_confirmation" && (
                <BottomSheet isOpen={true}>
                    <div className="flex flex-col gap-4 text-black-200 text-xs">
                        <p>نماینده محترم</p>
                        <p>درخواست ثبت نام شما در حال بررسی است، در صورت تایید اطلاعات، اپلیکیشن مورد نظر فعال خواهد شد.</p>
                        <Button
                            text="ورود با حساب کاربری دیگر"
                            disabled={false}
                            loading={false}
                            onClick={logout}
                        />
                    </div>
                </BottomSheet>
            )}
            {loading && (<Loading />)}
            {error && <Toast type="error" message={error.response?.data?.error_details?.fa_details} />}
        </>
    )
}

export default RegistrationStatus;