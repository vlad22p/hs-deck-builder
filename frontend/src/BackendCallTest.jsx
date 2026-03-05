import { useEffect, useState } from "react"

export default function BackendCallTest() {
  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    fetch("http://localhost:5000")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Error: " + err))
  }, [])

  return (
    <div>
      <h2>Backend says:</h2>
      <p>{message}</p>
    </div>
  )
}