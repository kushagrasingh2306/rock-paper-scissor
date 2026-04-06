import { useState } from 'react'

export default function App(){

  const [userMove, setUserMove] = useState("")
  const [computerMove, setComputerMove] = useState("")
  const [userScore, setUserScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)

  let emojis = { 
    "Rock": "🪨", 
    "Paper": "📃", 
    "Scissor": "✂️" 
  }

  function generateComputerMove(){
    let random = Math.random()

    if (random < 0.33){
      return "Rock"
    } else if (random < 0.66){
      return "Paper"
    } else {
      return "Scissor"
    }
  }

  function updateScore(user, computer){
    if (user === computer){
      return
    }

    if (
      (user === "Rock" && computer === "Scissor") ||
      (user === "Paper" && computer === "Rock") ||
      (user === "Scissor" && computer === "Paper")
    ){
      setUserScore(prev => prev + 1)
    } else {
      setComputerScore(prev => prev + 1)
    }
  }

  function handleClick(move){
    const compMove = generateComputerMove()

    setUserMove(move)
    setComputerMove(compMove)

    updateScore(move, compMove)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>Computer vs You</h1>

      <h2>
        {computerMove ? emojis[computerMove] : "❓"} : {userMove ? emojis[userMove] : "❓"}
      </h2>

      <h3>Score</h3>
      <h2>💻 {computerScore} : {userScore} 🧑</h2>

      <button onClick={() => handleClick("Rock")}>🪨</button>
      <button onClick={() => handleClick("Paper")}>📃</button>
      <button onClick={() => handleClick("Scissor")}>✂️</button>

    </div>
  )
}