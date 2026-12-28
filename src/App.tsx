import './App.css'
import DashboardHeader from './DashboardHeader.tsx'
import StudentCard from './StudentCard.tsx'
import { studentArr } from './students.ts'

function App() {
  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="See every student, their courses and their GPA."
        students={studentArr}
      ></DashboardHeader>

      <main id="students" className="listArea">
        <h2>Student list</h2>
        <p className="resultText">Showing {studentArr.length} students</p>

        {
          studentArr.map((s) => (
            <StudentCard
              key={s.id}
              id={s.id}
              name={s.name}
              avatar={s.avatar}
              major={s.major}
              gpa={s.gpa}
              courses={s.courses}
            ></StudentCard>
          ))
        }
      </main>
    </>
  )
}

export default App
