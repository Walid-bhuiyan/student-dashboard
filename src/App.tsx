import './App.css'
import Home from './Home.tsx'
import StudentProvider from './StudentProvider.tsx'
import ThemeProvider from './ThemeProvider.tsx'

function App() {
  return (
    <ThemeProvider>
      <StudentProvider>
        <Home></Home>
      </StudentProvider>
    </ThemeProvider>
  )
}

export default App
