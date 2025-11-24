import { useState } from 'react'
import './App.css'

const App =() => {

  // create state
  const [name,SetName] = useState("")

  const [email,SetEmail] = useState("")

  const [password,SetPassword] = useState("")

  // update
  const handleNameChange = (event) => {
    SetName(event.target.value)
    console.log("name")
  }

   const handleEmailChange = (event) => {
    SetEmail(event.target.value)

    console.log("email")
  }

   const handlePasswordChange = (event) => {
    SetPassword(event.target.value)
    console.log("password")
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted!");
    console.log({ name, email, password });

    // alert
    alert(`Welcome ${name}! Check console for details.`);
  }
  return(
    <>
    <div style={{backgroundColor: "pink", padding: "20px"}}>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={handleNameChange} type='name' placeholder='Enter name'/><br></br>
        <input value={email} onChange={handleEmailChange } type='email' placeholder='Enter your email'/><br></br>
        <input value={password} onChange={handlePasswordChange} type='contact' placeholder='Enter password' /><br></br>
        <input  type='submit'/>


      </form>
    </div>
    </>
  )
}

export default App;
