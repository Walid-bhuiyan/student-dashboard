import './App.css'
import DashboardHeader from './DashboardHeader.tsx'
import { studentArr } from './students.ts'

function App() {
  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="See every student, their courses and their GPA."
        students={studentArr}
      ></DashboardHeader>
    </>
  )
}

export default App
