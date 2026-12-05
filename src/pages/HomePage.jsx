import { useEffect, useState } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import {
  AboutSection,
  ContactSection,
  FaqSection,
  FloatingActions,
  Footer,
  HeroSection,
  Navbar,
  PricingSection,
  ProcessSection,
  ProjectModal,
  ProjectsSection,
  ServicesSection,
} from '../components'
import {
  useActiveSection,
  useAuth,
  useContactForm,
  useScrollProgress,
  useTheme,
} from '../hooks'
import { trackEvent } from '../config/firebase'

export default function HomePage({ onNavigate }) {
  useTheme()
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeSection, setActiveSection] = useActiveSection('home')
  const { progress, showScrollTop } = useScrollProgress(420)
  const {
    form,
    sending,
    sendStatus,
    errorMessage,
    updateField,
    selectInquiryPreset,
    submitForm,
  } = useContactForm(user)

  useEffect(() => {
    trackEvent('page_view', { url: window.location.href })
  }, [])

  const handleCloseProjectModal = (project) => {
    setSelectedProject(null)
    if (project?.name) {
      trackEvent('project_modal_close', { project: project.name })
    }
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="site-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <Navbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          scrollProgress={progress}
          user={user}
          onLogout={logout}
          onNavigate={onNavigate}
        />

        <main>
          <HeroSection />
          <ServicesSection onSelectService={selectInquiryPreset} />
          <ProjectsSection onOpenProject={setSelectedProject} />
          <AboutSection />
          <ProcessSection />
          <PricingSection onSelectPlan={selectInquiryPreset} />
          <FaqSection />
          <ContactSection
            form={form}
            sending={sending}
            sendStatus={sendStatus}
            errorMessage={errorMessage}
            onFieldChange={updateField}
            onSubmit={submitForm}
          />
        </main>

        <Footer />
        <FloatingActions showScrollTop={showScrollTop} />

        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProjectModal}
          onRequestSimilar={selectInquiryPreset}
        />
      </div>
    </LazyMotion>
  )
}
