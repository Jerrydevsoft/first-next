import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing Page",
    description: "Acerca de los precios",
    keywords: ["Software", "Desarrollo", "Programacion", "Marco"],
}

export default function PricingPage() {
    return (
        <>
            <span className="text-7xl">Pricing Page</span>
        </>
    );
}