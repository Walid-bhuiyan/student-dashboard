import { useEffect, useState } from "react"
import DashboardHeader from "./DashboardHeader.tsx"
import LoadingSpinner from "./LoadingSpinner.tsx"
import SearchBar from "./SearchBar.tsx"
import SortControls from "./SortControls.tsx"
import StatBadge from "./StatBadge.tsx"
import StudentCard from "./StudentCard.tsx"
import { studentArr } from "./students.ts"
import type { studentObj } from "./students.ts"

export default function Home() {

    let [students, setStudents] = useState<studentObj[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<string>("default")
    let [favorites, setFavorites] = useState<string[]>([])

    // simulated api call: the data comes after 1.5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentArr)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    const text = query.trim().toLowerCase()

    const shownStudents = students.filter((s) =>
        s.name.toLowerCase().includes(text) || s.major.toLowerCase().includes(text)
    )

    if (sortBy === "name") {
        shownStudents.sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === "gpa") {
        shownStudents.sort((a, b) => b.gpa - a.gpa)
    }

    const count = shownStudents.length

    // browser tab title, updated when the number of shown students changes
    useEffect(() => {
        if (loading) {
            document.title = "Dashboard — Loading"
        } else {
            document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`
        }
    }, [count, loading])

    function toggleFavorite(id: string) {
        if (favorites.includes(id)) {
            setFavorites(favorites.filter((f) => f !== id))
        } else {
            setFavorites([...favorites, id])
        }
    }

    let total = 0
    students.forEach((s) => { total = total + s.gpa })
    const average = students.length > 0 ? (total / students.length).toFixed(2) : "–"

    const deansList = students.filter((s) => s.gpa >= 3.75)

    return (
        <div className="page">
            <DashboardHeader
                title="Student Dashboard"
                tagline="Find a student and mark your favorites."
                favoriteCount={favorites.length}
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

                            <div className="tools">
                                <SearchBar query={query} onSearch={setQuery}></SearchBar>
                                <SortControls sortBy={sortBy} onSort={setSortBy}></SortControls>
                            </div>

                            <p className="resultText" role="status">
                                Showing {count} of {students.length} students
                                {text !== "" && <> for “{query.trim()}”</>}
                            </p>

                            <div className="studentGrid">
                                {
                                    shownStudents.map((s) => (
                                        <StudentCard
                                            key={s.id}
                                            id={s.id}
                                            name={s.name}
                                            avatar={s.avatar}
                                            major={s.major}
                                            gpa={s.gpa}
                                            courses={s.courses}
                                            startFavorite={favorites.includes(s.id)}
                                            onToggleFavorite={toggleFavorite}
                                        ></StudentCard>
                                    ))
                                }
                            </div>

                            {
                                (count === 0) && (
                                    <div className="empty">
                                        <h3>No student found</h3>
                                        <p>Check the spelling, or try a shorter word like “data”.</p>
                                        <button className="button" onClick={() => setQuery("")}>Show all students</button>
                                    </div>
                                )
                            }
                        </main>
                    </>
                )
            }
        </div>
    )
}
