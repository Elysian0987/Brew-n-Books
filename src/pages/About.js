import React from 'react';

const styles = {
  pageContainer: {
    background: "linear-gradient(#f7f4ef 0%, #ede9e3 100%)",
    minHeight: "100vh",
    padding: "32px",
    fontFamily: "serif",
  },
  pageHeader: {
    textAlign: "center",
    marginBottom: "48px",
  },
  pageTitle: {
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#473629",
    margin: "0",
  },
  aboutContent: {
    display: "flex",
    alignItems: "flex-start",
    gap: "50px",
    maxWidth: "1100px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 2px 16px rgba(120,80,40,0.08)",
    padding: "48px",
  },
  aboutImage: {
    flex: 1,
  },
  aboutImageImg: {
    width: "100%",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  aboutText: {
    flex: 2,
  },
  aboutTextH2: {
    fontSize: "2.2em",
    marginTop: "0",
    marginBottom: "24px",
    color: "#473629",
    fontFamily: "serif",
  },
  aboutTextP: {
    lineHeight: "2",
    fontSize: "1.1em",
    color: "#675a49",
    marginBottom: "24px",
    fontFamily: "serif",
  },
  // Responsive styles for mobile
  responsiveContainer: {
    "@media (max-width: 768px)": {
      flexDirection: "column",
      gap: "32px",
      padding: "32px 24px",
    }
  }
};

function About() {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>About the Curator</h1>
      </div>
      
      <div style={{
        ...styles.aboutContent,
        // Simple responsive handling
        flexDirection: window.innerWidth <= 768 ? "column" : "row",
        gap: window.innerWidth <= 768 ? "32px" : "50px",
        padding: window.innerWidth <= 768 ? "32px 24px" : "48px"
      }}>
        <div style={styles.aboutImage}>
          <img 
            src="/img/Author.jpg" 
            alt="The blog author" 
            style={styles.aboutImageImg}
          />  
        </div>
        
        <div style={styles.aboutText}>
          <h2 style={styles.aboutTextH2}>Hello, I'm Samrudhi.</h2>
          
          <p style={styles.aboutTextP}>
            Welcome to Coffee & Cozy, my personal corner of the internet dedicated to the magic of storytelling. 
            As a lifelong reader and a perpetual student based in the bustling city of Mumbai, I've always found 
            solace and adventure within the pages of a good book.
          </p>
          
          <p style={styles.aboutTextP}>
            This blog began as a simple project to document my reading journey, but it has grown into a space 
            where I can connect with fellow book lovers. Here, I share my honest thoughts on the books that move me, 
            challenge me, and stay with me long after I've turned the final page.
          </p>
          
          <p style={{...styles.aboutTextP, marginBottom: "0"}}>
            My taste is eclectic, spanning from contemporary fiction and gripping thrillers to timeless classics 
            and thought-provoking non-fiction. My goal is simple: to help you find your next favorite story. 
            So please, grab a warm drink, get cozy, and let's talk about books.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;