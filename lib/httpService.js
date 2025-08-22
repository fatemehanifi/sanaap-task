import httpClient from "./httpClient.js";

export async function getRequest(url) {
    const response = await httpClient.get(url);
    return response.data;
}

export async function postRequest(url, data) {
    const response = await httpClient.post(url, data);
    return response.data;
}