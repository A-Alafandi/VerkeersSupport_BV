import { Helmet } from "react-helmet";

const SITE_URL = "https://www.verkeersupport.nl";
const SITE_NAME = "Verkeers Support B.V.";

type SEOProps = {
    title: string;
    description: string;
    path?: string;
    image?: string;
    type?: "website" | "article";
    jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function SEO({
    title,
    description,
    path = "/",
    image = `${SITE_URL}/og-image.png`,
    type = "website",
    jsonLd,
}: SEOProps) {
    const canonical = new URL(path, SITE_URL).toString();
    const schemaItems = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonical} />
            <meta name="author" content={SITE_NAME} />

            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="nl_NL" />
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="800" />
            <meta property="og:image:alt" content={title} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {schemaItems.map((item, index) => (
                <script key={index} type="application/ld+json">
                    {JSON.stringify(item)}
                </script>
            ))}
        </Helmet>
    );
}

export { SITE_NAME, SITE_URL };
