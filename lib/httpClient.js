import axios from "axios";
import Cookies from "js-cookie";

const baseUrl = "https://stage.api.sanaap.co/api/v2/app/DEY/agent/verification/signup";

const httpClient = axios.create({
    baseURL: baseUrl,
    withCredentials: true, // send cookies with requests
});

// add access token if available to request headers
httpClient.interceptors.request.use(
    (config) => {
        const token = Cookies.get("access");
        if (token && config.headers) {
            config.headers.Authorization = `jwt ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// return response or error
httpClient.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
);

export default httpClient;
