import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // We can map our CSS variables here if we want to use them like text-primary
                // But we are sticking to mixing utility classes and custom logic.
            }
        },
    },
    plugins: [],
};
export default config;
