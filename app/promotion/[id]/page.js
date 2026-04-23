export default function PromotionDetailPage({ params }) {
  const { id } = params;

  const promotionDetails = {
    "1": {
      title: "Birthday’s Cake Chocolate Chiffon",
      tagline: "🎂 ฉลองวันเกิดแสนหวาน ด้วยเค้กช็อกโกแลตชิฟฟอนเนื้อนุ่มละมุนลิ้น",
      description: "เสิร์ฟฟรีสำหรับลูกค้าที่มีวันเกิดในเดือนนี้!",
      image: "/h.jpg",
      color: "rgb(234, 99, 99)",
    },
    "2": {
      title: "Berry Drinks (เครื่องดื่มเบอร์รี่หลากรส)",
      tagline: "🍓 เติมความสดชื่น กับเมนูเบอร์รี่สุดพิเศษ",
      description: "น้ำผลไม้และโยเกิร์ตปั่น รสชาติเปรี้ยวหวานลงตัว พร้อมเสิร์ฟแล้ววันนี้!",
      image: "/b.jpg",
      color: "rgb(231, 168, 91)",
    },
    "3": {
      title: "Passion Fruit Soda (น้ำเสาวรสโซดา)",
      tagline: "🍹 สดชื่นทุกแก้ว ในราคาสบายกระเป๋า",
      description: "โปรโมชั่นพิเศษประจำเดือน กับน้ำเสาวรสโซดาสูตรพิเศษ แค่ 69 บาทเท่านั้น!",
      image: "/f.jpg",
      color: "rgb(116, 199, 116)",
    },
    "4": {
      title: "เมนูพิเศษประจำเดือนพฤศจิกายน",
      tagline: "🍜 ลดทันที 10% เมื่อสั่งเมนูแนะนำ",
      description: "และรับฟรีเมนูทานเล่นเมื่อใช้จ่ายครบ 1,000 บาท!",
      image: "/p.jpg",
      color: "rgb(201, 91, 190)",
    },
    "5": {
      title: "Check-In รับฟรี Strawberry Soda",
      tagline: "📱 แค่ถ่ายรูปเกี่ยวกับร้านเราแบบใดก็ได้ลงทางช่องทางโซเชียลมีเดียส่วนตัว ก็ได้เครื่องดื่มฟรี!",
      description: "โชว์หน้าจอ รับไปเลย Strawberry Soda ฟรีทันที เฉพาะเดือนนี้!",
      image: "/c.jpg",
      color: "rgb(236, 105, 184)",
    },
    "6": {
      title: "Summer Promo is Here",
      tagline: "🍦 ดับร้อนด้วยไอศกรีมวนิลาเนื้อเนียนนุ่ม",
      description: "พิเศษเฉพาะหน้าร้อนนี้เท่านั้น ลองชิมแล้วจะติดใจ!",
      image: "/sum.jpg",
      color: "rgb(191, 149, 108)",
    },
    "7": {
      title: "เซตสุดคุ้ม 289 บาท",
      tagline: "🍽️ เลือกอร่อยได้ 1 เมนูหลัก + 1 เครื่องดื่ม",
      description: "จากเมนูสุดฮิตของร้าน คุ้มกว่านี้ไม่มีอีกแล้ว!",
      image: "/set.jpg",
      color: "rgb(236, 127, 142)",
    },
    "8": {
      title: "TAIYAKI BUDDY DEAL",
      tagline: "🐟 ซื้อ 1 แถม 1 ไทยากิไส้แน่น",
      description: "ซื้อ 1 ชิ้น แถมฟรีอีก 1 ชิ้นทันที! เฉพาะช่วงโปรโมชั่นเท่านั้น",
      image: "/tai.jpg",
      color: "rgb(97, 159, 209)",
    },
  };

  const promo = promotionDetails[id];

  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <img
        src={promo.image}
        alt={promo.title}
        style={{
          width: "80%",
          maxWidth: "600px",
          borderRadius: "12px",
          marginBottom: "2rem",
        }}
      />
      <h1 style={{ fontSize: "2.2rem", color: promo.color, textAlign: "center" }}>
        {promo.title}
      </h1>
      {promo.tagline && (
        <p
          style={{
            fontSize: "1.3rem",
            fontWeight: "bold",
            color: "#333",
            textAlign: "center",
            marginTop: "1rem",
          }}
        >
          {promo.tagline}
        </p>
      )}
      {promo.description && (
        <p
          style={{
            fontSize: "1.1rem",
            color: "#555",
            textAlign: "center",
            maxWidth: "650px",
            marginTop: "0.5rem",
          }}
        >
          {promo.description}
        </p>
      )}
    </main>
  );
}
