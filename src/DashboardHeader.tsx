import PropTypes from "prop-types"
import { useContext } from "react"
import { StudentContext } from "./StudentContext.tsx"
import { ThemeContext } from "./ThemeContext.tsx"

interface dashboardHeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: dashboardHeaderProps) {

    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favorites } = useContext(StudentContext)

    return (
        <header className="header">
            <div className="headerText">
                <h1>{title}</h1>
                <p className="tagline">{tagline}</p>

                <nav>
                    <a href="#summary">Summary</a>
                    <a href="#add">Add a student</a>
                    <a href="#students">Student list</a>
                    <button className="themeButton" onClick={toggleTheme}>
                        {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    </button>
                    <span className="favoriteCount">Favorites: {favorites.length}</span>
                </nav>
            </div>

            <img className="campusPhoto" src="/photos/campus.jpg" alt=""></img>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}
