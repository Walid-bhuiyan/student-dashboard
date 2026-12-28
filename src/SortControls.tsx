import PropTypes from "prop-types"

interface sortControlsProps {
    sortBy: string,
    onSort: (sortBy: string) => void
}

type sortOption = {
    value: string,
    text: string
}

const options: sortOption[] = [
    { value: "default", text: "Default" },
    { value: "name", text: "Name (A–Z)" },
    { value: "gpa", text: "Highest GPA" }
]

export default function SortControls({ sortBy, onSort }: sortControlsProps) {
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
                            onClick={() => onSort(o.value)}
                        >
                            {o.text}
                        </button>
                    ))
                }
            </div>
        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.string.isRequired,
    onSort: PropTypes.func.isRequired
}
