import Image from 'next/image';
import AnxietyNotes from './AnxietyNotes';
import PharmacistCanxiolBanner from './PharmacistCanxiolBanner';

// Same photo as the home page "What happens when anxiety goes untreated" section
const VISIT_IMAGE = '/images/What happens when anxiety goes untreated.jpg';

export default function TreatmentPsychiatristSection() {
  return (
    <section className="cx-treat-visit">
      <div className="container">
        <span className="cx-anx-eyebrow">Making a sensible health decision</span>

        <div className="row cx-treat-visit-row">
          {/* Left Column: Statement */}
          <div className="col-12 col-lg-6">
            <h2 className="cx-treat-visit-h2">
              Visit to a Psychiatrist is as easy as you visit any other healthcare specialist.
              Discussing and seeking help for anxiety from a Psychiatrist is a sensible health
              decision.
            </h2>
            <p className="cx-treat-visit-p">
              Anxiety is a common medical condition with established clinical pathways. Early
              consultation offers clarity, personalized evaluation, and compassionate medical care.
            </p>
          </div>

          {/* Right Column: Photo */}
          <div className="col-12 col-lg-6">
            <div className="cx-treat-visit-img">
              <Image
                src={VISIT_IMAGE}
                alt="A man talking with a therapist who holds an open notebook, in a calm consulting room"
                fill
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Last tab: disclaimer and sources, no "Next" link */}
        {/* Pharmacist and psychiatrist portals only */}
        <PharmacistCanxiolBanner />
        <AnxietyNotes />
      </div>
    </section>
  );
}
