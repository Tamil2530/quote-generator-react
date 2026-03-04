import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {

  let [quote, setQuote] = useState("")
  let [author, setAuthor] = useState("")

  let getQuotes = async () => {
    let res = await fetch("https://dummyjson.com/quotes/random")
    let data = await res.json()

    setQuote(data.quote)
    setAuthor(data.author)
  }

  useEffect(() => {
    getQuotes()
  }, [])

  return (
    <div className='container'>
      <h2>{quote}</h2>
      <p>- {author}</p>
      <div className='but'>
        <button onClick={getQuotes}>New Quote</button>
      </div>
      
    </div>
  )
}

export default App