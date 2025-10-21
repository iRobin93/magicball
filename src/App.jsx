import React , { useState } from 'react'
import './App.css'

function App() {

  const [answer, setAnswer] = useState(null)
  const [userInput, setUserInput] = useState("");
  const [clicked, setClicked] = useState(false);
  const [previousQuestions, setPreviousQuestion] = useState("");

  const handleChange = (event) => {
  event.preventDefault();
  setUserInput(event.target.value);
}
const answers = [
  "Ja, helt klart!",
  "Nei, ikke sjans.",
  "Kanskje… hvem vet?",
  "Spør meg igjen senere 🤔",
  "Definitivt!",
  "Ikke i dag 😅",
  "100 %.",
  "Tviler sterkt på det.",
  "Kanskje i morgen.",
  "Alt tyder på det!",
  "Neppe.",
  "Jeg ville ikke satset på det.",
  "Absolutt mulig!",
  "Hehe, aldri i livet.",
  "Høres lovende ut!",
  "Ikke nå, men snart kanskje.",
  "Ja da, selvfølgelig.",
  "Nei, nei, nei…",
  "Det får tiden vise.",
  "Jeg aner ikke 🤷‍♂️", 
  "42"
];

  
  function handleClick() {
    // setAnswer("...");
    if (clicked || userInput.length === 0){
     setPreviousQuestion("Vennligst still et spørsmål!");
    setUserInput("");
    setAnswer(null);
      return;
    } 
    setClicked(true);
    const randomIndex = Math.floor(Math.random() * answers.length);
    setTimeout(()=> {
        setAnswer(answers[randomIndex]);
        setPreviousQuestion(userInput)
        setUserInput(""); 
        setClicked(false);
      }, 1000);
  }



 return (
    <div className="App">
      <h1>Velkommen til Magic-8-Ball</h1>
      <p className="info">Still et spørsmål og trykk meg for svar...</p>
      <input type="text" className="question" value={userInput} onChange={handleChange} />
      <h1>{previousQuestions}</h1>
      <div className="eight-ball">
        <div className="content" onClick={handleClick}>
        { answer ? <p className="answer">{answer}</p> : <p className="eight">8</p>}
        </div>
      </div>
    </div>
  );
}

export default App
