"use client";
import React from "react";
import Link from "next/link";

export default function PromotionsPage() {
  const promotions = [
    {
      id: "1",
      img: "/h.jpg",
      text: "โปรโมชั่นวันเกิด",
      color: "rgb(234, 99, 99)",
    },
    {
      id: "2",
      img: "/b.jpg",
      text: "โปรโมชั่นสำหรับสายสุขภาพ",
      color: "rgb(231, 168, 91)",
    },
    {
      id: "3",
      img: "/f.jpg",
      text: "โปรโมชั่นน้ำพิเศษประจำเดือน",
      color: "rgb(116, 199, 116)",
    },
    {
      id: "4",
      img: "/p.jpg",
      text: "โปรโมชั่นส่วนลดประจำเดือน",
      color: "rgb(201, 91, 190)",
    },
    {
      id: "5",
      img: "/c.jpg",
      text: "โปรโมชั่นCheck in รับฟรี",
      color: "rgb(236, 105, 184)",
    },
    {
      id: "6",
      img: "/sum.jpg",
      text: "โปรโมชั่นช่วงฤดูร้อน",
      color: "rgb(191, 149, 108)",
    },
    {
      id: "7",
      img: "/set.jpg",
      text: "โปรโมชั่นเซตสุดคุ้ม",
      color: "rgb(236, 127, 142)",
    },
    {
      id: "8",
      img: "/tai.jpg",
      text: "โปรโมชั่น1แถม1",
      color: "rgb(97, 159, 209)",
    },
  ];

  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "black",
          fontSize: "2.5rem",
          marginBottom: "1rem",
          textAlign: "center",
        }}
      >
        🎉 โปรโมชั่นพิเศษ
      </h1>
      <p
        style={{
          color: "black",
          fontSize: "1.2rem",
          marginBottom: "2rem",
          textAlign: "center",
        }}
      >
        รวมดีลเด็ด อร่อยคุ้มค่า รอคุณอยู่!
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2rem",
          width: "100%", 
        }}
      >
        {promotions.map((promo) => (
          <div
            key={promo.id}
            style={{
              textAlign: "center",
              border: "1px solid #ddd",
              padding: "1rem",
              borderRadius: "10px",
            }}
          >
            <img
              src={promo.img}
              alt={promo.text}
              style={{ width: "100%", borderRadius: "12px" }}
            />
            <p
              style={{
                marginTop: "0.5rem",
                fontWeight: "bold",
                color: promo.color,
              }}
            >
              {promo.text}
            </p>
            <Link
              href={`/promotion/${promo.id}`}
              style={{
                display: "inline-block",
                marginTop: "0.5rem",
                backgroundColor: "#795548",
                color: "#fff",
                borderRadius: "6px",
                padding: "0.5rem 1rem",
                textDecoration: "none",
              }}
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
