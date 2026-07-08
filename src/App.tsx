import { ThemeProvider } from "./context/ThemeProvider"
import { Home } from "./pages/Home"

export const App = () => {
    return (
        <ThemeProvider>
            <Home />
        </ThemeProvider>
    )
}
