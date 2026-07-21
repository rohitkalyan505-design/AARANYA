"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [reservations, setReservations] = useState([]);
  const router = useRouter();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/all-reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data));
  }, []);

  useEffect(() => {
  const isAdmin = localStorage.getItem("admin");

  if (isAdmin !== "true") {
    router.push("/login");
  }
}, [router]);
  return (
    <>
  <video
    autoPlay
    muted
    loop
    playsInline
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: -2,
    }}
  >
    <source src="/videos/hero.mp4" type="video/mp4" />
  </video>

  <div
    style={{
      minHeight: "100vh",
      padding: "70px",
      maxWidth: "1200px",
      margin: "0 auto",
      color: "white",
    }}
  >
   <div
  style={{
    padding: "70px",
    maxWidth: "1200px",
    margin: "0 auto",
  }}
>
    <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  }}
>
  <button
    onClick={() => {
      localStorage.removeItem("admin");
      window.location.href = "/login";
    }}
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "12px 24px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "16px",
    }}
  >
    Logout
  </button>
</div>
      <h1
  style={{
    fontSize: "62px",
    fontWeight: "bold",
    color: "white",
    letterSpacing: "3px",
    marginBottom: "40px",
    textAlign: "center"
  }}
>
  AARANYA Admin Dashboard
</h1>
<div
  style={{
    marginBottom: "25px",
    display: "flex",
    justifyContent: "center",
  }}
>
  <input
    type="text"
    placeholder="Search by Name, Phone or Email..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "450px",
      padding: "15px",
      borderRadius: "12px",
      border: "2px solid #D4AF37",
      background: "rgba(0,0,0,0.6)",
      color: "white",
      fontSize: "18px",
      outline: "none",
    }}
  />
</div>

     <table
  cellPadding={20}
  style={{
    marginTop: "30px",
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(12px)",
    border: "2px solid rgba(212,175,55,0.6)",
    borderRadius: "16px",
    overflow: "hidden",
  }}
>
        <thead>
          <tr>
         <th style={{ padding: "20px", color: "#D4AF37", fontSize: "28px" }}>Name</th>
<th style={{ padding: "20px", color: "#D4AF37", fontSize: "28px" }}>Phone</th>
<th style={{ padding: "20px", color: "#D4AF37", fontSize: "28px" }}>Email</th>
<th style={{ padding: "20px", color: "#D4AF37", fontSize: "28px" }}>Date</th>
<th style={{ padding: "20px", color: "#D4AF37", fontSize: "28px" }}>Time</th>
<th
  style={{
    padding: "20px",
    color: "#D4AF37",
    fontSize: "28px",
  }}
>
  Guests
</th>
<th
  style={{
    padding: "20px",
    color: "#D4AF37",
    fontSize: "28px",
  }}
>
  Action
</th>
          </tr>
        </thead>

        <tbody>
         {reservations
  .filter((item: any) => {
    const text = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(text) ||
      item.phone?.toString().includes(text) ||
      item.email?.toLowerCase().includes(text)
    );
  })
  .map((item: any) => (
          <tr
  key={item.id}
  style={{
    borderBottom: "1px solid rgba(212,175,55,0.5)",
  }}
>
 <td style={{ padding: "20px", fontSize: "22px", color: "white", textAlign: "center" }}>{item.name}</td>
<td style={{ padding: "20px", fontSize: "22px", color: "white", textAlign: "center" }}>{item.phone}</td>
<td style={{ padding: "20px", fontSize: "22px", color: "white", textAlign: "center" }}>{item.email}</td>
<td style={{ padding: "20px", fontSize: "22px", color: "white", textAlign: "center" }}>{item.date}</td>
<td style={{ padding: "20px", fontSize: "22px", color: "white", textAlign: "center" }}>{item.time}</td>
<td
  style={{
    padding: "20px",
    color: "white",
    textAlign: "center",
  }}
>
  {item.guests}
</td>
<td style={{ padding: "20px", textAlign: "center" }}>
  <button

        onClick={async () => {
  const ok = confirm("Are you sure you want to delete this reservation?");

  if (!ok) return;

  await fetch("/api/delete-reservation", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: item.id,
    }),
  });

  window.location.reload();
}}
    
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "10px 18px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Delete
  </button>
</td>
</tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
    </>
  );
}