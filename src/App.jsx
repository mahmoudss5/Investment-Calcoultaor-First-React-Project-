import Header from "./Components/Header.jsx";
import UserInputComponent from "./Components/UserInputComponent.jsx";
import {useState} from "react";
import ResultsTable  from "./Components/Resault.jsx";
function App() {
 const [investment, setInvestment] = useState(
     {initialInvestment:10000,
         annualInvestment:200,
         expectedReturn:1000,
         duration:6}
 );
  function handleInputChange(inputName, inputValue){
     setInvestment((prevState) =>{
         return{...prevState,[inputName]:+inputValue}
     })
  }
  let res=<ResultsTable input={investment}/>;

  const validator = (investment.duration>=1);

  if (!validator){
    res=  <p className="center">
          please enter a duration greater than zero
      </p>

  }

    return (
        <>
            <Header title={"Investment Calcoultaor"}/>
            <UserInputComponent handleInputChange={handleInputChange} investment={investment}/>
            {res}
        </>
    );
}

export default App
