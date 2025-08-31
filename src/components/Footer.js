import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
  siteFooter: {
    backgroundColor: '#2a2a2a',
    color: '#a9a9a9',
    padding: '60px 5%',
    fontFamily: "'Inter', 'Arial', sans-serif",
    fontSize: '0.9em',
  },
  footerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '40px',
    maxWidth: '1100px',
    margin: '0 auto',
    paddingBottom: '40px',
    // Simple responsive handling
    flexWrap: 'wrap',
  },
  footerColumn: {
    flex: 1,
    minWidth: '200px',
  },
  footerColumnH4: {
    fontFamily: "'Georgia', serif",
    color: '#ffffff',
    letterSpacing: '0.1em',
    fontWeight: 'normal',
    marginTop: '0',
    marginBottom: '20px',
    fontSize: '1em',
  },
  footerColumnUl: {
    listStyle: 'none',
    padding: '0',
    margin: '0',
  },
  footerColumnLi: {
    marginBottom: '12px',
  },
  footerColumnA: {
    color: 'inherit',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
  },
  footerColumnAHover: {
    color: '#ffffff',
  },
  socialIcons: {
    display: 'flex',
    gap: '15px',
    marginTop: '10px',
  },
  socialIconsA: {
    display: 'inline-block',
    border: '1px solid #a9a9a9',
    width: '30px',
    height: '30px',
    lineHeight: '30px',
    textAlign: 'center',
    borderRadius: '50%',
    fontFamily: "'Georgia', serif",
    color: '#a9a9a9',
    textDecoration: 'none',
    transition: 'border-color 0.3s ease, color 0.3s ease',
  },
  socialIconsAHover: {
    borderColor: '#ffffff',
    color: '#ffffff',
  },
  footerSeparator: {
    height: '1px',
    backgroundColor: '#444',
    border: 'none',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  footerBottomBar: {
    paddingTop: '30px',
    textAlign: 'center',
    fontSize: '0.8em',
    color: '#777',
    maxWidth: '1100px',
    margin: '0 auto',
  },
};

function Footer() {
  const [hoveredLink, setHoveredLink] = React.useState(null);
  const [hoveredSocial, setHoveredSocial] = React.useState(null);

  const handleLinkHover = (linkId) => {
    setHoveredLink(linkId);
  };

  const handleLinkLeave = () => {
    setHoveredLink(null);
  };

  const handleSocialHover = (socialId) => {
    setHoveredSocial(socialId);
  };

  const handleSocialLeave = () => {
    setHoveredSocial(null);
  };

  const getLinkStyle = (linkId) => ({
    ...styles.footerColumnA,
    ...(hoveredLink === linkId ? styles.footerColumnAHover : {}),
  });

  const getSocialStyle = (socialId) => ({
    ...styles.socialIconsA,
    ...(hoveredSocial === socialId ? styles.socialIconsAHover : {}),
  });

  return (
    <footer style={styles.siteFooter}>
      <div style={styles.footerContent}>
        <div style={styles.footerColumn}>
          <h4 style={styles.footerColumnH4}>COMPANY</h4>
          <ul style={styles.footerColumnUl}>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/about" 
                style={getLinkStyle('about')}
                onMouseEnter={() => handleLinkHover('about')}
                onMouseLeave={handleLinkLeave}
              >
                ABOUT US
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/careers" 
                style={getLinkStyle('careers')}
                onMouseEnter={() => handleLinkHover('careers')}
                onMouseLeave={handleLinkLeave}
              >
                CAREERS
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/terms" 
                style={getLinkStyle('terms')}
                onMouseEnter={() => handleLinkHover('terms')}
                onMouseLeave={handleLinkLeave}
              >
                TERMS
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/privacy" 
                style={getLinkStyle('privacy')}
                onMouseEnter={() => handleLinkHover('privacy')}
                onMouseLeave={handleLinkLeave}
              >
                PRIVACY
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/ads" 
                style={getLinkStyle('ads')}
                onMouseEnter={() => handleLinkHover('ads')}
                onMouseLeave={handleLinkLeave}
              >
                INTEREST BASED ADS
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/ad-preferences" 
                style={getLinkStyle('ad-preferences')}
                onMouseEnter={() => handleLinkHover('ad-preferences')}
                onMouseLeave={handleLinkLeave}
              >
                AD PREFERENCES
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/help" 
                style={getLinkStyle('help')}
                onMouseEnter={() => handleLinkHover('help')}
                onMouseLeave={handleLinkLeave}
              >
                HELP
              </Link>
            </li>
          </ul>
        </div>

        <div style={styles.footerColumn}>
          <h4 style={styles.footerColumnH4}>WORK WITH US</h4>
          <ul style={styles.footerColumnUl}>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/authors" 
                style={getLinkStyle('authors')}
                onMouseEnter={() => handleLinkHover('authors')}
                onMouseLeave={handleLinkLeave}
              >
                AUTHORS
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/advertise" 
                style={getLinkStyle('advertise')}
                onMouseEnter={() => handleLinkHover('advertise')}
                onMouseLeave={handleLinkLeave}
              >
                ADVERTISE
              </Link>
            </li>
            <li style={styles.footerColumnLi}>
              <Link 
                to="/blog" 
                style={getLinkStyle('blog')}
                onMouseEnter={() => handleLinkHover('blog')}
                onMouseLeave={handleLinkLeave}
              >
                AUTHORS & ADS BLOG
              </Link>
            </li>
          </ul>
        </div>

        <div style={styles.footerColumn}>
          <h4 style={styles.footerColumnH4}>CONNECT</h4>
          <div style={styles.socialIcons}>
            <a 
              href="https://facebook.com" 
              aria-label="Facebook" 
              target="_blank" 
              rel="noopener noreferrer"
              style={getSocialStyle('facebook')}
              onMouseEnter={() => handleSocialHover('facebook')}
              onMouseLeave={handleSocialLeave}
            >
              F
            </a>
            <a 
              href="https://twitter.com" 
              aria-label="Twitter" 
              target="_blank" 
              rel="noopener noreferrer"
              style={getSocialStyle('twitter')}
              onMouseEnter={() => handleSocialHover('twitter')}
              onMouseLeave={handleSocialLeave}
            >
              T
            </a>
            <a 
              href="https://instagram.com" 
              aria-label="Instagram" 
              target="_blank" 
              rel="noopener noreferrer"
              style={getSocialStyle('instagram')}
              onMouseEnter={() => handleSocialHover('instagram')}
              onMouseLeave={handleSocialLeave}
            >
              I
            </a>
            <a 
              href="https://linkedin.com" 
              aria-label="LinkedIn" 
              target="_blank" 
              rel="noopener noreferrer"
              style={getSocialStyle('linkedin')}
              onMouseEnter={() => handleSocialHover('linkedin')}
              onMouseLeave={handleSocialLeave}
            >
              L
            </a>
          </div>
        </div>
      </div>

      <div style={styles.footerSeparator}></div>

      <div style={styles.footerBottomBar}>
        <p>© 2025 COFFEE & COZY. ALL RIGHTS RESERVED. | DESIGNED BY SAMRUDHI B</p>
      </div>
    </footer>
  );
}

export default Footer;