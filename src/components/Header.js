import React from "react";
import { Link, useLocation } from "react-router-dom";

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "24px 48px 18px 48px",
    background: "#fff",
    borderBottom: "1px solid #f2eee9",
  },
  logo: {
    fontFamily: "serif",
    fontWeight: "bold",
    fontSize: "2rem",
    color: "#8B4B11",
    letterSpacing: "2px",
    textDecoration: "none", // Remove underline for logo link
    cursor: "pointer",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
    fontFamily: "serif",
  },
  navLink: {
    color: "#7a5223",
    fontSize: "1rem",
    textDecoration: "none",
    padding: "4px 0",
    fontWeight: 400,
    transition: "color 0.2s",
  },
  navLinkActive: {
    color: "#A45A1E",
    fontWeight: 600,
    borderBottom: "2px solid #A45A1E",
  },
  addButton: {
    marginLeft: "32px",
    padding: "10px 24px",
    backgroundColor: "#8B4B11",
    color: "#fff",
    border: "none",
    borderRadius: "22px",
    fontWeight: "bold",
    fontSize: "1rem",
    cursor: "pointer",
    fontFamily: "serif",
    boxShadow: "0 2px 8px rgba(139,75,17,0.06)",
    transition: "background 0.2s",
  },
};

const Header = () => {
  const location = useLocation();
  
  // Function to check if current path matches the link
  const isActive = (path) => location.pathname === path;
  
  return (
    <header style={styles.header}>
      {/* Logo that navigates to home page */}
      <Link to="/" style={styles.logo}>
        COFFEE &amp; COZY
      </Link>
      
      <nav style={styles.nav}>
        <Link 
          to="/reviews" 
          style={{
            ...styles.navLink,
            ...(isActive('/reviews') ? styles.navLinkActive : {})
          }}
        >
          REVIEWS
        </Link>
        
        <Link 
          to="/books" 
          style={{
            ...styles.navLink,
            ...(isActive('/books') ? styles.navLinkActive : {})
          }}
        >
          BOOKS
        </Link>
        
        <Link 
          to="/lists" 
          style={{
            ...styles.navLink,
            ...(isActive('/lists') ? styles.navLinkActive : {})
          }}
        >
          LISTS
        </Link>
        
        <Link 
          to="/about" 
          style={{
            ...styles.navLink,
            ...(isActive('/about') ? styles.navLinkActive : {})
          }}
        >
          ABOUT
        </Link>
        
        <Link 
          to="/contact" 
          style={{
            ...styles.navLink,
            ...(isActive('/contact') ? styles.navLinkActive : {})
          }}
        >
          CONTACT
        </Link>
        
        <Link to="/add-review">
          <button style={styles.addButton}>Add a Review</button>
        </Link>
      </nav>
    </header>
  );
};

export default Header;