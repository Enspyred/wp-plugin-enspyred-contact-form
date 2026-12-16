import {
    isSupportedCountry,
    isValidPhoneNumber,
    parsePhoneNumber,
} from "react-phone-number-input";

export const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// `country` (e.g. "US") is optional; when set, the number must belong to it
const isPhoneValid = (phone, country) => {
    if (!isValidPhoneNumber(phone)) return false;
    if (!country || !isSupportedCountry(country)) return true;
    return parsePhoneNumber(phone)?.country === country;
};

// Matches the server, which trims values before checking they're filled in
const isBlank = (value, type) => {
    // For checkboxes, required means it must be checked (true)
    if (type === "checkbox") return value !== true;
    if (typeof value === "string") return value.trim() === "";
    return !value || value.length === 0;
};

export const validateFormControl = (control) => {
    const { labelText, rules = [], value, type, country } = control;
    let errorMessage = "";

    if (isBlank(value, type)) {
        // Format rules don't apply to a blank optional field
        if (rules.includes("required")) {
            errorMessage = `${labelText} is required.`;
        }
    } else if (rules.includes("email") && !isEmailValid(value.trim())) {
        errorMessage = `${labelText} is not a valid email.`;
    } else if (rules.includes("phone") && !isPhoneValid(value, country)) {
        const kind =
            country && isSupportedCountry(country) ? `${country} phone` : "phone";
        errorMessage = `${labelText} is not a valid ${kind} number.`;
    }

    const isValid = errorMessage === "";

    return {
        control: {
            ...control,
            errorMessage,
        },
        isValid,
    };
};

export const validateFormInputs = (elements, setElements) => {
    let isValid = true;
    const newElements = elements.map((element) => {
        const controls = element.controls.map((control) => {
            const { control: validatedControl, isValid: controlValid } =
                validateFormControl(control);
            if (!controlValid) isValid = false;
            return validatedControl;
        });

        return {
            ...element,
            controls,
        };
    });
    setElements(newElements);
    return isValid;
};
