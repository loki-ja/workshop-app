import { useState } from 'react';
import axios from 'axios';

const empty = { name: '', trainer: '', date: '', seats: '' };

export default function WorkshopForm({ api, onDone, notify }) {
  const [form, setForm] = useState(empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.trainer.trim() || !form.date || !form.seats)
      return notify('error', 'Please fill all workshop fields');
    if (Number(form.seats) < 1) return notify('error', 'Seats must be at least 1');
    try {
      const { data } = await axios.post(api, { ...form, seats: Number(form.seats) });
      notify('success', data.message);
      setForm(empty);
      onDone();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Add Workshop</h2>
      <input name="name" placeholder="Workshop name" value={form.name} onChange={change} />
      <input name="trainer" placeholder="Trainer name" value={form.trainer} onChange={change} />
      <input name="date" type="date" value={form.date} onChange={change} />
      <input name="seats" type="number" min="1" placeholder="Available seats" value={form.seats} onChange={change} />
      <button type="submit">Add Workshop</button>
    </form>
  );
}
