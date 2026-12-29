import Link from 'next/link'
import styles from '@/app/(public)/teardowns/teardowns.module.css'

export default function TeardownCtaBand({ heading, cta }: { heading: string; cta: string }) {
  return (
    <section className={styles.band}>
      <h2>{heading}</h2>
      <Link href="/#diagnostic-form" className={styles.ctaGreen}>
        {cta}
      </Link>
    </section>
  )
}
