import { useState, useEffect, useRef, useCallback } from "react";
import {io, Socket} from "socket.io-client";
import "./App.css";

function App () {
const [socket, setSocket] = useState<Socket | null>(null);
const [inputLang, setInputLang] = useState("en-US");
const [outputLang, setOutputLang] = useState("English");
const [translations, setTranslations] = useState<Array<{original: String, translated: string}>>([]);
const [isRecording, setIsRecording] = useState(false);
const [error, setError] = useState<string | null>(null);
const recognitionRef = useRef<SpeechRecognition | null>(null);
const recognitionInitializedRef = useRef(false);

useEffect (() => {
  const s = io("http://localhost:3002", {
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000
  })
  s.on("connect", () => {
    console.log("Connected to server")
    setSocket(s)
    setError(null)
  })

  s.on("connect_server", (err) => {
    setError("Failed to connect to server")
  })

  s.on("translation", (data) => {
    setTranslations(prev => [...prev, data])
  })
  return () => {s.close()}
}, [])

const handleRecognitionResult = useCallback((e: SpeechRecognitionEvent) => {
  for (let i = e.resultIndex; i < e.results.length; i++) {
  if (e.results[i].isFinal) {
    const text = e.results[i][0].transcript.trim()
    if(text && socket && socket.connected) {
      socket.emit("translate", {text, language: outputLang})
    }
  }
    
  }
}, [socket, outputLang])

useEffect (() => {
  if(!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) 
  {
    setError("Speech recognition not supported in this browser.")
    return
  }

  if (!recognitionRef.current)
  {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continous = true
    recognition.interimResults = true
    recognitionRef.current = recognition
  }

  const recognition = recognitionRef.current
  if(recognition)
  {
    recognition.lang = inputLang
    recognition.onresult = handleRecognitionResult
    recognition.onerror = (event) => {
      setError(`Speech recognition error: ${event.error}`)
    }
  }

  return () => {
    if(recognitionRef.current) 
    {
      recognitionRef.current.stop()
    }
  }
}, [inputLang, handleRecognitionResult])

const toggleRecording = useCallback(async () => {
  if(isRecording)
  {
    recognitionRef.current?.stop()
    setIsRecording(false)
  }
  else {
    try {
      await navigator.mediaDevices.getUserMedia({audio: true})
      recognitionRef.current?.start()
      setIsRecording(true)
      setError(null)
    } catch (e: any) {
      setError("Microphone access denied.")
      setIsRecording(false)
      
    }
  }
}, [isRecording])


return (
  <div className="app">
    <h1>Voice Translation</h1>

    {error && (
      <div >
{error}
      </div>
    )}
{/* language selectors */}
<div className="langs">
  <select value={inputLang} onChange={e => setInputLang(e.target.value)}>
    <option value="en-US"> English </option>
        <option value="es-ES"> Spanish </option>
    <option value="fr-FR"> French </option>
  </select>
  <span> --- </span>
  <select value={outputLang} onChange={e => setOutputLang(e.target.value)}>
      <option value="en-US"> English </option>
        <option value="es-ES"> Spanish </option>
    <option value="fr-FR"> French </option>
  </select>
</div>

<button onClick={toggleRecording} disabled={!socket || !socket?.connected}>
  {isRecording ? "Stop" : "Start"}
</button>
<div className="translations">
 {translations.map((t, i) => (
      <div key={i}>
      <div> {t.original} </div>
      <div> {t.translated} </div>
  </div>

  ))}
 
</div>
  </div>

)
}

export default App