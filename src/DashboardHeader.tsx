import PropTypes from "prop-types"

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: dashboardHeaderProps) {
    return (
        <header className="header">
            <div className="headerText">
                <h1>{title}</h1>
                <p className="tagline">{tagline}</p>

                <nav>
                    <a href="#summary">Summary</a>
                    <a href="#students">Student list</a>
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
