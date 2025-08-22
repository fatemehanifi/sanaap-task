import { useState } from "react";
import { useNavigate } from "react-router-dom";


import useFetch from "../../hooks/useFetch.js";
import useToast from "../../hooks/useToast.jsx";
import { postRequest } from "../../lib/httpService.js";
import { useRegister } from "./RegisterProvider.jsx";

import PhoneNumber from "../../components/PhoneNumber.jsx";
import Button from "../../components/Button.jsx";

function PhoneNumberStep() {
    const phoneRegex = /^(09\d{9}|9\d{9})$/;

    const { state, dispatch } = useRegister()
    const { showToast, ToastElement } = useToast();
    const navigate = useNavigate();

    const [phoneNumber, setPhoneNumber] = useState(state.phone);

    const { loading, fetchData } = useFetch((phoneNumber) =>
        postRequest("/create_otp/", { phone_number: phoneNumber })
    )

    async function submitPhoneNumber() {
        /**
         * post phone number to get otp code and store the phone number in context
         * It does not take any params
         * @return {void}
         */
        if (phoneRegex.test(phoneNumber)) {
            try {
                await fetchData(phoneNumber);

                dispatch({ type: "SET_PHONE", phone: phoneNumber });
                navigate("/register/otp")

            } catch (error) {
                showToast("error", error.response?.data.error_details.fa_details);
            }
        } else {
            showToast("error", "لطفا یک شماره موبایل معتبر وارد کنید.")
        }
    }

    return (
        <div
            className="w-full min-h-[280px] bg-white flex flex-col gap-6 px-4 py-6 rounded-10"
            style={{ boxShadow: "0px 3px 6px 0px rgba(28, 72, 112, 0.16)" }}
        >
            <div className="flex flex-col gap-2 items-center">
                <p className="text-black-200 font-bold text-lg">شماره موبایل خود را وارد نمایید.</p>
                <p className="text-black-200 font-normal text-xs">کد تایید برای شما ارسال خواهد شد.</p>
            </div>

            <PhoneNumber
                id="phoneNumber"
                placeholder="تلفن همراه"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
            />

            <div className="w-full mt-auto">
                <Button
                    text="ادامه"
                    disabled={false}
                    loading={loading}
                    onClick={submitPhoneNumber}
                />
            </div>

            {ToastElement}
        </div>
    )
}

export default PhoneNumberStep;