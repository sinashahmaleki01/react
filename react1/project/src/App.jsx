
import { useState } from "react"

export default function App() {

  const [age, setAge] = useState(0)


  const [inputValue, setInputValue] = useState("")

  const inputChangeHandler = (e) => {
    setInputValue(e.target.value)
  }


  const [toggle, setToggle] = useState(true)


  const toggleHandler = () => {
    setToggle(!toggle)
  }

  return (
    <div>
      <h1>{age}</h1>
      <button onClick={() => setAge(age + 1)}>increase</button>
      <button onClick={() => setAge(age - 1)}>decrease</button>

      <input type="text" onChange={inputChangeHandler} />

      <h2>{inputValue}</h2>

      <button onClick={toggleHandler}>change</button>
      {toggle && <h2>hello</h2>}
    </div>
  )
}