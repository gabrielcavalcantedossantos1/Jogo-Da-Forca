// CSS
import './App.css'
// React
import StartScreen from './components/StartScreen'
import Games from './components/games'
import GameOver from './components/GameOver'
// data
import { WordsList } from "./data/words"
//components
import {useCallback, useEffect, useState } from 'react'

const stages = [
  {id:1,name:"start"},
  {id:2,name:"game"},
  {id:3,name:"end"}
]

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name)
  const [words] = useState(WordsList)

  const [pickedword, setpickedword] = useState('')
  const [pickedCategory, setPickedCategory] = useState('')
  const [letters, setLetters] = useState([])

  const [guessedLetters, setGuessedLetters] = useState([])
  const [wrongLetters, setWrongLetters] = useState([])
  const [guesses, setGuesses] = useState(5)
  const [score, setScore] = useState(0)

  const pickWordAndcategory = useCallback(() => {
    // pick a random category
    const categories = Object.keys(words)
    const category =
      categories[Math.floor(Math.random() * categories.length)]

    // pick a random word
    const word =
      words[category][Math.floor(Math.random() * words[category].length)]

    return { word, category }
  },[words])

  // começar jogo
  const startGame = useCallback(() => {
    const { word, category } = pickWordAndcategory()

    let wordLetters = word.split("")
    wordLetters = wordLetters.map((l) => l.toLowerCase())

    // fill states
    setpickedword(word)
    setPickedCategory(category)
    setLetters(wordLetters)

    // limpa tentativas antigas
    setGuessedLetters([])
    setWrongLetters([])
    setGuesses(5)

    setGameStage(stages[1].name)
  },[pickWordAndcategory])

  // processa a letra
  const verifyLetter = (letter) => {
    const normalizedletter = letter.toLowerCase()

    // se já foi usada
    if (
      guessedLetters.includes(normalizedletter) ||
      wrongLetters.includes(normalizedletter)
    ) {
      return
    }

    // se a letra está na palavra
    if (letters.includes(normalizedletter)) {
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters,
        normalizedletter
      ])
    } else {
      // se errou → cai aqui
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedletter
      ])

      // diminui tentativas
      setGuesses((actualGuesses) => actualGuesses - 1)
    }
  }

  const learLetterStates = () =>{
    setGuessedLetters([])
    setWrongLetters([])
  }

  useEffect(()=> {
    if(guesses<=0){
learLetterStates()
      setGameStage(stages[2].name)
    }
  },[guesses])

  useEffect(() =>{

const uniqueLetters = [... new Set(letters)]
if(guessedLetters.length === uniqueLetters.length){
  setScore((actualScore)=> actualScore+=100)
  startGame()

}
  }, [guessedLetters,letters,startGame ])

  // restarta o jogo
  const retry = () => {
    setScore(0)
    setGuesses(5)
    setGameStage(stages[0].name)
  }

  return (
    <div className='App'>
      {gameStage === 'start' && <StartScreen startGame={startGame} />}

      {gameStage === 'game' && (
        <Games
          verifyLetter={verifyLetter}
          pickedWord={pickedword}
          pickedCategory={pickedCategory}
          letters={letters}
          guessdLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}

      {gameStage === 'end' && <GameOver 
      retry={retry}
      score={score}
       />}
    </div>
  )
}

export default App
