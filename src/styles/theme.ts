export const THEME = {
    colors: {
        background: "#050505",
        foreground: "#ffffff",
        modules: {
            boot: "#ffffff",
            infrastructure: "#4F46E5", // Indigo 600
            vectors: "#F97316", // Orange 500
            exploit: "#DC2626", // Red 600
            human: "#8B5CF6", // Violet 500
            protocols: "#10B981", // Emerald 500
            secure: "#F59E0B", // Amber 500
        },
        ui: {
            border: "rgba(255, 255, 255, 0.1)",
            borderHover: "rgba(255, 255, 255, 0.2)",
            glass: "rgba(5, 5, 5, 0.7)",
        }
    },
    fonts: {
        sans: '"Inter", sans-serif',
        mono: '"JetBrains Mono", monospace',
    },
    spacing: {
        section: "100vh",
        container: "max-w-7xl mx-auto px-6",
    }
} as const;
