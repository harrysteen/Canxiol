import Image from 'next/image';
import Link from 'next/link';

export default function CanxiolWhatIsSection() {
  return (
    <section id="discover-more" className="cx-cxp-whatis">
      <div className="container">
        <h2 className="cx-cxp-whatis-h2">
          What is Canxiol<sup>®</sup>?
        </h2>

        <div className="row cx-cxp-whatis-row">
          {/* Left Column: Product photo */}
          <div className="col-12 col-lg-6">
            <div className="cx-cxp-whatis-img">
              <Image
                src="/images/what-is-canxiol-prescription.jpg"
                alt="Canxiol 14 mL bottle and its box on a desk while a doctor writes a prescription"
                fill
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Column: Summary and CTA */}
          <div className="col-12 col-lg-6 cx-cxp-whatis-text">
            <h3 className="cx-cxp-whatis-lead">
              Canxiol<sup>®</sup> is an oral solution containing cannabidiol 150 mg/mL.
            </h3>
            <p className="cx-cxp-whatis-p">
              Canxiol<sup>®</sup> is a prescription oral solution containing cannabidiol 150 mg/mL
              to be prescribed by Psychiatrist. If a psychiatrist has prescribed
              Canxiol<sup>®</sup>, this page helps you understand the medicine, how patient has to
              take it and other important information.
            </p>
            <Link href="/contact" className="cx-btn-discover cx-cxp-whatis-btn">
              <span>CONNECT WITH US</span>
              <Image
                src="/images/contact-us-arrow.png"
                alt=""
                width={14}
                height={14}
                className="cx-btn-discover-arrow"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
