import PropTypes from "prop-types"
import StatBadge from "./StatBadge.tsx"
import type { studentObj } from "./students.ts"

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    students: studentObj[]
}

export default function DashboardHeader({ title, tagline, students }: dashboardHeaderProps) {

    let total = 0
    students.forEach((s) => { total = total + s.gpa })
    const average = students.length > 0 ? (total / students.length).toFixed(2) : "–"

    return (
        <header className="header">
            <div className="headerText">
                <nav>
                    <a href="#students">Student list</a>
                </nav>

                <h1>{title}</h1>
                <p className="tagline">{tagline}</p>

                <div className="headerStats">
                    <StatBadge label="Students" value={students.length}></StatBadge>
                    <StatBadge label="Average GPA" value={average}></StatBadge>
                </div>
            </div>

            <div className="classPhoto">
                <img src="/photos/campus.jpg" alt=""></img>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    students: PropTypes.array.isRequired
}
