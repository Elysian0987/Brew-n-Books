import React, { useState } from "react";
import ReviewCard from "../components/ReviewCard"; // Import the separated component

// Sample reviews data
const reviewsData = [
  {
    id: 1,
    title: "Circe",
    author: "Madeline Miller",
    rating: 5.0,
    description: "A stunning reimagining of Greek mythology that brings the witch Circe to vivid life. Miller's prose is both lyrical and accessible, weaving a tale of transformation and power.",
    category: "Fiction",
    date: "Dec 15, 2023",
    year: 2018,
    coffeepairing: "Golden Honey Latte"
  },
  {
    id: 2,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    rating: 4.2,
    description: "A psychological thriller that keeps you guessing until the very end. The story of Alicia Berenson, who refuses to speak after allegedly murdering her husband.",
    category: "Mystery",
    date: "Dec 10, 2023",
    year: 2019,
    coffeepairing: "Dark Roast Espresso"
  },
  {
    id: 3,
    title: "Educated",
    author: "Tara Westover",
    rating: 4.8,
    description: "A powerful memoir about education, family, and the struggle between loyalty and independence. Westover's journey from a survivalist family to Cambridge is remarkable.",
    category: "Non-fiction",
    date: "Dec 5, 2023",
    year: 2018,
    coffeepairing: "Thoughtful French Press"
  },
  {
    id: 4,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    rating: 4.6,
    description: "A captivating story about a reclusive Hollywood icon who finally decides to tell her life story. Full of glamour, ambition, and unexpected love.",
    category: "Romance",
    date: "Nov 28, 2023",
    year: 2017,
    coffeepairing: "Vanilla Rose Latte"
  },
  {
    id: 5,
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    rating: 4.1,
    description: "A beautiful and haunting story told from the perspective of Klara, an Artificial Friend. Ishiguro explores what it means to love and be human.",
    category: "Fiction",
    date: "Nov 20, 2023",
    year: 2021,
    coffeepairing: "Ethereal Cold Brew"
  }
];

const styles = {
  container: {
    background: "linear-gradient(#f7f4ef 0%, #ede9e3 100%)",
    minHeight: "100vh",
    paddingTop: 32,
    fontFamily: "serif",
  },
  heading: {
    textAlign: "center",
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#473629",
    margin: "24px 0 0 0",
  },
  subtitle: {
    textAlign: "center",
    fontSize: "1.25rem",
    color: "#756c61",
    fontStyle: "italic",
    margin: "16px 0 48px 0",
  },
  filterCard: {
    maxWidth: "1100px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 2px 16px rgba(120,80,40,0.08)",
    padding: "32px 36px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: "1.5rem",
    color: "#473629",
  },
  filtersBar: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    marginTop: "8px",
    flexWrap: "wrap",
  },
  filterSection: {
    flex: 1,
    minWidth: "210px",
    display: "flex",
    flexDirection: "column",
    gap: "9px",
  },
  label: {
    color: "#675a49",
    fontSize: "1.1rem",
    marginBottom: "3px",
  },
  input: {
    padding: "11px 18px",
    border: "1.5px solid #e4e0da",
    borderRadius: "8px",
    fontSize: "1.1rem",
    background: "#faf8f6",
    width: "100%",
    fontFamily: "serif",
  },
  select: {
    padding: "11px 18px",
    border: "1.5px solid #e4e0da",
    borderRadius: "8px",
    fontSize: "1.1rem",
    background: "#faf8f6",
    width: "100%",
    fontFamily: "serif",
  },
  viewToggle: {
    display: "flex",
    alignItems: "center",
    gap: "0px",
    marginLeft: "auto",
  },
  toggleBtn: active => ({
    padding: "7px 28px",
    borderRadius: "11px",
    backgroundColor: active ? "#8B4B11" : "#f9f7f4",
    color: active ? "#fff" : "#675a49",
    fontWeight: active ? "bold" : "normal",
    fontSize: "1.08rem",
    border: "none",
    boxShadow: active ? "0 1px 4px rgba(139,75,17,0.11)" : "none",
    cursor: "pointer",
    marginRight: "3px",
    marginLeft: active ? "0" : "0",
    outline: "none",
    transition: "background 0.22s",
  }),
  resultsSection: {
    maxWidth: "1100px",
    margin: "32px auto",
    padding: "0 36px",
  },
  resultsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    color: "#473629",
  },
  resultsCount: {
    fontSize: "1.2rem",
    fontWeight: "bold",
  },
  sortSelect: {
    padding: "8px 16px",
    border: "1.5px solid #e4e0da",
    borderRadius: "8px",
    fontSize: "1rem",
    background: "#fff",
    fontFamily: "serif",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "24px",
    marginTop: "24px",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginTop: "24px",
  }
};

const GENRES = ["All Genres", "Fiction", "Non-fiction", "Mystery", "Fantasy", "Romance"];
const RATINGS = ["Any Rating", "1+", "2+", "3+", "4+", "5"];
const YEARS = ["Any Year", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "ratingDesc", label: "Highest Rating" },
  { value: "ratingAsc", label: "Lowest Rating" },
  { value: "titleAsc", label: "Title A-Z" },
];

function getSortedReviews(reviews, sortBy) {
  switch (sortBy) {
    case "newest":
      return [...reviews].sort((a, b) => new Date(b.date) - new Date(a.date));
    case "oldest":
      return [...reviews].sort((a, b) => new Date(a.date) - new Date(b.date));
    case "ratingDesc":
      return [...reviews].sort((a, b) => b.rating - a.rating);
    case "ratingAsc":
      return [...reviews].sort((a, b) => a.rating - b.rating);
    case "titleAsc":
      return [...reviews].sort((a, b) => a.title.localeCompare(b.title));
    default:
      return reviews;
  }
}

function filterReviews(reviews, filters) {
  return reviews.filter(review => {
    const matchesSearch = !filters.search || 
      review.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      review.author.toLowerCase().includes(filters.search.toLowerCase()) ||
      review.description.toLowerCase().includes(filters.search.toLowerCase());

    const matchesGenre = filters.genre === "All Genres" || review.category === filters.genre;
    
    const matchesRating = filters.rating === "Any Rating" || 
      review.rating >= parseFloat(filters.rating.replace("+", ""));
    
    const matchesYear = filters.year === "Any Year" || review.year === parseInt(filters.year);

    return matchesSearch && matchesGenre && matchesRating && matchesYear;
  });
}

export default function ReviewPage() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("Any Rating");
  const [year, setYear] = useState("Any Year");
  const [view, setView] = useState("Grid");
  const [sortBy, setSortBy] = useState("newest");

  const filters = { search, genre, rating, year };
  const filteredReviews = filterReviews(reviewsData, filters);
  const sortedReviews = getSortedReviews(filteredReviews, sortBy);

  return (
    <div style={styles.container}>
      <div style={styles.heading}>Reviews</div>
      <div style={styles.subtitle}>
        A collection of stories, thoughtfully reviewed.
      </div>
      
      <div style={styles.filterCard}>
        <div style={styles.cardTitle}>Find Your Next Great Read</div>
        <div style={styles.filtersBar}>
          <div style={styles.filterSection}>
            <span style={styles.label}>Search</span>
            <input
              style={styles.input}
              type="text"
              placeholder="Search by title, author, or keyword..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={styles.filterSection}>
            <span style={styles.label}>Genre</span>
            <select
              style={styles.select}
              value={genre}
              onChange={e => setGenre(e.target.value)}
            >
              {GENRES.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div style={styles.filterSection}>
            <span style={styles.label}>Minimum Rating</span>
            <select
              style={styles.select}
              value={rating}
              onChange={e => setRating(e.target.value)}
            >
              {RATINGS.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div style={styles.filterSection}>
            <span style={styles.label}>Publication Year</span>
            <select
              style={styles.select}
              value={year}
              onChange={e => setYear(e.target.value)}
            >
              {YEARS.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div style={styles.viewToggle}>
            <button
              style={styles.toggleBtn(view === "Grid")}
              onClick={() => setView("Grid")}
            >
              Grid
            </button>
            <button
              style={styles.toggleBtn(view === "List")}
              onClick={() => setView("List")}
            >
              List
            </button>
          </div>
        </div>
      </div>

      <div style={styles.resultsSection}>
        <div style={styles.resultsHeader}>
          <div style={styles.resultsCount}>
            Showing {sortedReviews.length} review{sortedReviews.length !== 1 ? 's' : ''}
          </div>
          <div>
            <label htmlFor="sort" style={{ marginRight: "8px", color: "#675a49" }}>Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={styles.sortSelect}
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={view === "Grid" ? styles.gridContainer : styles.listContainer}>
          {sortedReviews.map(review => (
            <ReviewCard key={review.id} review={review} viewType={view} />
          ))}
        </div>

        {sortedReviews.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            padding: "48px", 
            color: "#675a49",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "1.2rem", margin: "16px 0" }}>No reviews found matching your criteria.</p>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}