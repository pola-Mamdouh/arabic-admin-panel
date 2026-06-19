import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import Summary from './Summary';

const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const INITIAL_DATA = [423, 534, 1200, 122, 644, 322, 1240, 1630, 234, 442, 543, 123];

const randomArray = (len, max) =>
  Array.from({ length: len }, () => Math.round(Math.random() * max));

export default function SalesChart() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          {
            label: 'مبيعات الشهر',
            data: INITIAL_DATA,
            borderColor: '#2541b2',
            backgroundColor: 'transparent',
            tension: 0.2,
          },
        ],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { display: false },
          x: { position: 'top' },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, []);

  const handleNavClick = () => {
    if (!chartRef.current) return;
    chartRef.current.data.datasets[0].data = randomArray(12, 1200);
    chartRef.current.update();
  };

  const summaryItems = [
    { label: 'طلب', value: '35', positive: true },
    { label: 'زائر', value: '1350' },
    { label: 'مبيعات', value: '4500$' },
  ];

  return (
    <div className="c-chart">
      <div
        className="c-chart__header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 32px',
          flexWrap: 'wrap',
          marginBottom: 32,
        }}
      >
        <div style={{ marginLeft: 'auto' }}>
          <h3 className="c-chart__title" style={{ margin: 0 }}>المبيعات</h3>
          <span style={{ fontSize: 12 }}>1 أكتوبر 2025</span>
        </div>

        <Summary items={summaryItems} small boxless />

        <div className="c-table__navigation" onClick={handleNavClick}>
          <div className="c-table__navigation__arrows">
            <button className="c-btn c-btn--icon">
              <i className="fa-solid fa-arrow-right" />
            </button>
            <button className="c-btn c-btn--icon">
              <i className="fa-solid fa-arrow-left" />
            </button>
          </div>
        </div>
      </div>

      <canvas ref={canvasRef} id="example-chart" width="600" height="300" />
    </div>
  );
}
