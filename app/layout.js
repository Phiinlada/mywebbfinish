import Link from "next/link";


export default function Layout({ children }) {
  
  const isHomePage = children.type?.name === "Home";

  return (
    <html lang="th">
      <head>
        <title>DineSphere</title>
      </head>

      <body
        style={{
          fontFamily: "sans-serif", 
          margin: 0,              
          padding: 0,             
        }}
      >
        <header
          style={{
            display: "flex",                        
            justifyContent: "space-between",        
            alignItems: "center",                   
            padding: "1rem",                       
            backgroundColor: isHomePage
              ? "rgba(0, 0, 0, 0)"                  
              : "rgba(0, 0, 0, 0.7)",               
            color: "#fff",                         
            position: "fixed",                     
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,                             
          }}
        >
           <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>
            🍽 DineSphere
          </div>

          <nav style={{ display: "flex", gap: "1.5rem", fontSize: "1rem" }}>
            <Link href="/" style={{ color: "#fff", textDecoration: "none" }}>
              Home
            </Link>
            {/*โปรโมชั่น*/}
            <Link
              href="/promotion"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Promotion
            </Link>
            {/* เมนู */}
            <Link
              href="/menu"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Menu
            </Link>
            {/* ติดต่อ*/}
            <Link
              href="/contact"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Contact
            </Link>
            {/* ปุ่มจองโต๊ะ*/}
           <Link
              href="/reservation"
              style={{
                backgroundColor: "#FFA500",         
                padding: "0.5rem 1rem",              
                borderRadius: "8px",                 
                color: "#fff",                       
                textDecoration: "none",              
                fontWeight: "bold",                  
              }}
            >
              Reserve
            </Link>
          </nav>
        </header>

        
        <main
          style={{
            minHeight: "100vh",                     
            paddingTop: "4rem",                    
            backgroundImage: isHomePage
              ? "url('/mm.jpeg')"                   
              : "none",                             
            backgroundSize: "cover",                
            backgroundPosition: "center",          
            backgroundRepeat: "no-repeat",          
            color: "#fff",                         
          }}
        >
          
          {children}
        </main>
      </body>
    </html>
  );
}
