import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Plot from 'react-plotly.js';

function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState('officer');
  const BACKEND = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get(`${BACKEND}/data`);
        if (res.data && res.data.records) {
          setData(res.data.records);
        } else if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          console.error('Unexpected data format', res.data);
        }
      } catch (e) {
        console.error('Failed to fetch data', e);
      }
    }
    fetchData();
  }, []);

  const pending = data.filter(d => (d.Status || '').toLowerCase() !== 'completed' && (d['Marked to Officer'] || '').toLowerCase() !== 'unknown');

  // Officer counts
  const officerCounts = {};
  pending.forEach(t => {
    const o = (t['Marked to Officer'] || 'unknown').toString();
    officerCounts[o] = (officerCounts[o] || 0) + 1;
  });
  const officers = Object.keys(officerCounts);
  const values = Object.values(officerCounts);

  // Priority counts
  const prio = {
    'most urgent': pending.filter(p => p.Priority === 'most urgent').length,
    'high': pending.filter(p => p.Priority === 'high').length,
    'medium': pending.filter(p => p.Priority === 'medium').length,
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Task Management Dashboard</h1>

        <div className="flex gap-3 justify-center mb-6">
          <button onClick={() => setPage('officer')} className="px-4 py-2 bg-blue-600 text-white rounded">Officer Pending Tasks</button>
          <button onClick={() => setPage('priority')} className="px-4 py-2 bg-green-600 text-white rounded">Task Priority Dashboard</button>
        </div>

        {page === 'officer' && (
          <div>
            <h2 className="text-xl font-semibold mb-3">Pending Tasks per Officer</h2>
            <Plot
              data={[
                { x: officers.map(o => o.toUpperCase()), y: values, type: 'bar', marker: { color: 'skyblue' } }
              ]}
              layout={{ title: 'Pending Tasks per Officer', xaxis: { title: 'Officer' }, yaxis: { title: 'Tasks' }, autosize: true }}
              style={{ width: '100%', height: 500 }}
              useResizeHandler={true}
            />
          </div>
        )}

        {page === 'priority' && (
          <div>
            <h2 className="text-xl font-semibold mb-3">Priority Overview</h2>
            <Plot
              data={[{ labels: ['Most Urgent', 'High', 'Medium'], values: [prio['most urgent'], prio['high'], prio['medium']], type: 'pie' }]}
              layout={{ title: 'Task Distribution by Priority', autosize: true }}
              style={{ width: '100%', height: 500 }}
              useResizeHandler={true}
            />
          </div>
        )}

        <div className="mt-8">
          <h3 className="text-lg font-medium">Raw Data Preview (first 10 rows)</h3>
          <pre style={{ maxHeight: 300, overflow: 'auto', background: '#fff', padding: 12 }}>{JSON.stringify(data.slice(0,10), null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}

export default App;
