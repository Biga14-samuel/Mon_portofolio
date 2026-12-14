'use client';

import { MessageSquarePlus } from 'lucide-react';

export interface TestimonialItem {
  id: number | string;
  client_name: string;
  client_company?: string;
  linkedin_url?: string;
  content: string;
  is_visible?: boolean;
}

export function TestimonialSection({
  testimonials,
  loading,
  title,
  emptyText,
  leaveText,
  onAddTestimonial,
}: {
  testimonials: TestimonialItem[];
  loading: boolean;
  title: string;
  emptyText: string;
  leaveText: string;
  onAddTestimonial: () => void;
}) {
  const shouldMarquee = testimonials.length > 3;
  const displayList = shouldMarquee ? [...testimonials, ...testimonials] : testimonials;

  return (
    <section
      id="temoignages"
      className="content-section testimonials-section"
      aria-labelledby="testimonials-title"
    >
      <div className="section-heading">
        <h2 id="testimonials-title">{title}</h2>
      </div>

      {loading ? (
        <div className="carousel-container">
          <div className="testimonials-carousel">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="skeleton-card"
                style={{ flex: '0 0 340px', minWidth: 300, height: 180 }}
              />
            ))}
          </div>
        </div>
      ) : testimonials.length === 0 ? (
        <div className="empty-state-card" style={{ margin: '0 2rem' }}>
          <MessageSquarePlus className="empty-icon" size={48} />
          <p>{emptyText}</p>
        </div>
      ) : (
        <div className={`carousel-container ${shouldMarquee ? 'is-marquee' : ''}`}>
          <div className={`testimonials-carousel ${shouldMarquee ? 'marquee-track' : ''}`}>
            {displayList.map((item, idx) => (
              <article key={`${item.id}-${idx}`} className="testimonial-card">
                <div className="testimonial-content">
                  <p>« {item.content} »</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-info">
                    <div className="author-header">
                      <strong className="author-name">{item.client_name}</strong>
                      {item.linkedin_url && (
                        <a
                          href={item.linkedin_url}
                          target="_blank"
                          rel="noreferrer"
                          title="Profil LinkedIn"
                          className="linkedin-link"
                        >
                          in
                        </a>
                      )}
                    </div>
                    {item.client_company && (
                      <span className="author-role">{item.client_company}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="testimonials-actions" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button className="button secondary" type="button" onClick={onAddTestimonial}>
          {leaveText}
        </button>
      </div>
    </section>
  );
}
