import { useEffect, useState } from 'react';
import axios from 'axios';
import WorkshopForm from './components/WorkshopForm.jsx';
import WorkshopCard from './components/WorkshopCard.jsx';

const API = '/api/workshops';

export default function App() {
  const [workshops, setWorkshops] = useState([]);
  const [msg, setMsg] = useState(null); // {type, text}

  const notify = (type, text) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  };

  const load = async () => {
    try {
      const { data } = await axios.get(API);
      setWorkshops(data);
    } catch {
      notify('error', 'Could not load workshops');
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container">
      <h1>Student Skill & Workshop Registration</h1>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}

      <WorkshopForm api={API} onDone={load} notify={notify} />

      <h2>Available Workshops</h2>
      {workshops.length === 0 && <p>No workshops yet. Add one above.</p>}
      <div className="grid">
        {workshops.map((w) => (
          <WorkshopCard key={w._id} workshop={w} api={API} onDone={load} notify={notify} />
        ))}
      </div>
    </div>
  );
}
