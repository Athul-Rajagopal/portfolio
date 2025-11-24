import type { Config } from "tailwindcss";
// robust import for flattenColorPalette
const flattenColorPalette =
    // try ESM default or fallback to CJS export
    (require("tailwindcss/lib/util/flattenColorPalette")?.default ??
        require("tailwindcss/lib/util/flattenColorPalette"));

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                background: "#020617", // Deep Slate-950
                foreground: "#f8fafc", // Slate-50
                primary: {
                    DEFAULT: "#14b8a6", // Teal-500
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#1e293b", // Slate-800
                    foreground: "#ffffff",
                },
                accent: {
                    DEFAULT: "#0f172a", // Slate-900
                    foreground: "#14b8a6",
                },
                muted: {
                    DEFAULT: "#334155", // Slate-700
                    foreground: "#94a3b8", // Slate-400
                },
                border: "#1e293b", // Slate-800
                card: "#0f172a", // Slate-900
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                heading: ["var(--font-outfit)", "sans-serif"],
                mono: ["var(--font-roboto-mono)", "monospace"],
            },
            animation: {
                "meteor-effect": "meteor 5s linear infinite",
                shimmer: "shimmer 2s linear infinite",
            },
            keyframes: {
                meteor: {
                    "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
                    "70%": { opacity: "1" },
                    "100%": {
                        transform: "rotate(215deg) translateX(-500px)",
                        opacity: "0",
                    },
                },
                shimmer: {
                    from: {
                        backgroundPosition: "0 0",
                    },
                    to: {
                        backgroundPosition: "-200% 0",
                    },
                },
            },
        },
    },
    plugins: [addVariablesForColors],
};

// create safe css variable names like --color-primary-400 or --color-background
function addVariablesForColors({ addBase, theme }: any) {
    const allColors = flattenColorPalette(theme("colors") || {});
    const newVars: Record<string, string> = {};

    Object.entries(allColors).forEach(([key, val]) => {
        // normalize: "primary" | "primary-500" | "background"
        const safeKey = `--color-${key.replace(/\./g, "-")}`;
        // values may be objects or strings; flattenColorPalette returns strings
        newVars[safeKey] = String(val);
    });

    addBase({
        ":root": newVars,
    });
}

export default config;
