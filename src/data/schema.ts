import { SITE_URL, site } from "./site";

const home = `${SITE_URL}/`;
const personId = `${home}#person`;
const websiteId = `${home}#website`;

// "Arjun Krishnan" is a common name. WebSite names this site in results; the
// Person details and sameAs links tell Google which Arjun Krishnan it's about.
export function structuredData(modified: Date) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: home,
        name: site.name,
        alternateName: site.shortName,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${home}#profile`,
        url: home,
        name: site.title,
        isPartOf: { "@id": websiteId },
        dateCreated: "2026-07-03T19:09:00+05:30",
        dateModified: modified.toISOString(),
        mainEntity: {
          "@type": "Person",
          "@id": personId,
          name: site.name,
          alternateName: [site.shortName, "Arjunx156"],
          url: home,
          image: `${SITE_URL}/og.png`,
          description: site.description,
          jobTitle: "AI engineer and researcher",
          affiliation: { "@type": "CollegeOrUniversity", name: "Amrita Vishwa Vidyapeetham" },
          address: { "@type": "PostalAddress", addressLocality: "Faridabad", addressCountry: "IN" },
          knowsAbout: [
            "Artificial intelligence",
            "Voice agents",
            "Retrieval-augmented generation",
            "Deep learning",
            "Model evaluation",
            "Cryptography",
            "Network security",
          ],
          sameAs: [site.links.github, site.links.linkedin, site.links.fide],
        },
      },
    ] as const,
  };
}
