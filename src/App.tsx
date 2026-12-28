import './App.css'
import Home from './Home.tsx'
import ThemeProvider from './ThemeProvider.tsx'

function App() {
  return (
    <ThemeProvider>
      <Home></Home>
    </ThemeProvider>
  )
}

export default App
