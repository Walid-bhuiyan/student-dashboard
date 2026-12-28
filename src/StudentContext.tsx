import { createContext } from "react"
import type { studentObj } from "./students.ts"

type studentContextType = {
    students: studentObj[],
    loading: boolean,
    query: string,
    setQuery: (query: string) => void,
    sortBy: string,
    setSortBy: (sortBy: string) => void,
    favorites: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: studentObj) => void,
    removeStudent: (id: string) => void
}

export const StudentContext = createContext<studentContextType>({} as studentContextType)
