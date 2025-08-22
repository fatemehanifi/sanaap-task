import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useRegister } from "./RegisterProvider.jsx";

import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";

function NameStep() {
    const navigate = useNavigate();
    const { state, dispatch } = useRegister()

    const [firstName, setFirstName] = useState(state.firstName || "");
    const [lastName, setLastName] = useState(state.lastName || "");

    function submitName() {
        dispatch({ type: "SET_NAME", firstName, lastName });
        navigate("/register/agent-details")
    }

    return (
        <div
            className="w-full min-h-[280px] bg-white flex flex-col gap-6 px-4 py-6 rounded-10"
            style={{ boxShadow: "0px 3px 6px 0px rgba(28, 72, 112, 0.16)" }}
        >
            <Input
                id="firstName"
                inputType="text"
                title="نام"
                disabled={false}
                placeholder="نام را وارد کنید"
                value={firstName}
                setValue={(e) => setFirstName(e.target.value)}
            />

            <Input
                id="lastName"
                inputType="text"
                title="نام خانوادگی"
                disabled={false}
                placeholder="نام خانوادگی را وارد کنید"
                value={lastName}
                setValue={(e) => setLastName(e.target.value)}
            />

            <div className="w-full mt-auto">
                <Button
                    text="ادامه"
                    disabled={firstName.length === 0 || lastName.length === 0}
                    loading={false}
                    onClick={submitName}
                />
            </div>
        </div>
    )
}

export default NameStep;