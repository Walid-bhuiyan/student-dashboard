import PropTypes from "prop-types"
import { useContext, useState } from "react"
import CourseTag from "./CourseTag.tsx"
import StatBadge from "./StatBadge.tsx"
import { StudentContext } from "./StudentContext.tsx"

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

    const { favorites, toggleFavorite, removeStudent } = useContext(StudentContext)
    let [asking, setAsking] = useState<boolean>(false)

    const isFavorite = favorites.includes(id)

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

            {
                (asking) ? (
                    <div className="confirm" role="alert">
                        <p>Remove {name} from the list?</p>
                        <button className="button danger" onClick={() => removeStudent(id)}>Yes, remove</button>
                        <button className="button" autoFocus onClick={() => setAsking(false)}>No, keep</button>
                    </div>
                ) : (
                    <div className="actions">
                        <button
                            className={isFavorite ? "button favorite on" : "button favorite"}
                            aria-pressed={isFavorite}
                            aria-label={isFavorite ? `Favorite: ${name}` : `Add to favorites: ${name}`}
                            onClick={() => toggleFavorite(id)}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"></path>
                            </svg>
                            {isFavorite ? "Favorite" : "Add to favorites"}
                        </button>
                        <button className="button quiet" aria-label={`Remove: ${name}`} onClick={() => setAsking(true)}>
                            Remove
                        </button>
                    </div>
                )
            }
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
