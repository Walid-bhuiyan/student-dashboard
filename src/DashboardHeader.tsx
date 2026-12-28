import PropTypes from "prop-types"
import { useContext } from "react"
import { ThemeContext } from "./ThemeContext.tsx"

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: dashboardHeaderProps) {

    const { theme, toggleTheme } = useContext(ThemeContext)

    return (
        <header className="header">
            <div className="headerText">
                <h1>{title}</h1>
                <p className="tagline">{tagline}</p>

                <nav>
                    <a href="#summary">Summary</a>
                    <a href="#students">Student list</a>
                    <button className="themeButton" onClick={toggleTheme}>
                        {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    </button>
                    <span className="favoriteCount">Favorites: {favoriteCount}</span>
                </nav>
            </div>

            <img className="campusPhoto" src="/photos/campus.jpg" alt=""></img>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}
