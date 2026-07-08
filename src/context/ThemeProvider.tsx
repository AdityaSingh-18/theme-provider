import React, { 
    createContext, 
    useContext, 
    useEffect, 
    useState 
} from "react";

export type ThemeMode = "light" | "dark";

type ThemeContextType = {
    theme: ThemeMode;
    setTheme: (theme: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({children}: {children: React.ReactNode}) => {
    const [theme, setTheme] = useState<ThemeMode>(() => {
        const saved = localStorage.getItem("theme-preference") as ThemeMode;
        return saved || "light"; 
    });

    useEffect(() => {
        const root = window.document.documentElement;

        function applyTheme(targetTheme: "light" | "dark") {
            if (targetTheme === "dark")    root.classList.add("dark");
            else    root.classList.remove("dark");
        }

        applyTheme(theme);
        localStorage.setItem("theme-preference", theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
