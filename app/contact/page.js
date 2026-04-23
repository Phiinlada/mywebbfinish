// app/contact/page.js
export default function ContactPage() {
  return (
    <div style={styles.container}>
      
      <h1 style={styles.heading}>Contact Us</h1>

      <div style={styles.infoContainer}>
        <div style={styles.infoBox}>
          <h3>Address</h3>
          <p>123 Main Street<br />Bangkok, Thailand 10110</p>
        </div>
        
        <div style={styles.infoBox}>
          <h3>Email</h3>
          <p>info@rsu.ac.th</p>
        </div>
        
        <div style={styles.infoBox}>
          <h3>Phone</h3>
          <p>+66 2 123 4567</p>
        </div>
      </div>

      <form style={styles.form}>
        
        <input type="text" placeholder="Your Name" required style={styles.input} />
        
        <input type="email" placeholder="Your Email" required style={styles.input} />
        
        <textarea placeholder="Your Message" rows="5" required style={styles.textarea}></textarea>
        
        <button type="submit" style={styles.button}>Send Message</button>
      </form>

      <div style={styles.map}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18..."
          width="100%"  
          height="100%" 
          style={{ border: 0, borderRadius: "10px" }} 
          allowFullScreen=""  
          loading="lazy"  
        ></iframe>
      </div>
    </div>
  );
}


const styles = {
  container: {
    maxWidth: '900px', 
    margin: '50px auto', 
    padding: '20px', 
    backgroundColor: '#fff', 
    borderRadius: '10px', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
    fontFamily: 'Segoe UI, sans-serif', 
  },
  heading: {
    textAlign: 'center', 
    color: '#333', 
  },
  infoContainer: {
    display: 'flex', 
    justifyContent: 'space-between', 
    flexWrap: 'wrap', 
    marginBottom: '30px', 
    color: 'black', 
  },
  infoBox: {
    flex: '1', 
    minWidth: '250px', 
    padding: '10px', 
    color: 'black', 
  },
  form: {
    marginTop: '20px', 
  },
  input: {
    width: '100%',
    padding: '12px', 
    margin: '10px 0', 
    border: '1px solid #ccc', 
    borderRadius: '6px', 
    color: 'black', 
  },
  textarea: {
    width: '100%', 
    padding: '12px', 
    margin: '10px 0', 
    border: '1px solid #ccc', 
    borderRadius: '6px',
    color: 'black', 
  },
  button: {
    padding: '12px 25px', 
    backgroundColor: '#007BFF', 
    color: 'white', 
    border: 'none', 
    borderRadius: '6px', 
    cursor: 'pointer', 
  },
  map: {
    marginTop: '30px', 
    width: '100%', 
    height: '300px', 
  },
};

