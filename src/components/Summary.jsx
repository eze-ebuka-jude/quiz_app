import quizIsCompleteImg from "../assets/quiz-complete.png"
import { QUESTIONS } from "../quesion"

const Summary = ({ userAnswers }) => {
    const skippedAnswers = userAnswers.filter(answer => answer === null)
    const correctAnswers = userAnswers.filter((answer, index) => answer === QUESTIONS[index].correctAnswer)

    const skippedAnswersPercentage = Math.round((skippedAnswers.length / userAnswers.length) * 100)
    const correctAnswersPercentage = Math.round((correctAnswers.length / userAnswers.length) * 100)
    const wrongAnswersPercentage = 100 - skippedAnswersPercentage - correctAnswersPercentage

    return (
        <div id="summary">
            <img src={quizIsCompleteImg} alt="Trophy img" />
            <h2>Quiz Completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{skippedAnswersPercentage}%</span>
                    <span className="text">skipped</span>
                </p>
                <p>
                    <span className="number">{correctAnswersPercentage}%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{wrongAnswersPercentage}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                    let cssClass = 'user-answer'

                    if(answer === null) {
                        cssClass += ' skipped'
                    }else if(answer === QUESTIONS[index].correctAnswer) {
                        cssClass += ' correct'
                    }else {
                        cssClass += ' wrong'
                    }

                    return (
                        <li key={answer}>
                            <h3>{index + 1}</h3>
                            <p className="question">{QUESTIONS[index].text}</p>
                            <p className={cssClass}>{answer !== null ? answer : 'No answer was selected here'}</p>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}

export default Summary