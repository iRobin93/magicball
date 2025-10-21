import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [answer, setAnswer] = useState(null)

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
  "Jeg aner ikke 🤷‍♂️"
];

  
  function handleClick() {
    setAnswer("...");
    const randomIndex = Math.floor(Math.random() * answers.length);
    setTimeout(()=> 
      {setAnswer(answers[randomIndex]);}, 500);
    // setCurrentAnswer(answers[randomIndex]);
  }

  return (

      <div>
   <button onClick={handleClick}>Ask a question 🎱</button>
        {answer && <p className="answer">Answer: {answer}</p>}

      </div>
    
  )
}

export default App
