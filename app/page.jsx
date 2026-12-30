import { PAGE_KEYWORDS } from "@/lib/seo-keywords"
import HomeClient from "./HomeClient";

export const metadata = {
    title: "Garuda Tours & Travels – Chennai to Tirupati Tours",
    description:
        "Trusted Chennai to Tirupati & temple tour packages with VIP darshan, AC travel, doorstep pickup, and expert planning for a comfortable, spiritual journey.",
    keywords: PAGE_KEYWORDS["/"],
    alternates: {
        canonical: "/",
    },
};

export default function Page() {
    return <HomeClient />;
}
