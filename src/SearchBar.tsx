import PropTypes from "prop-types"

interface searchBarProps {
    query: string,
    onSearch: (query: string) => void
}

export default function SearchBar({ query, onSearch }: searchBarProps) {
    return (
        <div className="searchBar">
            <label htmlFor="search">Find a student</label>
            <div className="searchBox">
                <input
                    id="search"
                    type="text"
                    autoComplete="off"
                    placeholder="Type a name or major"
                    value={query}
                    onChange={(e) => onSearch(e.target.value)}
                ></input>
                {
                    query !== "" && (
                        <button className="clearButton" onClick={() => onSearch("")}>Clear</button>
                    )
                }
            </div>
        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onSearch: PropTypes.func.isRequired
}
