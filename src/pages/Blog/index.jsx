import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faClock } from '@fortawesome/free-solid-svg-icons'
import SEO from '@components/ui/SEO'
import { BLOG_POSTS } from '@data/siteData'

const categoryColors = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  gold: 'bg-amber-50 text-amber-700 border-amber-200',
}

function BlogCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="card flex flex-col h-full group"
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
            categoryColors[post.categoryColor] || categoryColors.blue
          }`}
        >
          {post.category}
        </span>
        <div className="flex items-center gap-1 text-xs text-[var(--color-text-light)]">
          <FontAwesomeIcon icon={faClock} className="text-[10px]" />
          {post.readTime}
        </div>
      </div>

      <h2 className="font-bold text-base leading-snug mb-3 flex-1 text-[var(--color-primary-dark)] group-hover:text-[var(--color-primary-premium)] transition-colors">
        {post.title}
      </h2>

      <p className="text-sm leading-relaxed mb-4 text-[var(--color-text-muted)]">{post.excerpt}</p>

      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-sutil)]">
        <time dateTime={post.dateISO} className="text-xs text-[var(--color-text-light)]">
          {post.date}
        </time>
        <Link to={`/blog/${post.slug}`} className="btn-ghost text-sm font-semibold">
          Ler artigo
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </div>
    </motion.article>
  )
}

export default function BlogPage() {
  return (
    <>
      <SEO
        title="Blog & Notícias"
        description="Conteúdo técnico especializado em gestão de saúde pública municipal: SIOPS, e-SUS PEC, Previne Brasil, CNES, planejamento e auditoria."
        keywords="blog saúde pública, artigos gestão municipal, SIOPS, e-SUS PEC, Previne Brasil, planejamento municipal de saúde"
        canonical="/blog"
      />

      {/* Page Header */}
      <section className="hero-gradient py-16 border-b border-[var(--color-border-sutil)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-tag">Blog & Notícias</span>
            <h1 className="section-title mt-2 max-w-2xl">
              Conteúdo Técnico para Gestores de Saúde Pública
            </h1>
            <p className="section-subtitle mt-3">
              Artigos, guias e análises sobre sistemas do Ministério da Saúde, legislação,
              indicadores e boas práticas em gestão municipal de saúde.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, i) => (
              <BlogCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
