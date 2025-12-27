import { useCallback, useEffect, useState } from 'react'
import Question from './Question'
import { QUESTIONS } from '../quesion'
import Summary from './Summary'


let timer = 3000

const Quiz = () => {
  const [ userAnswers, setUserAnswers ] = useState([])

  let activeQuestionIndex = userAnswers.length

  useEffect(() => {
    const quizTimer = setTimeout(() => {
        console.log(timer)
        activeQuestionIndex += 1
    }, timer)

    return (
        clearTimeout(quizTimer)
    )
  }, [activeQuestionIndex])

  const quizIsComplete = activeQuestionIndex === QUESTIONS.length

  const handleSelectedAnswers =  useCallback(function handleSelectedAnswers(selectedAnswers) {
    setUserAnswers(prevAnswer => {
        return [ ...prevAnswer, selectedAnswers ]
    })
  }, [])

  const handleSkipAnswer = useCallback(() => { handleSelectedAnswers(null) }, [handleSelectedAnswers])


  if(quizIsComplete) {
    return <Summary userAnswers={userAnswers} />
  }

  return (
    <div id='quiz'>
        <Question 
            key={activeQuestionIndex}
            activeQuestion={activeQuestionIndex}
            onSelectAnswer={handleSelectedAnswers}
            onSkipAnswer={handleSkipAnswer}
        />
    </div>
  )
}

export default Quiz