import styled from "styled-components";
import PropTypes from "prop-types";

// components
import RequiredMark from "./RequiredMark";

// styles
const LabelStyled = styled.label`
    margin: 0px;
`;

// component
const Label = ({
    inputId,
    labelText,
    isRequired = false,
    dangerouslySetHTML = false,
}) => {
    return (
        <LabelStyled htmlFor={inputId}>
            {isRequired && <RequiredMark />}
            {dangerouslySetHTML ? (
                <span dangerouslySetInnerHTML={{ __html: labelText }} />
            ) : (
                <>{labelText}:</>
            )}
        </LabelStyled>
    );
};

export default Label;

// prop-types
Label.propTypes = {
    inputId: PropTypes.string.isRequired,
    labelText: PropTypes.string.isRequired,
    isRequired: PropTypes.bool,
    dangerouslySetHTML: PropTypes.bool,
};
