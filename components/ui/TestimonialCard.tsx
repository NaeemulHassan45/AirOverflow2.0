interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-text">&quot;{quote}&quot;</div>
      <div className="testimonial-author">{author}</div>
      <div className="testimonial-role">{role}</div>
    </div>
  );
}
