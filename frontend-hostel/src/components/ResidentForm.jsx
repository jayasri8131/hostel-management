import { useState } from "react";

const emptyForm = { RoomNo: "", Block: "", Capacity: "" , RoomType: ""};

function ResidentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { RoomNo: initial.RoomNo, Block: initial.Block, Capacity: initial.Capacity, RoomType: initial.RoomType }
      : emptyForm
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave(form);
    if (ok && !initial) setForm(emptyForm);
  };

  return (
    <form className="card Resident-form" onSubmit={handleSubmit}>
       <h3>{initial ? `Edit student #${initial.id}` : "Add Resident"}</h3>
      <input name="RoomNo" placeholder="Room No" value={form.RoomNo} onChange={handleChange} required />
      <input name="Block" type="text" placeholder="Block" value={form.Block} onChange={handleChange} required />
      <input name="Capacity" placeholder="Capacity" value={form.Capacity} onChange={handleChange} required />
      <input name="RoomType" placeholder="Room Type" value={form.RoomType} onChange={handleChange} required />
      <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default ResidentForm