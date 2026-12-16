import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import "react-phone-number-input/style.css";
import PhoneInput, { isSupportedCountry } from "react-phone-number-input";

// compoents
import ControlGroup from "../ControlGroup";

// utils
import { isRequired } from "@Core/components/Form/context/utils/isRequired.js";

//styles
import { sharedInputStyles } from "./styles";
const PhoneStyled = styled(PhoneInput)`
    display: flex;

    .PhoneInputCountry {
        flex: 0 0 35px;

        .PhoneInputCountryIcon {
            border: none;
            box-shadow: none;
            img {
                border: none;
            }
        }
    }

    input {
        flex: 1;
        ${sharedInputStyles}
    }
`;

const NoCountryPicker = () => null;

// component
// `country` (e.g. "US") limits the field to that country and removes the
// country picker. Without it, visitors can pick any country.
export const Phone = ({
    value,
    onChange,
    id,
    labelText,
    placeholder,
    rules,
    country,
}) => {
    // The library's own picker-less input ("react-phone-number-input/input")
    // drops digits on fast typing/autofill, so hide the picker on this one.
    const singleCountryProps =
        country && isSupportedCountry(country)
            ? {
                  countries: [country],
                  addInternationalOption: false,
                  countrySelectComponent: NoCountryPicker,
              }
            : {};

    return (
        <PhoneStyled
            id={id}
            defaultCountry={singleCountryProps.countries?.[0] || "US"}
            value={value}
            onChange={onChange}
            placeholder={placeholder || labelText}
            aria-required={isRequired({ rules })}
            {...singleCountryProps}
        />
    );
};

// prop-types
Phone.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired,
    labelText: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    rules: PropTypes.arrayOf(PropTypes.string),
    country: PropTypes.string,
};

const ControlGroupPhone = (props) => {
    return (
        <ControlGroup {...props}>
            <Phone {...props} />
        </ControlGroup>
    );
};

export default ControlGroupPhone;
