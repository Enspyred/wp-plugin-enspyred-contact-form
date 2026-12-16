// A control, table row or table column is required when its rules say so
export const isRequired = ({ rules } = {}) =>
    Array.isArray(rules) && rules.includes("required");
