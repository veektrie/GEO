'use client'

import { useScroll, useTransform, motion } from 'framer-motion'
import styles from '@/app/(public)/insights/insights.module.css'

export default function ReadingProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div className={styles.progressBar} aria-hidden="true">
      <motion.div className={styles.progressFill} style={{ scaleX }} />
    </div>
  )
}
