// CSS
import './App.css'
// React
import StartScreen from './components/StartScreen'
import Games from './components/Games'
import GameOver from './components/GameOver'
// data
import { WordsList } from "./data/words"
// components
import { useCallback, useEffect, useState } from 'react'

const stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" }
]

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name)
  const [words] = useState(WordsList)

  const [pickedWord, setPickedWord] = useState('')
  const [pickedCategory, setPickedCategory] = useState('')
  const [letters, setLetters] = useState([])

  const [guessedLetters, setGuessedLetters] = useState([])
  const [wrongLetters, setWrongLetters] = useState([])
  const [guesses, setGuesses] = useState(5)
  const [score, setScore] = useState(0)

  // Escolher palavra e categoria aleatória
  const pickWordAndCategory = useCallback(() => {
    const categories = Object.keys(words)
    const category = categories[Math.floor(Math.random() * categories.length)]
    const word = words[category][Math.floor(Math.random() * words[category].length)]
    return { word, category }
  }, [words])

  // Começar jogo
  const startGame = useCallback(() => {
    const { word, category } = pickWordAndCategory()

    let wordLetters = word.split("").map(l => l.toLowerCase())

    setPickedWord(word)
    setPickedCategory(category)
    setLetters(wordLetters)

    setGuessedLetters([])
    setWrongLetters([])
    setGuesses(5)

    setGameStage(stages[1].name)
  }, [pickWordAndCategory])

  // Verificar letra
  const verifyLetter = (letter) => {
    const normalizedLetter = letter.toLowerCase()

    if (guessedLetters.includes(normalizedLetter) || wrongLetters.includes(normalizedLetter)) {
      return
    }

    if (letters.includes(normalizedLetter)) {
      setGuessedLetters((current) => [...current, normalizedLetter])
    } else {
      setWrongLetters((current) => [...current, normalizedLetter])
      setGuesses((current) => current - 1)
    }
  }

  const clearLetterStates = () => {
    setGuessedLetters([])
    setWrongLetters([])
  }

  // Fim do jogo
  useEffect(() => {
    if (guesses <= 0) {
      clearLetterStates()
      setGameStage(stages[2].name)
    }
  }, [guesses])

  // Verificar vitória
  useEffect(() => {
    if (letters.length === 0) return; // evita disparar antes de começar

    const uniqueLetters = [...new Set(letters)]
    if (guessedLetters.length === uniqueLetters.length) {
      setScore((current) => current + 100)
      startGame()
    }
  }, [guessedLetters, letters, startGame])

  // Reiniciar jogo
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
          pickedWord={pickedWord}
          pickedCategory={pickedCategory}
          letters={letters}
          guessdLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}

      {gameStage === 'end' && <GameOver
        pickedword={pickedWord}
        retry={retry}
        score={score}
      />}
    </div>
  )
}

export default App
