import Clock from "./Clock"
import BgImage from "./assets/BackgroundImage.jpg"



function App() {
    return (
    <div className="flex flex-col h-screen bg-cover bg-center"
      style={{backgroundImage: `url(${BgImage})`}}>
      <Clock />
    </div>

  )
}

export default App
