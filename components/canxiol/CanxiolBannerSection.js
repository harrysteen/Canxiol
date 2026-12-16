import Image from 'next/image';

// Full-width Canxiol product banner between Storage and "Have questions about Canxiol?"
export default function CanxiolBannerSection() {
  return (
    <section className="cx-cxp-banner">
      <div className="container">
        <Image
          src="/images/canxiol-page-banner-2026.jpg"
          alt="Leiutis. Heal The Way You Feel. Canxiol® Cannabidiol Oral Solution 150 mg/mL: world's first prescription synthetic CBD product, approved for mild to moderate anxiety disorders in conjunction with CBT. Proprietary nanodispersion technology product. Canxiol is a psychiatrist-prescribed product only."
          width={2700}
          height={1800}
          sizes="(max-width: 1400px) 100vw, 1320px"
          className="cx-cxp-banner-img"
        />
      </div>
    </section>
  );
}
