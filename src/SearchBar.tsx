import { useContext } from "react"
import { StudentContext } from "./StudentContext.tsx"

export default function SearchBar() {

    const { query, setQuery } = useContext(StudentContext)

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
                    onChange={(e) => setQuery(e.target.value)}
                ></input>
                {
                    query !== "" && (
                        <button className="clearButton" onClick={() => setQuery("")}>Clear</button>
                    )
                }
            </div>
        </div>
    )
}
