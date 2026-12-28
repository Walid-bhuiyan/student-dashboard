import { createContext } from "react"

type themeContextType = {
    theme: string,
    toggleTheme: () => void
}

export const ThemeContext = createContext<themeContextType>({} as themeContextType)
