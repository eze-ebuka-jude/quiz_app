import { useEffect, useState } from 'react'

const QuestionTimer = ({ timeout, onTimeout, mode}) => {
  const [ remainingTime, setRemainingTime ] = useState(timeout);

  useEffect(() => {
    const timer = setTimeout(onTimeout, timeout)

    return () => {
        clearTimeout(timer)
    }
  }, [timeout, onTimeout])

  useEffect(() => {
    const timeInterval = setInterval(() => {
        setRemainingTime(prevRemainingTime => prevRemainingTime - 100)
    }, 100)

    return () => {
        clearInterval(timeInterval)
    }
  }, [])

  return (
    <progress id="question-timer" max={timeout} value={remainingTime} className={mode} />
  )
}

export default QuestionTimer