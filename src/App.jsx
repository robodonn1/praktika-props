import './App.css'
import UserProfile from './Components/UserProfile/UserProfile'

function App() {

  return (
    <>
      <h1>Практика пропс</h1>
      <UserProfile avatar={`https://shapeofdreams.web.app/images/Hero_Aurena.avif`} username={`OkeiChel`} isVerified={true} email={`okeit@link.ru`} />
    </>
  )
}

export default App
