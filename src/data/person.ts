// Single source of truth for the identity triple (name, role, location) and
// related entity data. Consumed by Seo.astro, JsonLd.astro, llms.txt, the CV
// page, and the hero — so it can never drift between surfaces
// (llm-discoverability spec: "Consistent entity representation").

export const person = {
  name: 'Juan Pablo Tobar Muñoz',
  alternateName: 'barto',
  email: 'juanpablococtm@gmail.com',
  location: {
    city: 'Medellín',
    country: 'CO',
    countryName: { es: 'Colombia', en: 'Colombia' },
  },
  role: {
    es: 'Ingeniero de Sistemas — Full Stack & Data Engineer',
    en: 'Systems Engineer — Full Stack & Data Engineer',
  },
  jobTitle: {
    es: 'Ingeniero de Sistemas',
    en: 'Systems Engineer',
  },
  knowsAbout: [
    'Python',
    'SQL',
    'PySpark',
    'Apache Airflow',
    'ETL',
    'React',
    'Next.js',
    'FastAPI',
    'Retrieval-Augmented Generation',
    'Google Vertex AI',
    'AWS S3',
    'PostgreSQL',
  ],
  sameAs: ['https://github.com/BARTO23', 'https://www.linkedin.com/in/juantobar/'],
  worksFor: {
    name: 'Globant',
    url: 'https://www.globant.com',
  },
} as const;
