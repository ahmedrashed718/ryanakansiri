import './App.css'
import { Layout } from './components/Layout'
import { HeroSection } from './sections/HeroSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { SkillsSection } from './sections/SkillsSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { EducationSection } from './sections/EducationSection'
import { LanguagesSection } from './sections/LanguagesSection'
import { CertificationsSection } from './sections/CertificationsSection'
import { ContactSection } from './sections/ContactSection'

function App() {
  return (
    <Layout>
      <HeroSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <LanguagesSection />
      <CertificationsSection />
      <ContactSection />
    </Layout>
  )
}

export default App
