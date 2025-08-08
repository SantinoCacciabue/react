import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Square } from './Square';
import { TURNS,WINNER_COMBOS } from './constants';
import { checkWinner,checkEndGame } from './logic/board';
import { WinnerModal } from './WinnerModal';

const getRandomTurn = () => {
  return Math.random() < 0.5 ? TURNS.X : TURNS.O
}

function App() {
  const [board,setBoard] = useState(()=>{
    const boardFromStorage = window.localStorage.getItem("board")
    return boardFromStorage ? JSON.parse(boardFromStorage):Array(9).fill(null)
  })

  const[turn,setTurn] = useState(()=>{
    const turnFromStorage = window.localStorage.getItem("turn")
    return turnFromStorage ? JSON.parse(turnFromStorage):getRandomTurn()
  })
  const [winner, setWinner] = useState(null)

  const resetGame = ()=>{
    setBoard(Array(9).fill(null))
    setTurn(getRandomTurn())
    setWinner(null)

    window.localStorage.removeItem("board")
    window.localStorage.removeItem("turn")
  }


  const updateBoard = (index)=>{

    // no actualizamos esta posición
    // si ya tiene algo
    if (board[index]||winner) return
    // actualizar el tablero
    const newBoard = [...board]
    newBoard[index] = turn
    setBoard(newBoard)
    // cambiar el turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
    setTurn(newTurn)

    //guardar partida
    window.localStorage.setItem("board",JSON.stringify(newBoard))
    window.localStorage.setItem("turn",JSON.stringify(newTurn))

    const newWinner = checkWinner(newBoard)
    if(newWinner){
      confetti()
      setWinner(newWinner)
    }else if(checkEndGame(newBoard)){
      setWinner(false)//empate
    }
  }
  
  return(
    <main className="board">
      <h1>Ta Te Ti</h1>
      <button onClick={resetGame}>Comenzar de nuevo</button>
      <section className="game">
        {
          board.map((value,index)=>{
            return(
              <Square key={index} index={index} updateBoard={updateBoard}>
                {value}
              </Square>
            )
          })
        }
      </section>
      <section className="turn">
        <Square isSelected={turn===TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn===TURNS.O}>{TURNS.O}</Square>    
      </section>
      <section>
        <WinnerModal resetGame={resetGame} winner={winner}></WinnerModal>
      </section>
    </main>
  )
}

export default App
