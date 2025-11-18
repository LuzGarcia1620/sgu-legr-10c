import { useEffect, useState } from "react";
const ENV = import.meta.env;
const API = `${ENV.VITE_API_PROTOCOL}://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", email: "", phone: "" });
  const [isEditing, setIsEditing] = useState(false);

  async function loadUsers() {
    try {
      const res = await fetch(`${API}/users`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error cargando usuarios:", err);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function saveUser(e) {
    e.preventDefault();
    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `${API}/users/${form.id}` : `${API}/users`;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ id: null, name: "", email: "", phone: "" });
    setIsEditing(false);
    loadUsers();
  }

  async function deleteUser(id) {
    if (!confirm("¿Seguro que deseas eliminar este usuario?")) return;
    await fetch(`${API}/users/${id}`, { method: "DELETE" });
    loadUsers();
  }

  function editUser(user) {
    setForm(user);
    setIsEditing(true);
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>SGU - CRUD de Usuarios</h1>

      <form onSubmit={saveUser} style={styles.form}>
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={styles.input}
          required
        />
        <input
          placeholder="Correo electrónico"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={styles.input}
          required
        />
        <input
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={styles.input}
          required
        />

        <div style={styles.buttons}>
          <button type="submit" style={styles.primaryButton}>
            {isEditing ? "💾 Guardar cambios" : "➕ Agregar"}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={() => {
                setForm({ id: null, name: "", email: "", phone: "" });
                setIsEditing(false);
              }}
              style={styles.cancelButton}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>
                  <button style={styles.editButton} onClick={() => editUser(u)}>
                    ✏️ Editar
                  </button>
                  <button style={styles.deleteButton} onClick={() => deleteUser(u.id)}>
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", color: "#888" }}>
                No hay usuarios registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "system-ui, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    flex: "1 1 200px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    width: "100%",
    justifyContent: "center",
  },
  primaryButton: {
    background: "#4caf50",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  cancelButton: {
    background: "#9e9e9e",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  editButton: {
    background: "#2196f3",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    marginRight: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    background: "#f44336",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
