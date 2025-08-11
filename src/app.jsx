import { useState } from 'preact/hooks'

export function App() {
  const [message] = useState('Arresting people to meet quotas is backwards - quotas should reflect reality')
  
  return (
    <>
      <h1>deportation-quota</h1>
      <p>{message}</p>
      {/* Core mechanic will go here */}
    </>
  )
}
