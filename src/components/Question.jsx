import { useState } from "react"
import QuestionTimer from "./QuestionTimer"
import { QUESTIONS } from "../quesion"
import Answers from "./Answers"

const Question = ({ activeQuestion, onSelectAnswer, onSkipAnswer }) => {
  const [answer, setAnswer] = useState({
    selectedAnswer: '',
    isCorrect: null
  })

  let timer = 10000;

  if(answer.selectedAnswer) timer = 1000;

  if(answer.isCorrect !== null) timer = 2000;

  const handleSelectAnswer = (answer) => {
    setAnswer({
      selectedAnswer: '',
      isCorrect: null
    })

    setTimeout(() => {
      setAnswer({
        selectedAnswer: answer,
        isCorrect: QUESTIONS[activeQuestion].correctAnswer === answer
      })

      setTimeout(() => {
        onSelectAnswer(answer)
      }, 2000)
    }, 1000)
  }

  console.log(QUESTIONS[activeQuestion].correctAnswer)
  let answerState = ''
  if (answer.selectedAnswer && answer.isCorrect !== null) answerState = answer.isCorrect ? 'correct' : 'wrong';
  console.log(answerState)

  return (
    <div id="question">
        <QuestionTimer
            key={timer} 
            timeout={timer}
            onTimeout={answer.selectedAnswer === '' ? onSkipAnswer : null} 
            mode={answerState}
        />
        <h2>{QUESTIONS[activeQuestion].text}</h2>
        <Answers 
            answers={QUESTIONS[activeQuestion].answers}
            // correct_answer={QUESTIONS[activeQuestion].correctAnswer}
            selectedAnswer={answer.selectedAnswer}
            answerState={answerState}
            onSelectAnswer={handleSelectAnswer}
        />
    </div>
  )
}

export default Question