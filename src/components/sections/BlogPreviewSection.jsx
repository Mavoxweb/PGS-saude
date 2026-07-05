import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faClock } from '@fortawesome/free-solid-svg-icons'
import { BLOG_POSTS } from '@data/siteData'
import { useScrollReveal } from '@hooks/useScrollReveal'

const categoryColors = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  gold: 'bg-amber-50 text-amber-700 border-amber-200',
}

function BlogCard({ post, index, featured }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`card flex flex-col h-full group ${featured ? 'card-gold' : ''}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
            featured
              ? 'bg-white/10 text-[var(--color-gold)] border-[rgba(200,154,61,0.3)]'
              : categoryColors[post.categoryColor] || categoryColors.blue
          }`}
        >
          {post.category}
        </span>
        <div
          className={`flex items-center gap-1 text-xs ${
            featured ? 'text-white/60' : 'text-[var(--color-text-light)]'
          }`}
        >
          <FontAwesomeIcon icon={faClock} className="text-[10px]" />
          {post.readTime}
        </div>
      </div>

      <h3
        className={`font-bold text-base leading-snug mb-3 flex-1 ${
          featured ? 'text-white' : 'text-[var(--color-primary-dark)]'
        }`}
      >
        {post.title}
      </h3>

      <p
        className={`text-sm leading-relaxed mb-4 ${
          featured ? 'text-white/70' : 'text-[var(--color-text-muted)]'
        }`}
      >
        {post.excerpt}
      </p>

      <div
        className={`flex items-center justify-between pt-3 border-t ${
          featured ? 'border-white/15' : 'border-[var(--color-border-sutil)]'
        }`}
      >
        <time
          dateTime={post.dateISO}
          className={`text-xs ${featured ? 'text-white/50' : 'text-[var(--color-text-light)]'}`}
        >
          {post.date}
        </time>
        <Link
          to={`/blog/${post.slug}`}
          className={`btn-ghost text-sm font-semibold ${featured ? 'text-[var(--color-gold)]' : ''}`}
        >
          Ler artigo
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </div>
    </motion.article>
  )
}

export default function BlogPreviewSection() {
  const { ref, isInView } = useScrollReveal()
  const posts = BLOG_POSTS.slice(0, 3)

  return (
    <section className="section section-alt">
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="section-tag">Blog & Notícias</span>
            <h2 className="section-title mt-2">Conteúdo Técnico para Gestores de Saúde</h2>
          </div>
          <Link to="/blog" className="btn-ghost text-sm shrink-0">
            Ver todos os artigos
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <BlogCard
              key={post.slug}
              post={post}
              index={i}
              featured={post.featured && i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
