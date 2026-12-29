import { verdictTone, type Outcome } from '../engine/verdicts';

export function VerdictStamp({ verdict, pending = false }: { verdict?: Outcome; pending?: boolean }) {
  if (pending || !verdict) {
    return (
      <span className="stamp stamp-pending" aria-label="Awaiting ruling">
        Awaiting ruling
      </span>
    );
  }
  return (
    <span className={`stamp stamp-${verdictTone(verdict)}`} data-verdict={verdict}>
      {verdict}
    </span>
  );
}
