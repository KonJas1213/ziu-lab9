export interface SessionRow {
  session_id: string;
  page: 'home' | 'about' | 'form' | 'confirm';
  duration_sec: number;
  bounce: boolean;
  form_step_reached: number | null;
  element_clicked: string;
  timestamp_bucket: 'morning' | 'afternoon' | 'evening';
}

export interface BounceRateRow {
  page: string;
  total: number;
  bounced: number;
  bounceRate: string;
}

export interface DropOffRow {
  step: string;
  reachedPercent: string;
  reached: number;
  total: number;
}

export interface ClickRow {
  element: string;
  count: number;
}

export function bounceRateByPage(data: SessionRow[]): BounceRateRow[] {
  const stats: Record<string, { total: number; bounced: number }> = {};

  for (const row of data) {
    if (!stats[row.page]) {
      stats[row.page] = { total: 0, bounced: 0 };
    }

    stats[row.page].total += 1;
    if (row.bounce === true) {
      stats[row.page].bounced += 1;
    }
  }

  return Object.entries(stats)
    .map(([page, value]) => ({
      page,
      total: value.total,
      bounced: value.bounced,
      bounceRate: `${((value.bounced / value.total) * 100).toFixed(1)}%`,
    }))
    .sort(
      (a, b) =>
        parseFloat(b.bounceRate) - parseFloat(a.bounceRate),
    );
}

export function formDropOff(data: SessionRow[]): DropOffRow[] {
  const formRows = data.filter(
    (row) => row.page === 'form' && row.form_step_reached !== null,
  );
  const total = formRows.length || 1;

  return Array.from({ length: 4 }, (_, index) => {
    const step = index + 1;
    const reached = formRows.filter(
      (row) => Number(row.form_step_reached) >= step,
    ).length;

    return {
      step: `Krok ${step}`,
      reached,
      total,
      reachedPercent: `${((reached / total) * 100).toFixed(1)}%`,
    };
  });
}

export function topClicks(data: SessionRow[], limit = 10): ClickRow[] {
  const frequency: Record<string, number> = {};

  for (const row of data) {
    if (!row.element_clicked) {
      continue;
    }

    frequency[row.element_clicked] = (frequency[row.element_clicked] ?? 0) + 1;
  }

  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([element, count]) => ({ element, count }));
}

export function findHighestDropOffStep(rows: DropOffRow[]) {
  let highestDrop = 0;
  let stepLabel = rows[0]?.step ?? 'Krok 1';

  for (let index = 1; index < rows.length; index += 1) {
    const prev = parseFloat(rows[index - 1].reachedPercent);
    const current = parseFloat(rows[index].reachedPercent);
    const drop = prev - current;

    if (drop > highestDrop) {
      highestDrop = drop;
      stepLabel = rows[index].step;
    }
  }

  return { stepLabel, dropPercent: highestDrop.toFixed(1) };
}
