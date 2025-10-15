// // src/api.js
// const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// export const registerUser = async (data) => {
//     const response = await fetch(`${BASE_URL}/auth/register`, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//         },
//         body: JSON.stringify(data),
//     });
//     return response.json();
// };
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export const registerVendor = async (data) => {
    const response = await fetch(`${BASE_URL}/vendor/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return response.json();
};

export const loginVendor = async (data) => {
    const response = await fetch(`${BASE_URL}/vendor/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return response.json();
};

// User APIs
export const registerUser = async (data) => {
    const response = await fetch(`${BASE_URL}/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return response.json();
};

export const loginUser = async (data) => {
    const response = await fetch(`${BASE_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return response.json();
};
