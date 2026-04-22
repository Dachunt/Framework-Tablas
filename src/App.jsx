import { useState, useEffect } from 'react'
import './App.css'

const ANIMAL_EMOJIS = {
  1: '🐶',
  2: '🐱',
  3: '🐭',
  4: '🐹',
  5: '🐰',
  6: '🦊',
  7: '🐻',
  8: '🐼',
  9: '🐨',
  10: '🦁'
}

const CORRECT_MESSAGES = [
  '¡Excelente! Eres un genio de las matemáticas',
  '¡Perfecto! Sigue así campeón',
  '¡Muy bien! Tu esfuerzo está dando frutos',
  '¡Increíble! Lo hiciste mejor que una calculadora',
  '¡Brillante! Tu inteligencia me sorprende',
  '🌟 ¡Eres un campeón matemático!',
  '💪 ¡Fuerte y correcto! Así se hace',
  '🧠 ¡Tu cerebro está en modo superhéroe!',
  '🏆 ¡Respuesta correcta! Eres incrível',
  '✨ ¡Perfecto! La práctica te está volviendo experto',
  '🎉 ¡Genial! ¡Lo clavaste!',
  '⭐ ¡Excelente trabajo! ¡Sigue así!',
  '👏 ¡Perfecto! ¡Eres el mejor!',
  '🚀 ¡Correcto! ¡Vas volando!',
  '💯 ¡Diez puntos! ¡Perfecto!'
]

const INCORRECT_MESSAGES = [
  '¡Casi! Revísalo de nuevo, tú puedes',
  'No te rindas, cada error te acerca al éxito',
  'Intenta de nuevo, la práctica hace al maestro',
  '¡Sigue intentando! Los grandes matemáticos también se equivocan',
  '🤔 ¡Ups! Por poco, inténtalo de nuevo',
  '🌱 Los errores son oportunidades para aprender',
  '💡 ¡Casi! La próxima será la correcta',
  '📚 Revisa tu respuesta, tú puedes lograrlo',
  '🎯 No te desanimes, cada intento cuenta',
  '⭐ Sigue practicando, vas por buen camino',
  '🤖 Los errores te hacen más fuerte',
  '💪 ¡Tú puedes! Intenta de nuevo',
  '🔄 ¡Revisa y Try again!',
  '📖 ¡Recuerda! La multiplication es tu amiga',
  '🎓 ¡Cada error te enseña algo nuevo!'
]

const FINAL_SUCCESS_MESSAGES = [
  '¡Eres un GENIO! 🏆',
  '¡Felicidades! ¡Eres el mejor en matemáticas! 🌟',
  '¡Increíble! ¡Sacaste una calificación perfecta! 🎉',
  '¡Eres un CAMPEÓN matemático! 💪',
  '¡Brillante! ¡Tu cerebro es phenomenal! 🧠'
]

const FINAL_ENCORAGE_MESSAGES = [
  '¡Sigue practicando! Cada día mejoras 📚',
  '¡No te rindas! La práctica hace al maestro 💪',
  '¡Vas muy bien! ¡Sigue así! 🌟',
  '¡Ánimo! ¡Tú puedes mejorar! 🎯',
  '¡Sigue intentando! El éxito está cerca 📖'
]

function fisherYatesShuffle(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function getRandomMessage(messages) {
  return messages[Math.floor(Math.random() * messages.length)]
}

function App() {
  const [selectedTables, setSelectedTables] = useState([])
  const [gameState, setGameState] = useState('select')
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [incorrectCount, setIncorrectCount] = useState(0)
  const [resultMessage, setResultMessage] = useState('')

  const handleTableToggle = (table) => {
    setSelectedTables(prev => {
      if (prev.includes(table)) {
        return prev.filter(t => t !== table)
      }
      return [...prev, table]
    })
  }

  const startQuiz = () => {
    if (selectedTables.length === 0) return

    const multipliers = fisherYatesShuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    let newQuestions = []

    selectedTables.forEach(table => {
      multipliers.forEach(multiplier => {
        newQuestions.push({
          table,
          multiplier,
          answer: table * multiplier
        })
      })
    })

    newQuestions = fisherYatesShuffle(newQuestions)
    setQuestions(newQuestions)
    setCurrentIndex(0)
    setCorrectCount(0)
    setIncorrectCount(0)
    setFeedback(null)
    setUserAnswer('')
    setGameState('quiz')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (userAnswer.trim() === '') return

    const isCorrect = parseInt(userAnswer) === questions[currentIndex].answer

    if (isCorrect) {
      setCorrectCount(prev => prev + 1)
      setFeedback({ type: 'correct', message: getRandomMessage(CORRECT_MESSAGES) })
    } else {
      setIncorrectCount(prev => prev + 1)
      setFeedback({ type: 'incorrect', message: getRandomMessage(INCORRECT_MESSAGES) })
    }

    setTimeout(() => {
      setUserAnswer('')
      setFeedback(null)
      if (currentIndex + 1 >= questions.length) {
        finishQuiz()
      } else {
        setCurrentIndex(prev => prev + 1)
      }
    }, 1500)
  }

  const finishQuiz = () => {
    const percentage = (correctCount / questions.length) * 100

    if (percentage >= 75) {
      setResultMessage(getRandomMessage(FINAL_SUCCESS_MESSAGES))
    } else {
      setResultMessage(getRandomMessage(FINAL_ENCORAGE_MESSAGES))
    }

    setGameState('results')
  }

  const resetGame = () => {
    setSelectedTables([])
    setGameState('select')
    setQuestions([])
    setCurrentIndex(0)
    setCorrectCount(0)
    setIncorrectCount(0)
    setFeedback(null)
    setUserAnswer('')
    setResultMessage('')
  }

  const percentage = questions.length > 0
    ? Math.round((correctCount / questions.length) * 100)
    : 0

  if (gameState === 'select') {
    return (
      <div className="app">
        <header className="header">
          <h1>🧮 Tablas de Multiplicar</h1>
          <p className="subtitle">¡Aprende jugando!</p>
        </header>

        <main className="main">
          <div className="table-selector">
            <h2>Selecciona las tablas que quieres practicar:</h2>
            <div className="tables-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <button
                  key={num}
                  className={`table-btn ${selectedTables.includes(num) ? 'selected' : ''}`}
                  onClick={() => handleTableToggle(num)}
                >
                  <span className="animal">{ANIMAL_EMOJIS[num]}</span>
                  <span className="table-number">{num}</span>
                  <span className="table-label">Tabla del {num}</span>
                </button>
              ))}
            </div>

            <button
              className="start-btn"
              onClick={startQuiz}
              disabled={selectedTables.length === 0}
            >
              🚀 ¡Comenzar!
            </button>
          </div>
        </main>
      </div>
    )
  }

  if (gameState === 'quiz') {
    const currentQuestion = questions[currentIndex]
    const totalQuestions = questions.length

    return (
      <div className="app">
        <header className="header">
          <h1>🧮 Tablas de Multiplicar</h1>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}></div>
          </div>
          <p className="progress-text">Pregunta {currentIndex + 1} de {totalQuestions}</p>
        </header>

        <main className="main">
          <div className="quiz-container">
            <div className="question-display">
              <span className="question-table">{currentQuestion.table}</span>
              <span className="question-x">×</span>
              <span className="question-multiplier">{currentQuestion.multiplier}</span>
              <span className="question-equals">=</span>
              <span className="question-answer">___</span>
            </div>

            <form onSubmit={handleSubmit} className="answer-form">
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="?"
                className="answer-input"
                autoFocus
                disabled={feedback !== null}
              />
              <button type="submit" className="submit-btn" disabled={userAnswer.trim() === '' || feedback !== null}>
                ✓ Verificar
              </button>
            </form>

            {feedback && (
              <div className={`feedback ${feedback.type}`}>
                <span className="feedback-icon">{feedback.type === 'correct' ? '✅' : '❌'}</span>
                <span className="feedback-message">{feedback.message}</span>
              </div>
            )}
          </div>
        </main>
      </div>
    )
  }

  if (gameState === 'results') {
    const total = questions.length
    const correctPercentage = Math.round((correctCount / total) * 100)
    const incorrectPercentage = Math.round((incorrectCount / total) * 100)
    const isSuccess = correctPercentage >= 75

    return (
      <div className="app">
        <header className="header">
          <h1>📊 Resultados</h1>
        </header>

        <main className="main">
          <div className="results-container">
            <div className={`result-emoji ${isSuccess ? 'success' : 'encourage'}`}>
              {isSuccess ? '😊' : '📚'}
            </div>

            <h2 className="result-title">{resultMessage}</h2>

            <div className="stats-grid">
              <div className="stat-card correct">
                <span className="stat-icon">✅</span>
                <span className="stat-label">Correctas</span>
                <span className="stat-number">{correctCount}</span>
                <span className="stat-percentage">{correctPercentage}%</span>
              </div>

              <div className="stat-card incorrect">
                <span className="stat-icon">❌</span>
                <span className="stat-label">Incorrectas</span>
                <span className="stat-number">{incorrectCount}</span>
                <span className="stat-percentage">{incorrectPercentage}%</span>
              </div>
            </div>

            <div className="total-questions">
              Total de preguntas: {total}
            </div>

            <button className="restart-btn" onClick={resetGame}>
              🔄 Jugar de nuevo
            </button>
          </div>
        </main>
      </div>
    )
  }

  return null
}

export default App