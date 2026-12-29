import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { InvoiceIcon } from "@phosphor-icons/react/dist/ssr/Invoice";
import { PiggyBankIcon } from "@phosphor-icons/react/dist/ssr/PiggyBank";
import { ReceiptIcon } from "@phosphor-icons/react/dist/ssr/Receipt";
import { BrandLogo } from "@/components/brand-mark";
import { publicSiteOrigin } from "@/lib/public-site";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: "Aurvit" },
  description: "Tekjur, útgjöld, reikningar og sparnaður á einum stað.",
  alternates: { canonical: publicSiteOrigin() }
};

const features = [
  { number: "01", title: "Sjáðu í hvað peningarnir fara.", label: "Færslur", view: "transactions", icon: ReceiptIcon, description: "Skráðu færslur eða flyttu þær inn úr CSV- eða Excel-skrá." },
  { number: "02", title: "Sjáðu hvað er ógreitt.", label: "Reikningar", view: "bills", icon: InvoiceIcon, description: "Merktu við það sem er greitt og sjáðu hvað er eftir." },
  { number: "03", title: "Settu þér sparnaðarmarkmið.", label: "Sparnaður", view: "savings", icon: PiggyBankIcon, description: "Sjáðu hvað vantar upp á og hvað þarf að leggja fyrir á mánuði." }
];

const facts = [
  { title: "Þú slærð inn færslurnar", text: "eða flytur inn útgjöld úr skrá. Tekjur skráirðu sérstaklega." },
  { title: "Yfirlitið sýnir það sem þú skráir,", text: "ekki stöðuna í bankanum." },
  { title: "Engar áskriftir", text: "eða greiðslur." }
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <header data-scroll-reveal="" className={styles.header}>
        <Link href="/" className={`${styles.brand} focus-ring`} aria-label="Aurvit – forsíða"><BrandLogo height={32} /></Link>
        <nav className={styles.nav} aria-label="Aðalvalmynd">
          <Link href="/demo" className={`${styles.demoNav} focus-ring`}>Sýnigögn</Link>
          <Link href="/login" className={`${styles.login} focus-ring`}>Innskráning</Link>
          <Link href="/signup" className={`${styles.navCta} focus-ring`}>Stofna aðgang <ArrowRightIcon size={16} aria-hidden="true" /></Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div data-scroll-reveal="" className={styles.heroCopy}>
            <h1 id="home-title" className={styles.intro}>Skráðu tekjur og útgjöld, fylgstu með reikningum og sparnaði.</h1>
            <div className={styles.heroActions}>
              <Link href="/signup" className={`${styles.primary} focus-ring`}>Stofna aðgang <ArrowRightIcon size={18} aria-hidden="true" /></Link>
              <Link href="/demo" className={`${styles.textLink} focus-ring`}>Skoða sýnigögn <ArrowRightIcon size={17} aria-hidden="true" /></Link>
            </div>
            <p className={styles.tryNote}>Engin tenging við banka. Allar upphæðir í krónum.</p>
          </div>

          <div data-scroll-reveal="" className={styles.productWrap}>
            <div className={styles.previewCaption}><span>Yfirlit yfir mánuðinn</span><span>Sýnigögn</span></div>
            <section className={styles.product} aria-label="Dæmi um fjármálayfirlit með tilbúnum sýnigögnum">
              <div className={styles.productTop}><span className={styles.productBrand}><BrandLogo height={20} /></span><span>September</span></div>
              <div className={styles.previewNav} aria-hidden="true"><span>Yfirlit</span><span>Færslur</span><span>Reikningar</span><span>Sparnaður</span></div>
              <div className={styles.previewContent}>
                <div className={styles.previewSummary}>
                  <p className={styles.previewLabel}>Afkoma mánaðarins</p>
                  <p className={styles.previewAmount}>333.400 <span>kr.</span></p>
                  <p className={styles.previewDefinition}>Tekjur að frádregnum skráðum útgjöldum</p>
                  <dl className={styles.previewMetrics}><div><dt>Tekjur</dt><dd>820.000 kr.</dd></div><div><dt>Útgjöld</dt><dd>486.600 kr.</dd></div></dl>
                </div>
                <div className={styles.previewRows}>
                  <div className={styles.previewSectionTitle}><h2>Nýjustu færslur</h2><span>September</span></div>
                  {[{ title: "Matvöruverslun", category: "Matur og heimili", date: "15. sep.", amount: "−12.840 kr." }, { title: "Mánaðarlaun", category: "Tekjur", date: "1. sep.", amount: "+820.000 kr." }, { title: "Húsnæðisgreiðsla", category: "Húsnæði", date: "1. sep.", amount: "−245.000 kr." }].map((row) => (
                    <div className={styles.previewRow} key={row.title}><div><strong>{row.title}</strong><span>{row.category}</span></div><span className={styles.previewDate}>{row.date}</span><b data-positive={row.category === "Tekjur"}>{row.amount}</b></div>
                  ))}
                </div>
                <div className={styles.previewGoal}><div><span>Sparnaðarmarkmið</span><strong>Varasjóður</strong></div><p>720.000 <span>/ 1.000.000 kr.</span></p><div className={styles.goalTrack}><span /></div><span className={styles.goalPercent}>72% af markmiði</span></div>
              </div>
            </section>
          </div>
        </section>

        <section className={styles.features} aria-labelledby="features-title">
          <div data-scroll-reveal="" className={styles.sectionIntro}><h2 id="features-title">Svona virkar þetta.</h2></div>
          <div className={styles.featureList}>
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article data-scroll-reveal="" className={styles.feature} key={feature.number}>
                  <div className={styles.featureHead}><span className={styles.featureIcon}><Icon size={20} aria-hidden="true" /></span><span className={styles.featureNumber}>{feature.number}</span></div>
                  <p className={styles.featureLabel}>{feature.label}</p>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <Link href={`/demo?view=${feature.view}`} className={`${styles.featureLink} focus-ring`} aria-label={`Skoða ${feature.label} í sýnigögnum`}>Skoða í sýnigögnum <ArrowRightIcon size={15} aria-hidden="true" /></Link>
                </article>
              );
            })}
          </div>
        </section>

        <section data-scroll-reveal="" className={styles.gettingStarted} aria-labelledby="getting-started-title">
          <h2 id="getting-started-title">Gott að vita</h2>
          <ul className={styles.facts}>{facts.map((fact) => <li key={fact.title}><strong>{fact.title}</strong> {fact.text}</li>)}</ul>
          <div className={styles.factLinks}><Link href="/help" className="focus-ring">Leiðbeiningar <ArrowRightIcon size={15} aria-hidden="true" /></Link><Link href="/privacy" className="focus-ring">Persónuvernd <ArrowRightIcon size={15} aria-hidden="true" /></Link></div>
        </section>

        <section data-scroll-reveal="" className={styles.closing} aria-labelledby="closing-title">
          <div><h2 id="closing-title">Prófaðu fyrst.</h2><p>Skoðaðu síðuna með sýnigögnum, án innskráningar.</p></div>
          <div className={styles.closingActions}>
            <Link href="/signup" className={`${styles.secondary} focus-ring`}>Stofna aðgang</Link>
            <Link href="/demo" className={`${styles.primary} focus-ring`}>Skoða sýnigögn <ArrowRightIcon size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <footer data-scroll-reveal="" className={styles.footer}><Link href="/" className={`${styles.brand} focus-ring`}><BrandLogo height={26} /></Link><span>© 2026 Bjartur Blær Gunnlaugsson</span><nav aria-label="Valmynd í síðufæti"><Link href="/demo">Sýnigögn</Link><Link href="/help">Leiðbeiningar</Link><Link href="/privacy">Persónuvernd</Link><Link href="/login">Innskráning</Link></nav></footer>
    </div>
  );
}
