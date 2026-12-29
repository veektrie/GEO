import type { TeardownLogo as Logo } from '@/data/teardowns-structured'
import styles from '@/app/(public)/teardowns/teardowns.module.css'

/*
 * Nominative, editorial use: the logo names the subject of an independent
 * teardown. Official file, unmodified, source aspect ratio, clear space kept.
 */
export default function TeardownLogo({ logo, companyName }: { logo: Logo; companyName: string }) {
  return (
    <span className={styles.logo}>
      {/* Plain img: small local SVG, AVIF and PNG marks, served as supplied. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt={`${companyName} logo`} width={logo.width} height={logo.height} />
      {logo.iconOnly && (
        <span className={styles.logoName} aria-hidden="true">
          {companyName}
        </span>
      )}
    </span>
  )
}
