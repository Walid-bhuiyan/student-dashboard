import DashboardHeader from "./DashboardHeader.tsx"
import StatBadge from "./StatBadge.tsx"
import StudentCard from "./StudentCard.tsx"
import { studentArr } from "./students.ts"

export default function Home() {

    let total = 0
    studentArr.forEach((s) => { total = total + s.gpa })
    const average = studentArr.length > 0 ? (total / studentArr.length).toFixed(2) : "–"

    const deansList = studentArr.filter((s) => s.gpa >= 3.75)

    return (
        <div className="page">
            <DashboardHeader
                title="Student Dashboard"
                tagline="See every student, their courses and their GPA."
            ></DashboardHeader>

            <section id="summary" className="summary" aria-label="Summary">
                <StatBadge label="Students" value={studentArr.length}></StatBadge>
                <StatBadge label="Average GPA" value={average}></StatBadge>
                <StatBadge label="Dean's List" value={deansList.length}></StatBadge>
            </section>

            <main id="students">
                <h2>Student list</h2>
                <p className="resultText">Showing {studentArr.length} students</p>

                <div className="studentGrid">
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
                </div>
            </main>
        </div>
    )
}
