"use client";
import { useEffect, useMemo, useState } from 'react';
import Calendar from './components/Calendar';
import BookingForm from './components/BookingForm';
import AppointmentList from './components/AppointmentList';
import { format, setHours, setMinutes } from 'date-fns';
import { es } from 'date-fns/locale';

function loadAppointments(){
  if (typeof window === 'undefined') return [];
  try{ return JSON.parse(localStorage.getItem('appointments')||'[]'); }catch{ return []; }
}
function saveAppointments(list){
  if (typeof window === 'undefined') return;
  localStorage.setItem('appointments', JSON.stringify(list));
}

const DEFAULT_SLOTS = [9,10,11,12,13,15,16,17]; // horas

export default function Page(){
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookMode, setBookMode] = useState(false);
  const [appointments, setAppointments] = useState([]);

  useEffect(()=>{
    setAppointments(loadAppointments());
  }, []);

  useEffect(()=>{
    saveAppointments(appointments);
  }, [appointments]);

  const slots = useMemo(()=>{
    if (!selectedDate) return [];
    const existing = new Set(
      appointments
        .filter(a=> format(new Date(a.datetime), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd'))
        .map(a=> format(new Date(a.datetime), 'HH:mm'))
    );

    return DEFAULT_SLOTS.map(h=>{
      const dt = setMinutes(setHours(selectedDate, h), 0);
      const label = format(dt, 'HH:mm');
      return { label, dt, disabled: existing.has(label) };
    });
  }, [selectedDate, appointments]);

  function handleConfirm(details){
    const newAppt = {
      name: details.name,
      email: details.email,
      phone: details.phone,
      datetime: selectedTime.toISOString(),
    };
    setAppointments(prev=>[...prev, newAppt]);
    setBookMode(false);
    setSelectedTime(null);
  }

  return (
    <div>
      <div className="container">
        <header className="header">
          <div className="brand">
            <div className="logo" />
            <h1>SPA Serenidad</h1>
          </div>
          <nav className="nav">
            <a href="#servicios">Servicios</a>
            <a href="#reservar">Reservar</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </header>

        <section className="hero">
          <div className="heroCard">
            <span style={{ color:'var(--primary)', fontWeight:700 }}>Bienestar y relajaci?n</span>
            <h2>Tu oasis en la ciudad</h2>
            <p>Masajes, faciales y rituales de spa dise?ados para restaurar tu equilibrio. Reserva en segundos.</p>
            <div className="cta">
              <a href="#reservar" className="button">Reservar cita</a>
              <a href="#servicios" className="button secondary">Ver servicios</a>
            </div>
          </div>
          <div className="heroCard" style={{ minHeight: 240, background:'radial-gradient(120% 120% at 10% 10%, #223041, #12161d)', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #223044' }}>
            <div style={{ textAlign:'center' }}>
              <div style={{ fontSize:48 }}>?????</div>
              <div className="muted">Rel?jate, nosotros nos encargamos.</div>
            </div>
          </div>
        </section>

        <section id="servicios" className="grid">
          <div className="card">
            <h3>Masaje descontracturante</h3>
            <p className="muted">Alivia tensiones musculares con t?cnicas profundas y precisas.</p>
          </div>
          <div className="card">
            <h3>Facial hidratante</h3>
            <p className="muted">Rehidrata y devuelve luminosidad a tu piel.</p>
          </div>
          <div className="card">
            <h3>Ritual de aromaterapia</h3>
            <p className="muted">Experiencia sensorial con aceites esenciales.</p>
          </div>
          <div className="card">
            <h3>Mani & Pedi Spa</h3>
            <p className="muted">Cuidado integral de manos y pies con spa.</p>
          </div>
        </section>

        <section id="reservar" className="grid" style={{ alignItems:'start' }}>
          <div className="card">
            <h3>Selecciona fecha</h3>
            <p className="muted">Elige el d?a que prefieras para tu cita.</p>
            <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
            {selectedDate && (
              <div style={{ marginTop: 16 }}>
                <h3>Selecciona hora</h3>
                <div className="slotGrid">
                  {slots.map(({label, dt, disabled}) => (
                    <button key={label} className="slot" disabled={disabled} onClick={()=>{ setSelectedTime(dt); setBookMode(true); }}>
                      {label}
                    </button>
                  ))}
                </div>
                {!slots.length && <p className="muted">No hay horarios disponibles.</p>}
              </div>
            )}
            {bookMode && selectedDate && selectedTime && (
              <BookingForm
                date={format(selectedDate, "eeee d 'de' LLLL yyyy", { locale: es })}
                time={format(selectedTime, 'HH:mm')}
                onSubmit={handleConfirm}
                onCancel={()=>{ setBookMode(false); setSelectedTime(null); }}
              />
            )}
          </div>

          <div className="card">
            <h3>Tus pr?ximas citas</h3>
            <AppointmentList />
          </div>
        </section>

        <footer id="contacto" className="footer">
          <div className="container" style={{ padding:0 }}>
            <div>? {new Date().getFullYear()} SPA Serenidad ? Todos los derechos reservados</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
