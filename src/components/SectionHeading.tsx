type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  id?: string
}

export const SectionHeading = ({ eyebrow, title, description, id }: SectionHeadingProps) => {
  return (
    <header className="section-heading">
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  )
}


