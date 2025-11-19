"use client";
import { useState } from 'react';

export default function BookingForm({ date, time, onSubmit, onCancel }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  function handleSubmit(e){
    e.preventDefault();
    onSubmit({ name, email, phone });
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ marginTop: 12 }}>
      <h3>Confirmar cita</h3>
      <p className="muted">{date} ? {time}</p>
      <div className="formRow">
        <div>
          <label className="label">Nombre completo</label>
          <input className="input" value={name} onChange={(e)=>setName(e.target.value)} required placeholder="Tu nombre" />
        </div>
        <div>
          <label className="label">Tel?fono</label>
          <input className="input" value={phone} onChange={(e)=>setPhone(e.target.value)} required placeholder="Ej. 555-123-456" />
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <label className="label">Correo electr?nico</label>
        <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder="tucorreo@dominio.com" />
      </div>

      <div style={{ display:'flex', gap:12, marginTop:16 }}>
        <button type="submit" className="button">Reservar</button>
        <button type="button" className="button secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}
