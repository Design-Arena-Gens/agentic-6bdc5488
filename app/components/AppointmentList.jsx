"use client";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

function loadAppointments(){
  if (typeof window === 'undefined') return [];
  try{ return JSON.parse(localStorage.getItem('appointments')||'[]'); }catch{ return []; }
}

export default function AppointmentList(){
  const appointments = loadAppointments();
  if (!appointments.length){
    return <p className="muted">A?n no hay citas reservadas en este dispositivo.</p>;
  }
  return (
    <div style={{ display:'grid', gap:12 }}>
      {appointments
        .sort((a,b)=> new Date(a.datetime) - new Date(b.datetime))
        .map((appt, idx)=> (
        <div key={idx} className="card" style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontWeight:600 }}>{appt.name}</div>
            <div className="muted">{format(new Date(appt.datetime), "eeee d 'de' LLLL yyyy, HH:mm", { locale: es })}</div>
          </div>
          <div className="muted" style={{ textAlign:'right' }}>
            <div>{appt.phone}</div>
            <div>{appt.email}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
