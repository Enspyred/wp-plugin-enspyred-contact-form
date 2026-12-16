import PropTypes from "prop-types";
import styled from "styled-components";

// compoents
import ControlGroup from "../ControlGroup";

// utils
import { isRequired } from "@Core/components/Form/context/utils/isRequired.js";

//styles
import { sharedInputStyles } from "./styles";
const TextAreaStyled = styled.textarea`
    ${sharedInputStyles}
    min-height: 300px;
    padding: 7px 10px;
`;

// component
export const TextArea = ({ value, onChange, id, labelText, placeholder, rules }) => {
    return (
        <TextAreaStyled
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder || labelText}
            aria-required={isRequired({ rules })}
        />
    );
};

// prop-types
TextArea.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired,
    labelText: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    rules: PropTypes.arrayOf(PropTypes.string),
};

const ControlGroupTextArea = (props) => {
    return (
        <ControlGroup {...props}>
            <TextArea {...props} />
        </ControlGroup>
    );
};

export default ControlGroupTextArea;
