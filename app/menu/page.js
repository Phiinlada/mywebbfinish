"use client";

import React, { useState, useEffect } from "react";


export default function MenuPage() {
  
  const [activeTab, setActiveTab] = useState("thai");
  
  const [foodItems, setFoodItems] = useState({});
  
  const [loading, setLoading] = useState(true);

 
  const tabs = [
    { id: "thai", label: "Thai" },
    { id: "american", label: "American" },
    { id: "italian", label: "Italian" },
    { id: "indian", label: "Indian" },
    { id: "japanese", label: "Japanese" },
    { id: "drinks_and_desserts", label: "Drinks & Desserts" },
  ];

  
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("https://api.jsonbin.io/v3/b/67f98c088a456b79668780d0");
        const json = await res.json();

        
        const rawData = json.record.record;

        
        const formatted = {};
        rawData.forEach((cat) => {
          const key = cat.category.toLowerCase().replace(/\s+/g, '').replace('&', '_and_');
          formatted[key] = cat.items.map((item) => ({
            label: item.name,
            img: item.image,
          }));
        });

        
        setFoodItems(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch menu data:", error);
      }
    };

    fetchMenu(); 
  }, []); 

  return (
    <main
      style={{
        fontFamily: "sans-serif",
        padding: "2rem",
        backgroundColor: "#fff",
      }}
    >
      
      <div
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          backgroundColor: " #795548",
          padding: "1rem",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ color: "white", margin: 0 }}>MENU</h1>
      </div>

     
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)} 
            style={{
              backgroundColor: activeTab === tab.id ? "#795548" : "#eee",
              color: activeTab === tab.id ? "#fff" : "#000",
              padding: "0.75rem 1.5rem",
              borderRadius: "10px",
              border: activeTab === tab.id ? "2px solid black" : "none",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      
      {loading ? (
      
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        
        <FoodSection
          title={tabs.find((t) => t.id === activeTab)?.label}
          items={foodItems[activeTab] || []}
        />
      )}
    </main>
  );
}


function FoodSection({ title, items }) {
  return (
    <section>
     
      <h2
        style={{
          color: "#795548",
          fontSize: "2rem",
          marginBottom: "1rem",
        }}
      >
        {title}
      </h2>

     
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {items.map((item, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <img
              src={item.img}
              alt={item.label}
              style={{
                width: "100%",
                height: "150px",     
                objectFit: "cover",     
                borderRadius: "10px",
              }}
             
              
            />
           
            <p
              style={{
                marginTop: "0.5rem",
                color: "#795548",
                fontWeight: "bold",
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
