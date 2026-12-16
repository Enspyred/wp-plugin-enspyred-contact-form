import axiosObj from "axios";
import { debugError } from "./debug.js";

// Create axios instance with WordPress REST API configuration
const axios = axiosObj.create({
    baseURL: window.ECF_DATA?.root || "/wp-json/enspyred-contact-form/v1/",
    headers: {
        "Content-Type": "application/json",
    },
});

// Add request interceptor to dynamically inject WordPress nonce
axios.interceptors.request.use(
    (config) => {
        // Add WordPress nonce for authentication if available
        if (window.ECF_DATA?.nonce) {
            config.headers["X-WP-Nonce"] = window.ECF_DATA.nonce;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor for consistent error handling
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        // The nonce printed in the page expires after about a day (form left
        // open, or page served from a cache). WordPress then rejects the request
        // before our endpoint runs. The endpoints are public, so drop the stale
        // nonce and retry once without it.
        const { config } = error;
        if (
            error.response?.data?.code === "rest_cookie_invalid_nonce" &&
            config?.headers?.["X-WP-Nonce"]
        ) {
            debugError("WordPress nonce expired - retrying without it");
            window.ECF_DATA.nonce = "";
            delete config.headers["X-WP-Nonce"];
            return axios.request(config);
        }

        // Enhanced error handling for WordPress REST API responses
        if (error.response?.status === 401) {
            debugError(
                "WordPress authentication failed - nonce may be expired"
            );
        } else if (error.response?.status === 403) {
            debugError("WordPress permission denied for this endpoint");
        }
        return Promise.reject(error);
    }
);

export default axios;
