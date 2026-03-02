import { useEffect, useState } from 'react';

const API = '/api/contacts';

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');

  const fetchContacts = () => {
    fetch(API)
      .then(r => r.json())
      .then(setContacts)
      .catch(() => setError('Could not reach the server.'));
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ name: '', email: '', phone: '' });
      fetchContacts();
    } else {
      const data = await res.json();
      setError(data.error || 'An error occurred.');
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchContacts();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Manager</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <button style={styles.btn} type="submit">Add contact</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      {contacts.length === 0 ? (
        <p style={styles.empty}>No contacts yet.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(c => (
              <tr key={c.id}>
                <td style={styles.td}>{c.name}</td>
                <td style={styles.td}>{c.email}</td>
                <td style={styles.td}>{c.phone || '-'}</td>
                <td style={styles.td}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 700, margin: '40px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' },
  title: { color: '#333', marginBottom: 24 },
  form: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 },
  input: { flex: 1, padding: '8px 12px', border: '1px solid #ccc', borderRadius: 4, fontSize: 14 },
  btn: { padding: '8px 18px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 14 },
  deleteBtn: { padding: '6px 12px', background: '#e53935', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: 10, background: '#f5f5f5', borderBottom: '2px solid #ddd' },
  td: { padding: 10, borderBottom: '1px solid #eee' },
  error: { color: '#e53935', marginBottom: 10 },
  empty: { color: '#888' },
};

export default App;