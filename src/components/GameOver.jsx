import './GameOver.css'

const GameOver = ({retry,score,pickedword}) => {
  return (
    <div>
        <h1>Fim de Jogo!</h1>
        <p>A palavra era: <span>{pickedword.toUpperCase()}</span></p>
        <h2>A sua pontuação foi: <span>{score}</span></h2>
        <button onClick={retry}>Resetar jogo</button>
    </div>
  )
}

export default GameOver