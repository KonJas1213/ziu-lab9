import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import {
  bounceRateByPage,
  findHighestDropOffStep,
  formDropOff,
  topClicks,
  type BounceRateRow,
  type ClickRow,
  type DropOffRow,
  type SessionRow,
} from '../lab12/analysis';

export function Lab12AnalysisPage() {
  const [bounceRates, setBounceRates] = useState<BounceRateRow[]>([]);
  const [dropOff, setDropOff] = useState<DropOffRow[]>([]);
  const [clicks, setClicks] = useState<ClickRow[]>([]);
  const [dropOffInsight, setDropOffInsight] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void fetch('/data/sessions_lab12.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nie udało się wczytać pliku CSV.');
        }
        return response.text();
      })
      .then((text) => {
        const parsed = Papa.parse<Record<string, unknown>>(text, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
        });

        const data = parsed.data.map((raw) => {
          const bounceRaw = raw.bounce;
          const stepRaw = raw.form_step_reached;

          return {
            session_id: String(raw.session_id ?? ''),
            page: raw.page as SessionRow['page'],
            duration_sec: Number(raw.duration_sec ?? 0),
            bounce:
              bounceRaw === true ||
              bounceRaw === 'true' ||
              String(bounceRaw).toLowerCase() === 'true',
            form_step_reached:
              stepRaw === '' || stepRaw === null || stepRaw === undefined
                ? null
                : Number(stepRaw),
            element_clicked: String(raw.element_clicked ?? ''),
            timestamp_bucket: raw.timestamp_bucket as SessionRow['timestamp_bucket'],
          } satisfies SessionRow;
        });

        const bounce = bounceRateByPage(data);
        const drop = formDropOff(data);
        const top = topClicks(data, 5);
        const insight = findHighestDropOffStep(drop);

        setBounceRates(bounce);
        setDropOff(drop);
        setClicks(top);
        setDropOffInsight(
          `${insight.stepLabel} — spadek o ${insight.dropPercent} p.p. względem poprzedniego kroku`,
        );
      })
      .catch((loadError: Error) => setError(loadError.message));
  }, []);

  const highestBounce = bounceRates[0];

  return (
    <section className="panel lab12-panel">
      <header className="lab12-header">
        <p className="eyebrow">ZIU LAB 12</p>
        <h2>Analiza zachowań użytkowników (Zadanie B)</h2>
        <p className="hero-copy">
          Wyniki z pliku <code>sessions_lab12.csv</code> — dane syntetyczne,
          zanonimizowane (RODO).
        </p>
      </header>

      {error ? <p className="banner banner-error">{error}</p> : null}

      {!error ? (
        <>
          <section className="lab12-section">
            <h3>B1. Bounce rate per strona</h3>
            <table className="lab12-table">
              <thead>
                <tr>
                  <th>Strona</th>
                  <th>Sesje</th>
                  <th>Bounce</th>
                  <th>Bounce rate</th>
                </tr>
              </thead>
              <tbody>
                {bounceRates.map((row) => (
                  <tr key={row.page}>
                    <td>{row.page}</td>
                    <td>{row.total}</td>
                    <td>{row.bounced}</td>
                    <td>{row.bounceRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {highestBounce ? (
              <p className="lab12-comment">
                Najwyższy bounce rate: <strong>{highestBounce.page}</strong> (
                {highestBounce.bounceRate}). Hipoteza: słaba widoczność CTA lub
                brak jasnej wartości na pierwszym ekranie — mapowanie na Movie
                Browser: strona główna <code>/</code>.
              </p>
            ) : null}
          </section>

          <section className="lab12-section">
            <h3>B2. Drop-off formularza</h3>
            <div className="dropoff-chart">
              {dropOff.map((row) => {
                const percent = parseFloat(row.reachedPercent);
                return (
                  <div key={row.step} className="dropoff-row">
                    <span className="dropoff-label">{row.step}</span>
                    <div className="dropoff-bar-track">
                      <div
                        className="dropoff-bar-fill"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="dropoff-value">
                      {row.reachedPercent} ({row.reached}/{row.total})
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="lab12-comment">
              Największy drop-off: <strong>{dropOffInsight}</strong>. Mapowanie:
              pole wyszukiwania filmów (min. 2 znaki) na stronie głównej.
            </p>
          </section>

          <section className="lab12-section">
            <h3>B3. Top 5 kliknięć</h3>
            <table className="lab12-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Element</th>
                  <th>Liczba kliknięć</th>
                </tr>
              </thead>
              <tbody>
                {clicks.map((row, index) => (
                  <tr key={row.element}>
                    <td>{index + 1}</td>
                    <td>
                      <code>{row.element}</code>
                    </td>
                    <td>{row.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="lab12-section">
            <h3>C. Propozycje iteracji (skrót)</h3>
            <ol className="lab12-iterations">
              <li>
                <strong>Problem:</strong> wysoki bounce na home.{' '}
                <strong>Zmiana:</strong> większy, kontrastowy przycisk CTA „Szukaj
                filmu” w hero. <strong>Metryka:</strong> +20% kliknięć CTA.
              </li>
              <li>
                <strong>Problem:</strong> drop-off na kroku 2 formularza.{' '}
                <strong>Zmiana:</strong> podpowiedź „min. 2 znaki” pod polem
                wyszukiwania. <strong>Metryka:</strong> +15% ukończonych wyszukań.
              </li>
              <li>
                <strong>Problem:</strong> niski udział favorite_btn w kliknięciach.{' '}
                <strong>Zmiana:</strong> animowany toast + wyraźniejsza ikona ❤️.{' '}
                <strong>Metryka:</strong> +25% eventów Favorite Submit.
              </li>
            </ol>
            <p className="lab12-comment">
              Pełny arkusz: <code>docs/LAB12_ARKUSZ.md</code>
            </p>
          </section>
        </>
      ) : null}
    </section>
  );
}
