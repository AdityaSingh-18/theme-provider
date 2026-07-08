import { useTheme } from "../context/ThemeProvider";

export const Home = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200 font-sans">
            <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-950/50 backdrop-blur-md sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                        Theme Switch
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() =>
                                setTheme(theme === "dark" ? "light" : "dark")
                            }
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center"
                            aria-label="Toggle theme"
                        >
                            <span className="material-symbols-outlined">
                                {theme === "dark" ? "light_mode" : "dark_mode"}
                            </span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                            <span className="material-symbols-outlined text-sm">
                                person
                            </span>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4">
                <div className="max-w-5xl mx-auto my-12 text-center">
                    <h1 className="text-5xl text-center font-extrabold tracking-tight mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                        React Theme Provider
                    </h1>
                    <p className="text-gray-600 text-center dark:text-gray-300 text-xl leading-relaxed mb-8">
                        A lightweight, persistent, and highly customizable dark
                        mode toggle built for React and Tailwind CSS. Currently
                        shining in{" "}
                        <strong className="font-semibold text-purple-600 dark:text-purple-400 capitalize">
                            {theme}
                        </strong>{" "}
                        mode.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-purple-500/30 flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">
                                download
                            </span>
                            Get Started
                        </button>
                        <button className="px-6 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">
                                code
                            </span>
                            View Documentation
                        </button>
                    </div>
                </div>

                <section className="mb-20">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold mb-2">Theme Provider</h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Set up the ThemeProvider component that manages your theme state
                        </p>
                    </div>

                    <div className="max-w-3xl bg-gray-900 rounded-2xl p-6 shadow-xl overflow-auto border border-gray-800 h-[600px]">
                        <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="text-gray-400 text-sm ml-2 font-mono">
                                context/ThemeProvider.tsx
                            </span>
                        </div>
                        <pre className="text-gray-300 font-mono text-sm overflow-auto whitespace-pre custom-scrollbar">
                            <code>
{`import React, { 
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
}`}
                            </code>
                        </pre>
                    </div>
                </section>

                <section className="mb-20">
                    <div className="mb-8">          
                        <h2 className="text-3xl font-bold mb-2">Setup & Configuration</h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Configure Tailwind CSS and wrap your app with the provider
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl overflow-hidden border border-gray-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4 shrink-0">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="text-gray-400 text-sm ml-2 font-mono">
                                    index.css
                                </span>
                            </div>
                            <div className="mb-3">
                                <p className="text-xs text-gray-400 mb-2">{`Enables Tailwind's dark: utilities by checking
                                    for the .dark class on the <html> element.`}</p>
                            </div>
                            <pre className="text-gray-300 font-mono text-sm overflow-auto whitespace-pre flex-1 custom-scrollbar">
                                <code>
                                    {`@custom-variant dark (&:where(.dark, .dark *));`}
                                </code>
                            </pre>
                        </div>

                        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl overflow-hidden border border-gray-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4 shrink-0">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="text-gray-400 text-sm ml-2 font-mono">
                                    main.tsx
                                </span>
                            </div>
                            <div className="mb-3">
                                <p className="text-xs text-gray-400 mb-2">Wrap your app with ThemeProvider</p>
                            </div>
                            <pre className="text-gray-300 font-mono text-sm overflow-auto whitespace-pre flex-1 custom-scrollbar">
                                <code>
{`import { ThemeProvider } from "./context/ThemeProvider"
import { Home } from "./page/Home"

export const App = () => {
    return (
        <ThemeProvider>
            <Home />
        </ThemeProvider>
    )
}`}
                                </code>
                            </pre>
                        </div>
                    </div>
                </section>

                <section className="mb-20">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold mb-2">Usage Examples</h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Use the theme state in your components
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl overflow-hidden border border-gray-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4 shrink-0">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="text-gray-400 text-sm ml-2 font-mono">
                                    Toggle Button
                                </span>
                            </div>
                            <div className="mb-3">
                                <p className="text-xs text-gray-400 mb-2">Access and change theme</p>
                            </div>
                            <pre className="text-gray-300 font-mono text-sm overflow-auto whitespace-pre flex-1 custom-scrollbar">
                                <code>
{`import { useTheme } from "../context/ThemeProvider";

export const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();

    return (
        <button
            onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
            }
            className="p-2 rounded-full"
        >
            {theme === "dark" ? "☀️" : "🌙"}
        </button>
    );
}`}
                                </code>
                            </pre>
                        </div>

                        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl overflow-hidden border border-gray-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4 shrink-0">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="text-gray-400 text-sm ml-2 font-mono">
                                    Responsive Styles
                                </span>
                            </div>
                            <div className="mb-3">
                                <p className="text-xs text-gray-400 mb-2">Use dark: prefix in Tailwind</p>
                            </div>
                            <pre className="text-gray-300 font-mono text-sm overflow-auto whitespace-pre flex-1 custom-scrollbar">
                                <code>
{`<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
    <h1 className="text-gray-800 dark:text-gray-100">
        Heading
    </h1>
    <p className="text-gray-600 dark:text-gray-300">
        Paragraph text
    </p>
</div>`}
                                </code>
                            </pre>
                        </div>
                    </div>
                </section>

                <section className="pb-12">
                    <h2 className="text-3xl font-bold mb-8">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm transition-colors duration-200">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">
                                    save
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                Local Storage Persistence
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                User preferences are automatically saved to
                                localStorage, ensuring that their chosen theme
                                persists across sessions and page reloads without
                                flashing.
                            </p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm transition-colors duration-200">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">
                                    share
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                React Context API
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                Built on React's native Context API. Simply use the{" "}
                                <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-pink-600 dark:text-pink-400">
                                    useTheme()
                                </code>{" "}
                                hook anywhere in your application to read or update
                                the current theme state.
                            </p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm transition-colors duration-200">
                            <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined">
                                    palette
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                Tailwind CSS Integration
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                Works seamlessly with Tailwind's dark mode feature.
                                The provider automatically toggles the{" "}
                                <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-pink-600 dark:text-pink-400">
                                    dark
                                </code>{" "}
                                class on the HTML root element.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}