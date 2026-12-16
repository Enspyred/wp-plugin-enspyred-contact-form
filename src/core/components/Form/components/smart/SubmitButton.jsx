import { useEffect, useState } from "react";
import styled from "styled-components";

// context
import { useUniversalForm } from "@Core/components/Form/context/useUniversalForm.js";

// components
import Button from "../dumb/Button/index";

//styles
const SubmitButtonStyled = styled.div`
    display: flex;
    justify-content: ${({ $align }) => $align};
`;

const SHOW_SUBMIT_BUTTON_DELAY = 3000;

// Helper function to map alignment to flexbox values
const getFlexAlignment = (align) => {
    const alignmentMap = {
        left: "flex-start",
        center: "center",
        right: "flex-end",
    };
    return alignmentMap[align] || alignmentMap.right;
};

// component
const SubmitButton = () => {
    const {
        formStatus,
        submitButtonText,
        submitButtonAlign,
        delaySubmitButton,
        honeyPot: { isEmpty, isTestingHoneyPot },
    } = useUniversalForm();

    const [isDelaying, setIsDelaying] = useState(delaySubmitButton);

    useEffect(() => {
        if (delaySubmitButton) {
            const timer = setTimeout(() => {
                setIsDelaying(false);
            }, SHOW_SUBMIT_BUTTON_DELAY);

            return () => clearTimeout(timer);
        }
    }, []);

    // Derived on every render, never stored: once a failed submit leaves
    // "processing", the button is usable again so the user can retry
    let buttonText = submitButtonText;
    let isDisabled = false;

    if (!isEmpty) {
        buttonText = "Invalid input detected";
        isDisabled = !isTestingHoneyPot;
    } else if (formStatus === "processing") {
        buttonText = "Submitting...";
        isDisabled = true;
    } else if (isDelaying) {
        buttonText = "Please wait…";
        isDisabled = true;
    }

    return (
        <SubmitButtonStyled $align={getFlexAlignment(submitButtonAlign)}>
            <Button type="submit" disabled={isDisabled}>
                {buttonText}
            </Button>
        </SubmitButtonStyled>
    );
};

export default SubmitButton;
