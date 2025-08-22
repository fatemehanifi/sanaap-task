import { Routes, Route, Navigate } from "react-router-dom";

import { RegisterProvider } from "./register/RegisterProvider.jsx";
import { RegisterLayout } from "./register/RegisterLayout.jsx";
import PhoneNumberStep from "./register/PhoneNumberStep.jsx";
import OtpStep from "./register/OtpStep.jsx";
import NameStep from "./register/NameStep.jsx";
import AgentDetailsStep from "./register/AgentDetailsStep.jsx";
import RegistrationStatus from "./register/RegistrationStatus.jsx";

import './App.css'

function App() {

    return (
        <Routes>
            <Route
                path="/register/*"
                element={
                    <RegisterProvider>
                        <RegisterLayout />
                    </RegisterProvider>
                }
            >
                <Route index element={<RegistrationStatus />} />
                <Route path="phone" element={<PhoneNumberStep />} />
                <Route path="otp" element={<OtpStep />} />
                <Route path="name" element={<NameStep />} />
                <Route path="agent-details" element={<AgentDetailsStep />} />
            </Route>

            <Route path="*" element={<Navigate to="/register/phone" replace />} />
        </Routes>
    )
}

export default App
