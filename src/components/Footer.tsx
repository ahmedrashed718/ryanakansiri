const currentYear = new Date().getFullYear()
const FOOTER_NAME = 'Abdelrahman Moawad'

export const Footer = () => {
  return (
    <footer className="footer" aria-label="Site footer">
      <p>© {currentYear} {FOOTER_NAME}. All rights reserved.</p>
    </footer>
  )
}


