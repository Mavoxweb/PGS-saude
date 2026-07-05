import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faClock,
  faCalendar,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons'
import SEO from '@components/ui/SEO'
import CtaSection from '@components/sections/CtaSection'
import { BLOG_POSTS } from '@data/siteData'

const categoryColors = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  gold: 'bg-amber-50 text-amber-700 border-amber-200',
}

// Placeholder article body (would come from CMS in production)
function ArticleBody({ post }) {
  return (
    <div className="prose prose-lg max-w-none text-[var(--color-text-muted)]" style={{ lineHeight: 1.8 }}>
      <p className="text-xl text-[var(--color-text-muted)] leading-relaxed mb-6 font-medium">
        {post.excerpt}
      </p>

      <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mt-8 mb-4">
        Por que este tema é crítico para gestores municipais?
      </h2>
      <p className="mb-4">
        A gestão eficiente dos sistemas de saúde pública é um dos maiores desafios enfrentados pelos
        municípios brasileiros. Com prazos cada vez mais rígidos e exigências do Ministério da Saúde
        em constante evolução, a capacitação técnica e o suporte especializado se tornam
        indispensáveis.
      </p>
      <p className="mb-4">
        Municípios que não mantêm seus sistemas atualizados e suas equipes treinadas correm o risco
        de perder repasses federais importantes, comprometendo a qualidade do atendimento à
        população.
      </p>

      <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mt-8 mb-4">
        Principais pontos de atenção
      </h2>
      <ul className="space-y-2 mb-6 list-none pl-0">
        {[
          'Manter os cadastros e registros sempre atualizados nos sistemas federais',
          'Monitorar os indicadores do Previne Brasil continuamente',
          'Garantir a prestação de contas nos prazos estabelecidos pelo MS',
          'Investir na capacitação contínua das equipes técnicas',
          'Realizar auditorias preventivas para identificar inconsistências',
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
              {i + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mt-8 mb-4">
        Como a PGS Assessoria pode ajudar?
      </h2>
      <p className="mb-4">
        A PGS Assessoria atua como parceira técnica das Secretarias Municipais de Saúde, oferecendo
        suporte especializado em todos os aspectos da gestão do SUS. Nossa equipe de especialistas
        tem experiência acumulada com mais de 30 municípios atendidos no Ceará.
      </p>
      <p className="mb-4">
        Fornecemos diagnóstico completo da situação atual do município, planejamento de ações
        corretivas e acompanhamento contínuo para garantir que todas as obrigações sejam cumpridas
        dentro dos prazos estabelecidos.
      </p>

      <div className="bg-[var(--color-gray-light)] border-l-4 border-[var(--color-primary-premium)] p-5 rounded-r-xl my-8">
        <p className="font-bold text-[var(--color-primary-dark)] mb-1">💡 Dica Técnica PGS</p>
        <p className="text-sm">
          Realize reuniões mensais de acompanhamento com sua equipe técnica para revisar o status de
          todos os sistemas. A prevenção é sempre mais barata do que a correção emergencial.
        </p>
      </div>

      <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mt-8 mb-4">Conclusão</h2>
      <p className="mb-4">
        A gestão de saúde pública municipal exige dedicação, conhecimento técnico e suporte
        especializado. Contar com uma assessoria experiente pode fazer a diferença entre garantir os
        repasses federais e enfrentar bloqueios que comprometem o atendimento à população.
      </p>
      <p>
        Entre em contato com a PGS Assessoria e descubra como podemos ajudar seu município a
        alcançar a excelência na gestão da saúde pública.
      </p>
    </div>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        keywords={`${post.category}, gestão saúde pública, ${post.title}`}
      />

      {/* Article Header */}
      <section className="hero-gradient py-14 border-b border-[var(--color-border-sutil)]">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/blog" className="btn-ghost text-sm mb-6 inline-flex">
              <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
              Voltar ao Blog
            </Link>

            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span
                className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                  categoryColors[post.categoryColor] || categoryColors.blue
                }`}
              >
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-light)]">
                <FontAwesomeIcon icon={faCalendar} className="text-[10px]" />
                <time dateTime={post.dateISO}>{post.date}</time>
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-light)]">
                <FontAwesomeIcon icon={faClock} className="text-[10px]" />
                {post.readTime} de leitura
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-[var(--color-primary-dark)] leading-tight">
              {post.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-14">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <ArticleBody post={post} />
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title mb-8">Artigos Relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((relPost) => (
              <motion.div
                key={relPost.slug}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="card"
              >
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border mb-3 inline-block ${
                    categoryColors[relPost.categoryColor] || categoryColors.blue
                  }`}
                >
                  {relPost.category}
                </span>
                <h3 className="font-bold text-sm text-[var(--color-primary-dark)] leading-snug mb-3">
                  {relPost.title}
                </h3>
                <Link to={`/blog/${relPost.slug}`} className="btn-ghost text-xs">
                  Ler artigo
                  <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
