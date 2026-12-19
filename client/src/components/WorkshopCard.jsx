import { useState } from 'react';
import axios from 'axios';

export default function WorkshopCard({ workshop: w, api, onDone, notify }) {
  const [student, setStudent] = useState({ name: '', rollNo: '' });
  const full = w.availableSeats <= 0;

  const register = async (e) => {
    e.preventDefault();
    if (!student.name.trim() || !student.rollNo.trim())
      return notify('error', 'Student name and roll number are required');
    try {
      const { data } = await axios.post(`${api}/${w._id}/register`, student);
      notify('success', data.message);
      setStudent({ name: '', rollNo: '' });
      onDone();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Registration failed');
    }
  };

  const remove = async () => {
    if (!window.confirm(`Delete workshop "${w.name}"?`)) return;
    try {
      const { data } = await axios.delete(`${api}/${w._id}`);
      notify('success', data.message);
      onDone();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="card">
      <h3>{w.name}</h3>
      <p><b>Trainer:</b> {w.trainer}</p>
      <p><b>Date:</b> {new Date(w.date).toLocaleDateString()}</p>
      <p>
        <b>Seats:</b> {w.availableSeats} available of {w.seats}{' '}
        {full && <span className="badge">FULL</span>}
      </p>

      <h4>Registered Students ({w.students.length})</h4>
      {w.students.length === 0 ? (
        <p className="muted">No students yet</p>
      ) : (
        <ul>
          {w.students.map((s) => (
            <li key={s._id}>{s.rollNo} - {s.name}</li>
          ))}
        </ul>
      )}

      <form className="form" onSubmit={register}>
        <input placeholder="Student name" value={student.name}
          onChange={(e) => setStudent({ ...student, name: e.target.value })} disabled={full} />
        <input placeholder="Roll number" value={student.rollNo}
          onChange={(e) => setStudent({ ...student, rollNo: e.target.value })} disabled={full} />
        <button type="submit" disabled={full}>{full ? 'No seats available' : 'Register'}</button>
      </form>
      <button className="danger" onClick={remove}>Delete Workshop</button>
    </div>
  );
}
