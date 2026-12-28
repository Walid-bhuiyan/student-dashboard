import PropTypes from "prop-types"
import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import { StudentContext } from "./StudentContext.tsx"
import { studentArr } from "./students.ts"
import type { studentObj } from "./students.ts"

interface studentProviderProps {
    children: ReactNode
}

export default function StudentProvider({ children }: studentProviderProps) {

    let [students, setStudents] = useState<studentObj[]>([])
    let [favorites, setFavorites] = useState<string[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<string>("default")

    // simulated api call: the data comes after 1.5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            const savedStudents = localStorage.getItem("students")
            const savedFavorites = localStorage.getItem("favorites")

            setStudents(savedStudents ? JSON.parse(savedStudents) : studentArr)
            setFavorites(savedFavorites ? JSON.parse(savedFavorites) : [])
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    // save after every change, but not before the first load is finished
    useEffect(() => {
        if (!loading) {
            localStorage.setItem("students", JSON.stringify(students))
            localStorage.setItem("favorites", JSON.stringify(favorites))
        }
    }, [students, favorites, loading])

    function toggleFavorite(id: string) {
        if (favorites.includes(id)) {
            setFavorites(favorites.filter((f) => f !== id))
        } else {
            setFavorites([...favorites, id])
        }
    }

    // the new student goes first, and search and sort are reset, so the user can see it
    function addStudent(student: studentObj) {
        setStudents([student, ...students])
        setQuery("")
        setSortBy("default")
    }

    function removeStudent(id: string) {
        setStudents(students.filter((s) => s.id !== id))
        setFavorites(favorites.filter((f) => f !== id))
    }

    return (
        <StudentContext.Provider value={{
            students, loading, query, setQuery, sortBy, setSortBy,
            favorites, toggleFavorite, addStudent, removeStudent
        }}>
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node
}
