import { PAGE_KEYWORDS } from "@/lib/seo-keywords"
import AboutClient from "./AboutClient";

export const metadata = {
    title: "Garuda Tours & Travels – About Our Temple Journeys",
    description:
        "Learn about Garuda Tours & Travels, specialists in Chennai to Tirupati & South India temple tour packages with expert planning, safety, and devotion for every trip.",
    keywords: PAGE_KEYWORDS["/about"],
    alternates: {
        canonical: "/about",
    },
};

export default function Page() {
    return <AboutClient />;
}
