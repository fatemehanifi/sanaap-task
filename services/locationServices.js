import { getRequest } from "../lib/httpService.js";

export async function fetchProvinces() {
    const res = await getRequest("https://stage.api.sanaap.co/base/provinces_wop/");
    return res.map((p) => ({ label: p.name, value: p.id }));
}

export async function fetchCounties(provinceId) {
    if (!provinceId) return [];
    const res = await getRequest(`https://stage.api.sanaap.co/base/counties_wop/?province=${provinceId}`);
    return res.map((c) => ({ label: c.name, value: c.id }));
}

export async function fetchBranches(provinceId, name) {
    if (!provinceId || !name) return [];
    const res = await getRequest(
        `https://stage.api.sanaap.co/api/v2/app/selection_item/insurance_branch/wop_list/?insurance=DEY&province=${provinceId}&name=${name}`
    );
    return res.response?.map((b) => ({ label: b.name, value: b.id })) ?? [];
}