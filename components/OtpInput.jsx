import { useRef, useEffect } from "react";
import { ArrowRotateRight } from "iconsax-react";

import Countdown from "./Countdown.jsx";

const ChunkedOtpInput = ({
    otp,
    setOtp,
    otpError,
    countdown,
    setCountdown,
    resendOtp,
}) => {
    const otpInputRefs = Array.from({ length: 5 }, () =>
        useRef(),
    );


    useEffect(() => {
        // Focus on the first input when the component mounts
        if (otpInputRefs[0].current) {
            otpInputRefs[0].current.focus();
        }

        // check if the browser supports web otp api and fetch an otp via sms.
        // use AbortController to manage the otp request lifecycle.
        // if an otp is received, process it by extracting the code and converting it for further use.
        if ("OTPCredential" in window) {
            const ac = new AbortController();
            navigator.credentials
                .get({
                    otp: { transport: ["sms"] },
                    signal: ac.signal,
                })
                .then((otp) => {
                    handleMapOtpStringToArray(otp.code);
                });
        }
    }, []);

    const handleMapOtpStringToArray = (stringOtp) => {
        /**
         * gets a string that contains otp code and map it to otp array
         * @param  {String} stringOtp
         * @return {void}
         */
        const digits = stringOtp.match(/\d/g);
        if (digits) {
            const newOtp = [...otp];
            digits.slice(0, 5).forEach((digit, index) => {
                newOtp[index] = digit;
            });
            setOtp(newOtp);

            // find the next index of otp to get focused
            const nextIndex =
                digits.length < 5
                    ? digits.length
                    : 4;
            otpInputRefs[nextIndex].current.focus();
        }
    };

    const handleOnInputChange = (index, e) => {
        /**
         * detect if user is pressing backspace key or entering value
         * so that clear the otp digits or set them to otp array
         * @param  {Number} index
         * @param  {Event} e
         * @return {void}
         */
        // if user is pressing backspace key
        if (e.key === "Backspace") {
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);
            if (index > 0) {
                otpInputRefs[index - 1].current.focus();
            }
        }
        // if user is pressing any key other than backspace
        else {
            const value = e.target.value;

            if (index === 0 && value.length > 1) {
                // Autofill or paste occurs
                handleMapOtpStringToArray(value);
            } else if (!isNaN(value) && value !== "") {
                const newOtp = [...otp];
                newOtp[index] = value;
                setOtp(newOtp);
                if (index < 4) {
                    otpInputRefs[index + 1].current.focus();
                }
            }
        }
    };

    const handleOnPaste = (e) => {
        /**
         * get value from clipboard and set it to otp
         * @param  {Event} e
         * @return {void}
         */
        const pastedData = e.clipboardData.getData("text");
        handleMapOtpStringToArray(pastedData);
    };

    const handleOnResend = () => {
        /**
         * reset the countdown and otp and execute the resendOtp function
         * @param  {Event} e
         * @return {void}
         */
        setCountdown(120);
        resendOtp();
        setOtp(Array(5).fill(""));
        if (otpInputRefs[0].current) {
            otpInputRefs[0].current.focus();
        }
    };

    return (
        <div className="flex w-full flex-col gap-4">
            <div
                className="flex items-center justify-center gap-1"
                style={{ direction: "ltr" }}
            >
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        type="tel"
                        value={digit}
                        onChange={(e) => handleOnInputChange(index, e)}
                        onKeyDown={(e) => handleOnInputChange(index, e)}
                        onPaste={handleOnPaste}
                        ref={otpInputRefs[index]}
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={index === 0 ? 5 : 1}
                        className={`w-12 h-12 border-[1.5px] border-black-50 text-black-200 text-2xl font-normal text-2xl 
                            focus:border-primary-shade02 rounded-5 text-center focus:outline-none
                            ${otpError
                                ? "border-error"
                                : digit ? "border-black-200"
                                : ""
                            }`
                        }
                    />
                ))}
            </div>
            <div className="flex w-full items-center justify-center">
                <div className="flex items-center justify-center gap-2">
                    <p className="text-black-100 text-xs">ارسال مجدد کد</p>
                    {countdown === 0 ? (
                        <ArrowRotateRight
                            size={16}
                            color="#505050"
                            className="cursor-pointer"
                            onClick={handleOnResend}
                        />
                    ) : (
                        <>
                            <div className="text-xs font-normal text-black-100">
                                <Countdown
                                    value={countdown}
                                    setValue={setCountdown}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChunkedOtpInput;
