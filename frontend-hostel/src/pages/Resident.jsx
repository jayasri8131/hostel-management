import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ResidentForm from "../components/ResidentForm"

function Resident() {
  const { isWarden } = useAuth();
  const [Resident, setResident] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadResident = async () => {
    try {
      const { data } = await api.get("/Resident");
      setResident(data);
      setError("");
    } catch {
      setError("Could not load Resident");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResident();
  }, []);

  const handleSave = async (Resident) => {
    try {
      if (editing) {
        await api.put(`/Resident/${editing.id}`, Resident);
      } else {
        await api.post("/Resident", Resident);
      }
      setEditing(null);
      await loadResident();
      return true;
    } catch (err) {
      setError(err.response?.status === 403 ? "Only admins can do this" : "Save failed");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this Resident?")) return;
    try {
      await api.delete(`/Resident/${id}`);
      await loadResident();
    } catch (err) {
      setError(err.response?.status === 403 ? "Only Warden can do this" : "Delete failed");
    }
  };

  return (
    <div>
      <h2>Hostel Room</h2>
      {error && <p className="error">{error}</p>}

      {isWarden && (
        <ResidentForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : Resident.length === 0 ? (
        <p>No Resident yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Room NO</th>
              <th>Block</th>
              <th>Capcity</th>
              <th>Room Type</th>
              {isWarden && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {Resident.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.RoomNo}</td>
                <td>{s.Block}</td>
                <td>{s.Capacity}</td>
                <td>{s.RoomType}</td>
                {isWarden && (
                  <td className="row">
                    <button className="secondary" onClick={() => setEditing(s)}>Edit</button>
                    <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Resident