import { ArrowRight } from 'lucide-react'
import './GoogleReviewsActions.css'

const placeId = 'ChIJ89AvlWCFXjkREDKN9GBPZW4'
const writeReviewUrl = `https://search.google.com/local/writereview?placeid=${placeId}`
const reviewsPageUrl = `https://search.google.com/local/reviews?placeid=${placeId}`

export default function GoogleReviewsActions() {
  return (
    <div className="google-reviews">
      <div className="reviews-actions">
        <a
          className="review-link-button review-link-secondary"
          href={reviewsPageUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View All Reviews <ArrowRight size={16} />
        </a>
        <a
          className="review-link-button review-link-primary"
          href={writeReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Write a Google Review <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}
