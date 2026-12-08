import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service, onOpen }) {
  return (
    <motion.article
      className="service-card"
      role="button"
      tabIndex={0}
      aria-label={`Learn more about ${service.title}`}
      onClick={() => onOpen(service)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(service)
        }
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <div className="service-image-wrap">
        <img src={service.image} alt="" loading="lazy" />
        <span className="service-accent">{service.accent}</span>
      </div>
      <div className="service-copy">
        <h3>{service.title}</h3>
        <span className="text-link" aria-hidden="true">
          Learn more <ArrowRight size={16} />
        </span>
      </div>
    </motion.article>
  )
}
