import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Edit2 } from "iconsax-react";

import useToast from "../../hooks/useToast.jsx";
import useFetch from "../../hooks/useFetch.js";
import { useRegister } from "./RegisterProvider.jsx";
import { postRequest } from "../../lib/httpService.js";

import OtpInput from "../../components/OtpInput.jsx";
import Button from "../../components/Button.jsx";

function OtpStep() {
    const navigate = useNavigate();
    const { state, dispatch } = useRegister()
    const { showToast, ToastElement } = useToast()

    const [otp, setOtp] = useState(Array(5).fill(""));
    const [countdown, setCountdown] = useState(120);

    const { loading, error, fetchData } = useFetch((otp) =>
        postRequest("/validate_otp/", { code: otp, phone_number: state.phone })
    );

    async function submitOtp() {
        /**
         * post otp code to check if it is valid
         * It does not take any params
         * @return {void}
         */
        if (otp.join("").length === 5) {
            try {
                await fetchData(otp.join(""))

                dispatch({ type: "VERIFY_OTP", verified: true })
                navigate("/register/name")

            } catch (error) {
                showToast("error", error.response?.data.error_details.fa_details);
            }
        } else {
            showToast("error", "کد وارد شده صحیح نمی باشد.")
        }
    }

    return (
        <div
            className="w-full min-h-[280px] bg-white flex flex-col gap-6 px-4 py-6 rounded-10"
            style={{boxShadow: "0px 3px 6px 0px rgba(28, 72, 112, 0.16)"}}
        >
            <div className="flex flex-col gap-2 items-center">
                <p className="text-black-200 font-bold text-lg">کد تایید را وارد نمایید.</p>
                <div className="flex gap-2 justify-center items-center">
                    <div className="w-5 h-5 flex justify-center items-center bg-primary rounded-full">
                        <Edit2
                            size={10}
                            color="#fff"
                            className="w-4 h-4 bg-primary rounded-full cursor-pointer"
                            onClick={() => navigate("/register/phone")}
                        />
                    </div>
                    <p className="text-sm text-black-100">{state.phone}</p>
                </div>
            </div>
            <OtpInput
                otp={otp}
                setOtp={setOtp}
                otpError={error}
                countdown={countdown}
                setCountdown={setCountdown}
                resendOtp={() => {}}
            />

            <div className="w-full mt-auto">
                <Button
                    text="ادامه"
                    disabled={otp.join("").length === 0}
                    loading={loading}
                    onClick={submitOtp}
                />
            </div>

            {ToastElement}
        </div>
    )
}

export default OtpStep;