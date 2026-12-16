import CanxiolNavbar from '../components/CanxiolNavbar';
import CanxiolHero from '../components/CanxiolHero';
import CanxiolNoticeBar from '../components/CanxiolNoticeBar';
import CanxiolAnxietySection from '../components/CanxiolAnxietySection';
import CanxiolGettingHelpSection from '../components/CanxiolGettingHelpSection';
import CanxiolStatsSection from '../components/CanxiolStatsSection';
import AnxietyGlobalSection from '../components/anxiety/AnxietyGlobalSection';
import SeekUntreatedSection from '../components/anxiety/SeekUntreatedSection';
import CanxiolSmallStepSection from '../components/CanxiolSmallStepSection';
import CanxiolBlogSection from '../components/CanxiolBlogSection';
import CanxiolChoosePathSection from '../components/CanxiolChoosePathSection';
import AnxietyNotes from '../components/anxiety/AnxietyNotes';
import CanxiolFooter from '../components/CanxiolFooter';
import PsychiatristInquiryProvider from '../components/PsychiatristInquiryProvider';
import PortalHomeRedirect from '../components/auth/PortalHomeRedirect';

export default function Home() {
  return (
    <PsychiatristInquiryProvider>
      <main style={{ minHeight: '100vh', backgroundColor: '#FFFFFF' }}>
        {/* Logged-in pharmacists / psychiatrists go to their own home */}
        <PortalHomeRedirect />
        <CanxiolNavbar />
        <CanxiolHero />
        <CanxiolNoticeBar />
        <CanxiolAnxietySection />
        <CanxiolStatsSection />
        <CanxiolGettingHelpSection />
        <AnxietyGlobalSection
          className="cx-anx-global--home"
          animatedBg
          eyebrow={null}
          heading={<>A Global Perspective<br />on Anxiety</>}
          lead="Anxiety disorders are the most common mental health condition worldwide, affecting 359 million people in 2021."
        />
        <SeekUntreatedSection variant="home" />
        <CanxiolSmallStepSection />
        <CanxiolBlogSection />
        <CanxiolChoosePathSection />
        {/* Medical disclaimer and information sources (same block as the Anxiety pages) */}
        <section className="cx-anx-notes-section cx-anx-notes-section--home">
          <div className="container">
            <AnxietyNotes />
          </div>
        </section>
        <CanxiolFooter />
      </main>
    </PsychiatristInquiryProvider>
  );
}
