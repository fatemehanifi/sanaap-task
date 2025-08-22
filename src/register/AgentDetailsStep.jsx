import { useEffect, useState } from "react";
import Cookies from "js-cookie";

import useFetch from "../../hooks/useFetch.js";
import useDebounce from "../../hooks/useDebounce.js";
import useToast from "../../hooks/useToast.jsx";
import { useNavigate } from "react-router-dom";
import { useRegister } from "./RegisterProvider.jsx";
import { postRequest } from "../../lib/httpService.js";
import { fetchBranches, fetchCounties, fetchProvinces } from "../../services/locationServices.js";

import Input from "../../components/Input.jsx";
import Dropdown from "../../components/Dropdown.jsx";
import Tell from "../../components/Tell.jsx";
import RadioButton from "../../components/RadioButton.jsx";
import Button from "../../components/Button.jsx";

function AgentDetailsStep() {
    const navigate = useNavigate();
    const { showToast, ToastElement } = useToast();
    const { state, dispatch } = useRegister();

    const [agencyCode, setAgencyCode] = useState("");
    const [selectedProvince, setSelectedProvince] = useState(null);
    const [selectedCounty, setSelectedCounty] = useState(null);
    const [branch, setBranch] = useState(null);
    const [telephone, setTelephone] = useState({ prefix: "", phone: "" });
    const [agencyType, setAgencyType] = useState("");
    const [agencyName, setAgencyName] = useState("");

    const debouncedAgencyCode = useDebounce(agencyCode, 500);
    const debouncedBranch = useDebounce(branch, 500);

    const provinces = useFetch(fetchProvinces);
    const counties = useFetch(fetchCounties);
    const branches = useFetch(fetchBranches);
    const register = useFetch((payload) => postRequest("/", payload));

    useEffect(() => {
        provinces.fetchData();
    }, []);

    useEffect(() => {
        // validating agency code with api and debouncing
        if (debouncedAgencyCode.trim() !== "") {
            (async () => {
                try {
                    await postRequest("/check_agency_code/", {
                        agent_code: debouncedAgencyCode,
                    });

                } catch (error) {
                    setAgencyCode("")
                    showToast("warning", error.response?.data.error_details.fa_details);
                }
            })();
        }
    }, [debouncedAgencyCode]);

    useEffect(() => {
        // fetch available counties according to the selected province
        if (selectedProvince) {
            counties.fetchData(selectedProvince.value);
            setSelectedCounty(null);
            setBranch(null);
        } else {
            counties.reset();
        }
    }, [selectedProvince]);


    useEffect(() => {
        // fetch branches when province or debounced search changes
        if (selectedProvince && debouncedBranch) {
            branches.fetchData(selectedProvince.value, debouncedBranch);
        } else {
            branches.reset();
        }
    }, [selectedProvince, debouncedBranch]);

    useEffect(() => {
        // show toast component when an error occurs
        [provinces, counties, branches, register].forEach(service => {
            if (service.error) {
                showToast(
                    "error",
                    service.error.response?.data?.error_details?.fa_details ||
                    service.error.message ||
                    "خطایی رخ داده است."
                );
            }
        });
    }, [provinces.error, counties.error, branches.error, register.error]);

    async function submitRegistration() {
        /**
         * post a large payload for registering an agent
         * store the access token which is received in response to cookies
         * reset the context
         * It does not take any params
         * @return {void}
         */
        const payload = {
            phone_number: state.phone,
            first_name: state.firstName,
            last_name: state.lastName,
            agent_code: agencyCode,
            province: selectedProvince.value,
            county: selectedCounty.value,
            insurance_branch: branch.value,
            city_code: telephone.prefix,
            phone: telephone.phone,
            agency_type: agencyType,
            ...(agencyType === "legal" && { name: agencyName })
        }

        const result = await register.fetchData(payload);
        const token = result.response.access;

        Cookies.set("access", token, {
            secure: true,
            sameSite: "Strict",
            path: "/",
        });

        // reset the registration context
        dispatch({ type: "RESET" })

        navigate("/register");
    }

    // the condition for disabling the button
    const disableBtnCondition = !agencyCode || !selectedProvince || !selectedCounty || !branch?.value || !telephone.phone || !agencyType || (agencyType === "legal" && !agencyName);

    return (
        <div
            className="w-full min-h-[280px] bg-white flex flex-col gap-6 px-4 py-6 rounded-10"
            style={{ boxShadow: "0px 3px 6px 0px rgba(28, 72, 112, 0.16)" }}
        >
            <Input
                id="agencyCode"
                inputType="tel"
                title="کد نمایندگی"
                disabled={false}
                placeholder="کد نمایندگی را وارد کنید"
                value={agencyCode}
                setValue={(e) => setAgencyCode(e.target.value)}
            />

            <Dropdown
                title="استان"
                disabled={!provinces.data}
                placeholder="استان را انتخاب کنید"
                value={selectedProvince?.label || ""}
                setValue={setSelectedProvince}
                options={provinces.data || []}
            />

            <Dropdown
                title="شهر"
                disabled={!selectedProvince}
                placeholder="شهر را انتخاب کنید"
                value={selectedCounty?.label || ""}
                setValue={setSelectedCounty}
                options={counties.data || []}
            />

            <Dropdown
                searchFeature={true}
                title="شعبه بیمه"
                disabled={!selectedProvince}
                placeholder="شعبه بیمه را انتخاب کنید"
                value={branch?.label || ""}
                setValue={setBranch}
                options={branches.data || []}
            />

            <Tell
                id="telephone"
                title="تلفن ثابت"
                disabled={false}
                phonePlaceholder="XXXX-XXXX"
                prefixPlaceholder="021"
                value={telephone}
                setValue={setTelephone}
            />

            <div className="flex flex-col gap-3">
                <label className="text-black-200 text-xs">نوع نمایندگی</label>
                <div className="flex justify-start items-center gap-10">
                    <RadioButton
                        label="حقیقی"
                        name="agencyType"
                        value={agencyType}
                        checked={agencyType === "real"}
                        onChange={() => setAgencyType("real")}
                    />
                    <RadioButton
                        label="حقوقی"
                        name="agencyType"
                        value={agencyType}
                        checked={agencyType === "legal"}
                        onChange={() => setAgencyType("legal")}
                    />
                </div>
            </div>

            {agencyType === "legal" &&
                <Input
                    id="agencyName"
                    inputType="text"
                    title="نام نمایندگی"
                    disabled={false}
                    placeholder="نام نمایندگی را وارد کنید"
                    value={agencyName}
                    setValue={(e) => setAgencyName(e.target.value)}
                />
            }

            <Button
                text="ثبت نام"
                disabled={disableBtnCondition}
                loading={register.loading}
                onClick={submitRegistration}
            />

            {ToastElement}
        </div>
    )
}

export default AgentDetailsStep;