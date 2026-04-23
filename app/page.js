export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh", 
        backgroundImage: "url('/mm.jpg')", 
        backgroundSize: "cover", 
        backgroundPosition: "center", 
        backgroundRepeat: "no-repeat", 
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
        
        <section
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            marginTop: "2rem",
            textAlign: "center",
            minHeight: "100vh",
          }}
        >
          <div style={{ maxWidth: "50%" }}>
            <h1
              style={{
                fontSize: "3rem",
                lineHeight: "1.3",
                fontFamily: "Playfair",
              }}
            >
              Enjoy your <span style={{ color: "orange" }}>Delicious Food</span>
              <br />
              in <span style={{ color: "orange" }}>DineSphere</span>
            </h1>
            <p style={{ marginTop: "1rem", fontSize: "1.5rem" }}>
              ลิ้มรสความอร่อย ในโลกแห่ง DineSphere
            </p>
          </div>
        </section>

        <section style={sectionFullWidthStyle("#fff")}>
          <h1
            style={{
              fontFamily: "Playfair",
              fontSize: "3rem",
              color: "#000",
              marginBottom: "1rem",
            }}
          >
            Basic with creative twists.
          </h1>
          <p
            style={{
              fontWeight: "bold",
              fontSize: "1rem",
              color: "#000",
            }}
          >
            EVERY DISH SERVED IS A FUSION OF CULTURE, PLACE, AND TASTE THAT
            INVITES YOU TO EXPLORE.
          </p>
        </section>

        <section
          style={{
            display: "flex",
            flexDirection: "row",
            width: "100%",
            minHeight: "100vh",
          }}
        >
          <div
            style={{
              width: "50%",
              backgroundColor: "#795548", 
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              writingMode: "vertical-rl",
              textOrientation: "upright",
              fontFamily: "Playfair",
              fontSize: "3.5rem",
              fontWeight: "bold",
              padding: "2rem",
              color: "#FFCC66",
            }}
          >
            Sphere<br />Dine
          </div>

          <div
            style={{
              width: "50%",
              backgroundColor: "#efebe9",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ marginBottom: "2rem", color: "#000" }}>
              <h2
                style={{
                  fontFamily: "Playfair",
                  fontSize: "2rem",
                  marginBottom: "1rem",
                }}
              >
                Dine Sphere
              </h2>
              <p>เปิดประสบการณ์ความอร่อย</p>
              <p>แบบอินเตอร์ กับเมนูที่คัดสรรจาก</p>
              <p>หลากหลายวัฒนธรรมอาหาร</p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.5rem",
              }}
            >
              <img src="/Cheeseburger.png" alt="" style={imgStyle} />
              <img src="/Bruschetta.png" alt="" style={imgStyle} />
              <img src="/Fried-Chicken.png" alt="" style={imgStyle} />
              <img src="/Pepperoni Pizza.jpg" alt="" style={imgStyle} />
              <img src="/Takoyaki.jpg" alt="" style={imgStyle} />
              <img src="/Chicken Tikka Masala.png" alt="" style={imgStyle} />
            </div>
          </div>
        </section>

        <section style={sectionFullWidthStyle("#d7ccc8")}>
          <p
            style={{
              fontWeight: "bold",
              fontSize: "1rem",
              color: "#000",
            }}
          >
            LIFE IS A MARKET, COLORFUL AND BUSY, WITH NEW TASTES WAITING AT EVERY CORNER.
          </p>
        </section>

        <section style={sectionFullWidthStyle("#fff")}>
          <div
            style={{
              position: "relative",
              display: "inline-block",
              maxWidth: "600px",
              width: "100%",
              marginBottom: "4rem",
            }}
          >
            <img
              src="/khaosoi.jpg"
              alt="Khao Soi"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "10px",
              }}
            />
            <h2
              style={{
                position: "absolute",
                top: "-20%",
                left: "30%",
                color: "#993333",
                fontSize: "2rem",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
              }}
            >
              Best Seller
            </h2>
          </div>

          <div
            style={{
              fontWeight: "bold",
              fontSize: "1rem",
              color: "#000",
            }}
          >
            <p>Khaosoi ข้าวซอยไก่</p>
            <p>
              น้ำแกงเข้มข้น หอมเครื่องเทศ เส้นนุ่ม ไก่เปื่อยละลายในปาก
              เด็ดจนต้องซดหมดชาม ไม่ลองคือพลาด!
            </p>
          </div>
        </section>

        <div
          style={{
            padding: "2rem",
            backgroundColor: "#fff",
            color: "#333",
            marginTop: "3rem",
            borderRadius: "8px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2>Recomment Menu</h2>
          <p>ลองชิมเมนูใหม่ ๆ ที่เราเตรียมไว้สำหรับคุณ</p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "2rem",
            }}
          >
            <MenuItem img="/Naan.jpg" label="Naan" />
            <MenuItem img="/MozzarelladiBufala.jpg" label="Mozzarella di Bufala" />
            <MenuItem img="/Raita.jpg" label="Raita" />
          </div>
        </div>

       
        <footer
          style={{
            textAlign: "center",
            padding: "2rem",
            fontSize: "1.2rem",
            color: "#ffffff",
            backgroundColor: "#5d4037",
            marginTop: "3rem",
          }}
        >
          Flavors you won’t forget — only at our place.
          <p>DineSphere🍽</p>
        </footer>
      </div>
    </main>
  );
}


function MenuItem({ img, label }) {
  return (
    <div style={{ width: "30%", textAlign: "center" }}>
      <img src={img} alt={label} style={{ width: "100%", borderRadius: "8px" }} />
      <p>{label}</p>
    </div>
  );
}


const imgStyle = {
  width: "100%",
  height: "120px",
  objectFit: "cover",
  borderRadius: "8px",
};


const sectionFullWidthStyle = (bg) => ({
  backgroundColor: bg,
  padding: "4rem 2rem",
  textAlign: "center",
  width: "100vw",
  position: "relative",
  left: "50%",
  right: "50%",
  marginLeft: "-50vw",
  marginRight: "-50vw",
});
 