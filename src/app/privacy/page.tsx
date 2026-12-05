import type { Metadata } from "next";
import { PrivacyContent } from "@/components/privacy/PrivacyContent";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Privacy Policy (Draft)",
    description:
        "Draft privacy policy for the Passcodes Android password manager, mirrored from the official Passcodes repository. Not yet effective.",
    openGraph: {
        title: "Privacy Policy (Draft) | Passcodes",
        description:
            "Draft privacy policy for the Passcodes Android password manager, mirrored from the official Passcodes repository. Not yet effective.",
        url: `${SITE_META.url}/privacy/`,
        siteName: "Passcodes",
        type: "website",
    },
};

export default function PrivacyPage() {
    return <PrivacyContent />;
}
