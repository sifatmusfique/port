import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AosInit from "@/components/AosInit";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import SmoothScroll from "@/components/SmoothScroll";
import AIAgent from "@/components/AIAgent";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600"], variable: "--font-mono" });

const canonicalDescription =
  "Sifat Musfique is a software developer and computer science researcher based in Bangladesh, studying Computer Science and Engineering (CSE) at Varendra University in Rajshahi. His work focuses on systems engineering, web infrastructure, and AI-driven technologies.";

export const metadata = {
  metadataBase: new URL('https://sifatmusfique.dev'),
  title: "Sifat Musfique - Official Website",
  description: canonicalDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Sifat Musfique - Official Website",
    description: canonicalDescription,
    url: 'https://sifatmusfique.dev',
    siteName: 'Sifat Musfique Official Website',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/photos/Sifat_Musfique.png',
        alt: 'Sifat Musfique',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Sifat Musfique - Official Website",
    description: canonicalDescription,
    images: ['/photos/Sifat_Musfique.png'],
  },
  icons: {
    icon: '/brain/metad.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://sifatmusfique.dev/#website",
        "url": "https://sifatmusfique.dev/",
        "name": "Sifat Musfique",
        "publisher": {
          "@id": "https://sifatmusfique.dev/#person"
        },
        "about": {
          "@id": "https://sifatmusfique.dev/#person"
        }
      },
      {
        "@type": "ProfilePage",
        "@id": "https://sifatmusfique.dev/#profilepage",
        "url": "https://sifatmusfique.dev/",
        "name": "Sifat Musfique - Official Website",
        "isPartOf": {
          "@id": "https://sifatmusfique.dev/#website"
        },
        "mainEntity": {
          "@id": "https://sifatmusfique.dev/#person"
        }
      },
      {
        "@type": "Person",
        "@id": "https://sifatmusfique.dev/#person",
        "name": "Sifat Musfique",
        "givenName": "Sifat",
        "familyName": "Musfique",
        "url": "https://sifatmusfique.dev/",
        "mainEntityOfPage": {
          "@id": "https://sifatmusfique.dev/#profilepage"
        },
        "jobTitle": "Software Developer and Researcher",
        "description": canonicalDescription,
        "image": {
          "@type": "ImageObject",
          "@id": "https://sifatmusfique.dev/#portrait",
          "url": "https://sifatmusfique.dev/photos/Sifat_Musfique.png",
          "contentUrl": "https://sifatmusfique.dev/photos/Sifat_Musfique.png",
          "caption": "Sifat Musfique"
        },
        "birthDate": "2005-06-12",
        "gender": "Male",
        "birthPlace": {
          "@type": "Place",
          "name": "Naogaon, Bangladesh",
          "sameAs": "https://www.wikidata.org/wiki/Q2094277"
        },
        "nationality": {
          "@type": "Country",
          "name": "Bangladesh",
          "sameAs": "https://www.wikidata.org/wiki/Q902"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Rajshahi, Bangladesh"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rajshahi",
          "postalCode": "6000",
          "addressCountry": "BD"
        },
        "email": "mailto:sifatmusfique@gmail.com",
        "affiliation": {
          "@type": "EducationalOrganization",
          "name": "Varendra University",
          "url": "https://vu.edu.bd/",
          "sameAs": "https://www.wikidata.org/wiki/Q16345900"
        },
        "alumniOf": [
          {
            "@type": "EducationalOrganization",
            "name": "Varendra University",
            "url": "https://vu.edu.bd/",
            "sameAs": "https://www.wikidata.org/wiki/Q16345900"
          },
          {
            "@type": "EducationalOrganization",
            "name": "Joypurhat Govt. College"
          },
          {
            "@type": "EducationalOrganization",
            "name": "R.B. Govt. High School, Joypurhat"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "FIDE - International Chess Federation",
            "url": "https://ratings.fide.com/profile/315105339"
          },
          {
            "@type": "EducationalOrganization",
            "name": "Varendra University Computer Club"
          }
        ],
        "identifier": [
          {
            "@type": "PropertyValue",
            "propertyID": "Wikidata",
            "value": "Q138683248"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "ORCID",
            "value": "0009-0009-6985-3080"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "ISNI",
            "value": "0000000530071472"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "VIAF",
            "value": "254179333186909721377"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "FIDE",
            "value": "315105339"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "OpenAlex",
            "value": "A5125657845"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "Semantic Scholar",
            "value": "2603854752"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "Loop",
            "value": "3413455"
          },
          {
            "@type": "PropertyValue",
            "propertyID": "IMDb",
            "value": "nm18221523"
          }
        ],
        "knowsAbout": [
          "Systems Engineering",
          "Rust",
          "C++",
          "TypeScript",
          "Kotlin",
          "React",
          "Next.js",
          "PHP",
          "Python",
          "Web Infrastructure",
          "Cloud Architecture",
          "AI-Driven Technologies",
          "Chess Strategy"
        ],
        "hasCredential": [
          {
            "@type": "EducationalOccupationalCredential",
            "name": "BSc in Computer Science and Engineering (Candidate)",
            "recognizedBy": {
              "@type": "EducationalOrganization",
              "name": "Varendra University"
            }
          },
          {
            "@type": "EducationalOccupationalCredential",
            "name": "Higher Secondary Certificate",
            "recognizedBy": {
              "@type": "EducationalOrganization",
              "name": "Joypurhat Govt. College"
            }
          },
          {
            "@type": "EducationalOccupationalCredential",
            "name": "Secondary School Certificate",
            "recognizedBy": {
              "@type": "EducationalOrganization",
              "name": "R.B. Govt. High School, Joypurhat"
            }
          }
        ],
        "sameAs": [
          "https://www.wikidata.org/wiki/Q138683248",
          "https://isni.org/isni/0000000530071472",
          "https://viaf.org/viaf/254179333186909721377",
          "https://orcid.org/0009-0009-6985-3080",
          "https://openalex.org/authors/A5125657845",
          "https://scholar.google.com/citations?user=LsO3KMsAAAAJ",
          "https://www.researchgate.net/profile/Sifat-Musfique",
          "https://www.webofscience.com/wos/author/record/PNI-3967-2026",
          "https://www.semanticscholar.org/author/Sifat-Musfique/2603854752",
          "https://loop.frontiersin.org/people/3413455/overview",
          "https://ratings.fide.com/profile/315105339",
          "https://www.imdb.com/name/nm18221523/",
          "https://www.crunchbase.com/person/sifat-musfique",
          "https://github.com/sifatmusfique",
          "https://www.linkedin.com/in/sifatmusfique-dev",
          "https://medium.com/@sifatmusfique",
          "https://dev.to/sifatmusfique",
          "https://hashnode.com/@sifatmusfique",
          "https://codeforces.com/profile/sifatmusfique",
          "https://stackoverflow.com/users/32314667/sifat-musfique",
          "https://hackernoon.com/u/sifatmusfique",
          "https://varendra.academia.edu/SifatMusfique",
          "https://www.instagram.com/sifat.musfique/",
          "https://www.facebook.com/sifatmusfique/"
        ]
      }
    ]
  };

  return (
    <html lang="en" className={`dark overflow-x-hidden ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden text-gray-200`}>
        <SmoothScroll />
        <BackgroundCanvas />
        <Navbar />
        <AosInit />
        <AIAgent />
        {children}
        <Footer />
      </body>
    </html>
  );
}
