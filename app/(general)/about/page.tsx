import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "About Page",
    description: "Acerca de marco",
    keywords: ["Software", "Desarrollo", "Programacion", "Marco"],
}
export default function AboutPage() {
    return (
        <>
            <span className="text-7xl">About Page</span>
        </>
    );
}