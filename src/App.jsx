import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [mount, setMount] = useState(0)

  const a = 10;
  const b = 15

  const counter = () => {
    setCount(count + 1)
  }

  const mounter = () => {
    setMount(mount + 1)
  }

  useEffect(() => {
    console.log("counter has been updated")
  }, [count])


  useEffect(() => {
   if(mount ==4){
     document.getElementById('mountdiv').textContent="helloo"
   }
   console.log("mount has been updated")
  }, [mount])



  return (
    <>
      <div>{count}</div>
      <button onClick={counter}>update counter</button>

      <div id='mountdiv'></div>
      <div>{mount}</div>
      <button onClick={mounter}>update  mounter</button>

    </>
  )
}

export default App
