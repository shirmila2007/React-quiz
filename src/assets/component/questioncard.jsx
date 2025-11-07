import React from 'react'
import { Data} from './data'

export default function Questioncard() {
const questions=Data(state => state.questions)
const current=Data(state => state.current)
const selected=Data(state => state.selected)
const score=Data(state => state.score)
const selectanswer=Data(state => state.selectanswer)
const nextquestion=Data(state => state.nextquestion)
if(current >=questions.length){
return(
  <div>
  <h1>Quiz Completed!</h1>
  <h1>Your Score: {score} / {questions.length}</h1>
  </div>
)
}
  return (
    <div className='card'>
      <h1>{questions[current].q}</h1>
      <ul>
        <center><li onClick={()=>!selected && selectanswer("a")}>{questions[current].a}</li></center><br/><br/><br/>
        <center><li onClick={()=>!selected && selectanswer("b")}>{questions[current].b}</li></center><br/><br/><br/>
        <center><li onClick={()=>!selected && selectanswer("c")}>{questions[current].c}</li></center><br/><br/><br/>
        <center><li onClick={()=>!selected && selectanswer("d")}>{questions[current].d}</li></center><br/><br/><br/>
      </ul>
      {selected && <button onClick={nextquestion}>Next Question</button>}
    </div>
    
  )
}
