import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/sections/Hero'
import HowItWorks from '@/components/sections/HowItWorks'
import DocumentGuide from '@/components/sections/DocumentGuide'
import Services from '@/components/sections/Services'
import UploadDocuments from '@/components/sections/UploadDocuments'
import StatusChecker from '@/components/sections/StatusChecker'
import QuotationGenerator from '@/components/sections/QuotationGenerator'
import Requirements from '@/components/sections/Requirements'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <DocumentGuide />
        <Services />
        <UploadDocuments />
        <StatusChecker />
        <QuotationGenerator />
        <Requirements />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
