'use client';
import { useEffect, useRef } from 'react';

export const CHART_COLORS = ['#206843', '#f5b324', '#9b2c2c', '#74ba91', '#e09a0e'];

/** A Chart.js chart; the library is loaded only when a chart is shown. */
export function Chart({ type, labels, values, dataset, options, height }) {
  const canvas = useRef(null);
  const config = JSON.stringify({ type, data: { labels, datasets: [{ data: values, ...dataset }] }, options });
  useEffect(() => {
    let chart, shown = true;
    import('chart.js/auto').then(({ default: ChartJs }) => { if (shown) chart = new ChartJs(canvas.current, JSON.parse(config)); });
    return () => { shown = false; chart?.destroy(); };
  }, [config]);
  return <div className="relative mt-3"><canvas ref={canvas} height={height} role="img" aria-label={labels.map((l, i) => `${l}: ${values[i]}`).join(', ')} /></div>;
}
export const HIDE_LEGEND = { plugins: { legend: { display: false } } };
