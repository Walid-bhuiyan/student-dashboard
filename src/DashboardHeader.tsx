import PropTypes from "prop-types"

interface dashboardHeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: dashboardHeaderProps) {
    return (
        <header className="header">
            <div className="headerText">
                <h1>{title}</h1>
                <p className="tagline">{tagline}</p>

                <nav>
                    <a href="#summary">Summary</a>
                    <a href="#students">Student list</a>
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
