import PropTypes from "prop-types"
import CourseTag from "./CourseTag.tsx"
import StatBadge from "./StatBadge.tsx"

interface studentCardProps {
    id: string,
    name: string,
    avatar: string,
    major: string,
    gpa: number,
    courses: string[]
}

// the real color values are in index.css
const tagColors: string[] = ["var(--tag-1)", "var(--tag-2)", "var(--tag-3)", "var(--tag-4)"]

// the same course name always gets the same color
function getColor(courseName: string) {
    const number = courseName.charCodeAt(0) + courseName.length
    return tagColors[number % tagColors.length]
}

export default function StudentCard({ id, name, avatar, major, gpa, courses }: studentCardProps) {

    return (
        <article className="studentCard">
            <div className="cardTop">
                <img className="photo" src={avatar} alt=""></img>

                <div className="info">
                    <h3>{name}</h3>
                    <p className="studentId">ID {id}</p>
                    <p>{major}</p>
                </div>
            </div>

            <div className="cardStats">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Courses" value={courses.length}></StatBadge>
                {
                    gpa >= 3.75 && <span className="deansList">Dean's List</span>
                }
            </div>

            <div className="tags">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c} color={getColor(c)}></CourseTag>
                    ))
                }
            </div>
        </article>
    )
}

StudentCard.propTypes = {
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    major: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired
}
