import SEO from '@components/ui/SEO'
import HeroSection from '@components/sections/HeroSection'
import StatsSection from '@components/sections/StatsSection'
import ServicesSection from '@components/sections/ServicesSection'
import TestimonialsSection from '@components/sections/TestimonialsSection'
import BlogPreviewSection from '@components/sections/BlogPreviewSection'
import CtaSection from '@components/sections/CtaSection'

// JSON-LD Schema for the Homepage
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'PGS Assessoria',
  alternateName: 'PGS Planejamento, Gestão e Consultoria em Saúde',
  description:
    'Especializada em Planejamento, Gestão e Consultoria para Saúde Pública Municipal no estado do Ceará e em todo o Brasil.',
  url: 'https://pgsassessoria.com.br/',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Santos Dumont, 2626 - Edifício Plaza Tower',
    addressLocality: 'Fortaleza',
    addressRegion: 'CE',
    postalCode: '60150-162',
    addressCountry: 'BR',
  },
  telephone: '+5585999999999',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Ceará' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  priceRange: '$$',
}

export default function HomePage() {
  return (
    <>
      <SEO
        title="Consultoria em Saúde Pública Ceará"
        description="Planejamento, Gestão e Consultoria em Saúde Pública Municipal no Ceará. Implantação e-SUS PEC, DIGISUS, CNES, SIOPS, auditoria e capacitação para municípios."
        canonical="/"
      />

      {/* JSON-LD Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <CtaSection />
    </>
  )
}
