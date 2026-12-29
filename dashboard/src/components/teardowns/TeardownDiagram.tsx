import type { DiagramType } from '@/data/teardowns-structured'
import styles from '@/app/(public)/teardowns/teardowns.module.css'

/*
 * CSS diagram tile. Qualitative shape only: no axis, no values, no labels.
 * The green mark is the constraint. Decorative, so hidden from assistive tech;
 * the bottleneck line beside it carries the meaning.
 */
export default function TeardownDiagram({ type }: { type: DiagramType }) {
  if (type === 'rail') {
    return (
      <div className={styles.rail} aria-hidden="true">
        <i /><u /><i /><u /><i className={styles.mark} /><u /><i />
      </div>
    )
  }
  if (type === 'bars') {
    return (
      <div className={styles.bars} aria-hidden="true">
        <i /><i /><i className={styles.mark} /><i />
      </div>
    )
  }
  if (type === 'grid') {
    return (
      <div className={styles.cells} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} className={i === 5 ? styles.mark : undefined} />
        ))}
      </div>
    )
  }
  return (
    <div className={styles.funnel} aria-hidden="true">
      <i /><i /><i className={styles.mark} /><i />
    </div>
  )
}
