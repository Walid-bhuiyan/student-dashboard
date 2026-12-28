import { useEffect, useState } from "react"
import DashboardHeader from "./DashboardHeader.tsx"
import LoadingSpinner from "./LoadingSpinner.tsx"
import StatBadge from "./StatBadge.tsx"
import StudentCard from "./StudentCard.tsx"
import { studentArr } from "./students.ts"
import type { studentObj } from "./students.ts"

export default function Home() {

    let [students, setStudents] = useState<studentObj[]>([])
    let [loading, setLoading] = useState<boolean>(true)

    // simulated api call: the data comes after 1.5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentArr)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    let total = 0
    students.forEach((s) => { total = total + s.gpa })
    const average = students.length > 0 ? (total / students.length).toFixed(2) : "–"

    const deansList = students.filter((s) => s.gpa >= 3.75)

    return (
        <div className="page">
            <DashboardHeader
                title="Student Dashboard"
                tagline="See every student, their courses and their GPA."
            ></DashboardHeader>

            {
                (loading) ? (
                    <LoadingSpinner message="Loading the student list…"></LoadingSpinner>
                ) : (
                    <>
                        <section id="summary" className="summary" aria-label="Summary">
                            <StatBadge label="Students" value={students.length}></StatBadge>
                            <StatBadge label="Average GPA" value={average}></StatBadge>
                            <StatBadge label="Dean's List" value={deansList.length}></StatBadge>
                        </section>

                        <main id="students">
                            <h2>Student list</h2>
                            <p className="resultText">Showing {students.length} students</p>

                            <div className="studentGrid">
                                {
                                    students.map((s) => (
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
                    </>
                )
            }
        </div>
    )
}
