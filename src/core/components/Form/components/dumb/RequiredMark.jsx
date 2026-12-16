import styled from "styled-components";

// styles
const RequiredMarkStyled = styled.span`
    color: #900;
    font-size: 20px;
    line-height: 1;
    font-weight: normal;
    margin-right: 5px;
`;

// component
// Visual only: screen readers get aria-required on the control itself
const RequiredMark = () => (
    <RequiredMarkStyled className="required" aria-hidden="true">
        *
    </RequiredMarkStyled>
);

export default RequiredMark;
