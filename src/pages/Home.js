import React from 'react';
import { Coffee, BookOpen, Star } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to BrewedPages ☕📚</h1>
      <p>Where great books meet perfect coffee pairings</p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        <div style={{ 
          background: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <BookOpen size={48} style={{ color: '#8B4513' }} />
          <h3>Book Reviews</h3>
          <p>Honest reviews with the perfect coffee pairing for each read</p>
        </div>
        
        <div style={{ 
          background: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Coffee size={48} style={{ color: '#8B4513' }} />
          <h3>Coffee Pairings</h3>
          <p>Discover which brew complements your favorite genres</p>
        </div>
        
        <div style={{ 
          background: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Star size={48} style={{ color: '#8B4513' }} />
          <h3>Community</h3>
          <p>Share your own book and coffee combinations</p>
        </div>
      </div>
    </div>
  );
};

export default Home;