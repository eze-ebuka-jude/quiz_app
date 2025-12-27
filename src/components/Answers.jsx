import { useRef } from 'react'

const Answers = ({ answers, selectedAnswer, answerState, onSelectAnswer }) => {
  const shuffledAnswers = useRef()

  if(!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers]
    shuffledAnswers.current.sort(() => Math.random() - 0.5)
  }
  console.log(shuffledAnswers)

  return (
    <ul id="answers">
        {shuffledAnswers.current.map(answer => {
            const isSelected = selectedAnswer === answer;
            let cssClass = '';

            if(answerState !== '' && isSelected) {
                cssClass = 'selected'
            }

            if((answerState === 'correct' || answerState === 'wrong') && isSelected) {
                cssClass = answerState
            }
            
            return <li className='answer' key={answer}>
                <button 
                    onClick={() => onSelectAnswer(answer)}
                    className={cssClass}
                    disabled={answerState !== ''}
                >
                    {answer}
                </button>
            </li>
        
        })}
    </ul>
  )
}

export default Answers