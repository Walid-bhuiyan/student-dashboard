import PropTypes from "prop-types"
import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import { ThemeContext } from "./ThemeContext.tsx"

interface themeProviderProps {
    children: ReactNode
}

export default function ThemeProvider({ children }: themeProviderProps) {

    let [theme, setTheme] = useState<string>(localStorage.getItem("theme") || "light")

    // index.css reads data-theme and changes every color
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
        localStorage.setItem("theme", theme)
    }, [theme])

    function toggleTheme() {
        if (theme === "light") {
            setTheme("dark")
        } else {
            setTheme("light")
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node
}
