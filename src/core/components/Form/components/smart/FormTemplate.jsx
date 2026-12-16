import styled from "styled-components";

// context
import { useUniversalForm } from "@Core/components/Form/context/useUniversalForm.js";
import { isRequired } from "@Core/components/Form/context/utils/isRequired.js";

// components
import RequiredMark from "../dumb/RequiredMark";
import Message from "./Message";
import Form from "./Form";
import Elements from "./Elements";
import SubmitButton from "./SubmitButton";

//styles
const FormTemplateStyled = styled.div``;

const RequiredNote = styled.p`
    margin: 0 0 20px;
    font-size: 14px;
`;

// component
const FormTemplate = () => {
    const { elements } = useUniversalForm();
    const hasRequired = elements.some(({ controls }) =>
        controls.some(isRequired)
    );

    return (
        <FormTemplateStyled>
            <Form>
                {hasRequired && (
                    <RequiredNote>
                        <RequiredMark />
                        Required
                    </RequiredNote>
                )}
                <Elements />
                <SubmitButton />
            </Form>
            <Message />
        </FormTemplateStyled>
    );
};

export default FormTemplate;
