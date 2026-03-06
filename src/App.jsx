import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./App.module.css";
import {
  Sun,
  Moon,
  Trash2,
  UserPlus,
  Send,
  Phone,
  User,
  Users,
  ShieldCheck,
  Edit2,
  X,
} from "lucide-react";

const API_URL = "http://localhost:1111/api/client";

function App() {
  const [clients, setClients] = useState([]);
  const [formData, setFormData] = useState({ name: "", phone_number: "" });
  const [darkMode, setDarkMode] = useState(true);

  // Edit state
  const [editMode, setEditMode] = useState(false);
  const [editClientId, setEditClientId] = useState(null);

  const fetchClients = async () => {
    try {
      const res = await axios.get(API_URL);
      setClients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone_number) return;

    try {
      if (editMode) {
        await axios.put(`${API_URL}/${editClientId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ name: "", phone_number: "" });
      setEditMode(false);
      setEditClientId(null);
      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE
  const deleteClient = async (id) => {
    if (window.confirm("Haqiqatan ham o'chirmoqchimisiz?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchClients();
    }
  };

  // EDIT
  const editClient = (client) => {
    setEditMode(true);
    setEditClientId(client.id);
    setFormData({ name: client.name, phone_number: client.phone_number });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditMode(false);
    setEditClientId(null);
    setFormData({ name: "", phone_number: "" });
  };

  return (
    <div className={`${styles.container} ${darkMode ? styles.darkMode : ""}`}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>CRM.PRO</div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={styles.deleteIcon}
          style={{ color: "var(--text-main)" }}
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </nav>

      <div className={styles.mainLayout}>
        {/* Form Section */}
        <aside className={styles.glassCard}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                background: "var(--primary)",
                padding: "8px",
                borderRadius: "10px",
                color: "white",
              }}
            >
              {editMode ? <Edit2 size={20} /> : <UserPlus size={20} />}
            </div>
            <h2 style={{ margin: 0, fontSize: "1.25rem" }}>
              {editMode ? "Mijozni Tahrirlash" : "Mijoz Qo'shish"}
            </h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label>
                <User size={14} style={{ marginRight: 5 }} /> To'liq Ismi
              </label>
              <input
                className={styles.modernInput}
                placeholder="Masalan: Asrorbek..."
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>
                <Phone size={14} style={{ marginRight: 5 }} /> Telefon Raqami
              </label>
              <input
                className={styles.modernInput}
                placeholder="+998 90 123 45 67"
                value={formData.phone_number}
                onChange={(e) =>
                  setFormData({ ...formData, phone_number: e.target.value })
                }
              />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className={styles.actionBtn} type="submit">
                <Send size={18} />{" "}
                {editMode ? "Tahrirlashni Saqlash" : "Ma'lumotni Saqlash"}
              </button>
              {editMode && (
                <button
                  type="button"
                  className={styles.actionBtn}
                  style={{ background: "#ef4444" }}
                  onClick={cancelEdit}
                >
                  <X size={18} /> Bekor qilish
                </button>
              )}
            </div>
          </form>
        </aside>

        {/* List Section */}
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <h2
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: 0,
              }}
            >
              <Users color="var(--primary)" /> Mijozlar Bazasi
            </h2>
            <span
              style={{
                background: "var(--primary)",
                color: "white",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: 700,
              }}
            >
              {clients.length} TA
            </span>
          </div>

          {clients.length === 0 ? (
            <div className={styles.emptyState}>
              <Users size={40} />
              <p>Hozircha mijozlar mavjud emas.</p>
            </div>
          ) : (
            clients.map((client, index) => (
              <div
                key={client.id}
                className={styles.clientItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                  }}
                >
                  <div className={styles.avatar}>{client.name[0]}</div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: "1.1rem" }}>
                      {client.name}
                    </h4>
                    <p
                      style={{
                        margin: 0,
                        color: "var(--text-muted)",
                        fontSize: "0.9rem",
                      }}
                    >
                      {client.phone_number}
                    </p>
                  </div>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <ShieldCheck size={20} color="#10b981" />
                  <div
                    className={styles.deleteIcon}
                    onClick={() => deleteClient(client.id)}
                  >
                    <Trash2 size={20} />
                  </div>
                  <div
                    className={styles.deleteIcon}
                    onClick={() => editClient(client)}
                  >
                    <Edit2 size={20} />
                  </div>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
