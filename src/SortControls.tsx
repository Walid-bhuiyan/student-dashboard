import { useContext } from "react"
import { StudentContext } from "./StudentContext.tsx"

type sortOption = {
    value: string,
    text: string
}

const options: sortOption[] = [
    { value: "default", text: "Default" },
    { value: "name", text: "Name (A–Z)" },
    { value: "gpa", text: "Highest GPA" }
]

export default function SortControls() {

    const { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="sortControls" role="group" aria-labelledby="sortLabel">
            <span id="sortLabel" className="label">Sort by</span>
            <div className="sortButtons">
                {
                    options.map((o) => (
                        <button
                            key={o.value}
                            className={sortBy === o.value ? "sortButton on" : "sortButton"}
                            aria-pressed={sortBy === o.value}
                            onClick={() => setSortBy(o.value)}
                        >
                            {o.text}
                        </button>
                    ))
                }
            </div>
        </div>
    )
}
