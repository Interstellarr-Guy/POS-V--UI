import api from "../api/axios";

export const getGroups = () => {
    return api.get("/product-groups");
};

export const createGroup = (group) => {
    return api.post("/product-groups", group);
};