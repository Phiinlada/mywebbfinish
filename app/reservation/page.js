'use client';
import { useEffect, useState } from 'react';

export default function ReservationPage() {
  const [form, setForm] = useState({ name: '', people: '', date: '', phone: '' });
  const [reservations, setReservations] = useState([]); 
  const [error, setError] = useState(''); 

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setForm((prev) => ({ ...prev, date: today })); 
  
    fetch('/api/reservation')
      .then((res) => res.json())
      .then((data) => setReservations(data))
      .catch((err) => console.error('Error fetching reservations:', err)); 
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError(''); 

    const totalPeople = reservations.reduce((sum, r) => sum + Number(r.people), 0);
    const newPeople = Number(form.people);
    
    if (isNaN(newPeople) || newPeople < 1 || newPeople > 10) {
      setError('จำนวนคนต้องอยู่ระหว่าง 1 ถึง 10 คน'); 
      return;
    }


   
    const res = await fetch('/api/reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form), 
    });

    if (res.ok) {
      
      const updated = await fetch('/api/reservation');
      const data = await updated.json(); 
      setReservations(data); 
      setForm({ ...form, name: '', people: '', phone: '' }); 
    } else {
      const error = await res.json();
      setError(error.error || 'จองไม่สำเร็จ'); 
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/mm.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 0,
        }}
      ></div>

      <div style={{ position: "relative", zIndex: 1, padding: "2rem" }}>
        <h1 style={{ fontSize: "3rem", textAlign: "center", fontFamily: "Playfair" }}>
          Reserve A <span style={{ color: "orange" }}>Table</span>
        </h1>

     
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#fff",
            color: "#000",
            borderRadius: "8px",
            padding: "2rem",
            maxWidth: "600px",
            margin: "2rem auto",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
           
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <input type="number" name="people" value={form.people} onChange={handleChange} placeholder="จำนวนคน (1-10)" required min="1" max="10" />
            <input type="date" name="date" value={form.date} readOnly />
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" required />
            {error && <p style={{ color: "red" }}>{error}</p>} {/* แสดง error หากมี */}
            <button type="submit" style={{ padding: "0.5rem", backgroundColor: "#ff9800", color: "#fff", border: "none", borderRadius: "4px" }}>
              Reserve a table
            </button>
          </div>
        </form>

        <section
          style={{
            backgroundColor: "#fff",
            color: "#000",
            borderRadius: "8px",
            padding: "2rem",
            maxWidth: "800px",
            margin: "0 auto",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ fontFamily: "Playfair", fontSize: "2rem", marginBottom: "1rem" }}>Reserve Name</h2>
          {reservations.length === 0 ? (
            <p>No reserve</p>
          ) : (
            reservations.map((r, index) => (
              <div key={index} style={{ marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
                <p><strong>#{index + 1}</strong> {r.name}</p> {/* แสดงชื่อคนจอง */}
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}