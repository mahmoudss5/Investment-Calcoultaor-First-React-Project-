import React from "react";
import InputField from "./InputField.jsx";

export default function UserInputComponent({handleInputChange, investment}) {

    return (
        <section id="user-input">
            <div className={"input-group"}>
                <InputField title={"initialInvestment"}
                            value={investment.initialInvestment}
                            handleInputChange={handleInputChange}
                            investment={investment}
                />
                <InputField title={"annualInvestment"}
                            value={investment.annualInvestment}
                            handleInputChange={handleInputChange}
                            investment={investment}
                />
            </div>
            <div className={"input-group"}>
                <InputField title={"expectedReturn"}
                            handleInputChange={handleInputChange}
                            investment={investment}
                            value={investment.expectedReturn}
                />
                <InputField title={"duration"}
                            handleInputChange={handleInputChange}
                            investment={investment}
                            value={investment.duration}

                />
            </div>
        </section>

    );


}