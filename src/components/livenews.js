import React, { Component } from "react";
import "./LiveNews.css";

class LiveNews extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      error: null,
      searchQuery: "technology",
    };
  }

  componentDidMount() {
    this.fetchNews();
  }

  fetchNews = () => {
    const { searchQuery } = this.state;
    const API_KEY = "1f87596691214c7eb0c7973598f7a6a7";
    const API_URL = `https://newsapi.org/v2/everything?q=${searchQuery}&sortBy=publishedAt&language=en&apiKey=${API_KEY}`;

    this.setState({ loading: true, error: null });

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }
        return response.json();
      })
      .then((data) => {
        this.setState({
          articles: data.articles || [],
          loading: false,
        });
      })
      .catch((error) => {
        this.setState({
          error: error.message,
          loading: false,
        });
      });
  };

  handleSearchChange = (event) => {
    this.setState({ searchQuery: event.target.value });
  };

  handleSearch = () => {
    this.fetchNews();
  };

  render() {
    const { articles, loading, error, searchQuery } = this.state;

    return (
      <div className="live-news-container">
        <h1>📰 Live News Feed</h1>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search news..."
            value={searchQuery}
            onChange={this.handleSearchChange}
            className="search-input"
          />
          <button onClick={this.handleSearch} className="search-btn">
            Search
          </button>
        </div>

        {loading && <div className="loader">⏳ Loading news...</div>}

        {error && <div className="error-message">❌ Error: {error}</div>}

        {!loading && !error && (
          <div className="articles-grid">
            {articles.length > 0 ? (
              articles.map((article, index) => (
                <ArticleCard key={index} article={article} />
              ))
            ) : (
              <p className="no-articles">
                No articles found. Try a different search.
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
}

class ArticleCard extends Component {
  render() {
    const { article } = this.props;

    return (
      <div className="article-card">
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="article-image"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x200?text=No+Image";
            }}
          />
        )}
        <div className="article-content">
          <h2 className="article-title">{article.title}</h2>
          <p className="article-description">
            {article.description?.substring(0, 150) ||
              "No description available"}
            ...
          </p>
          <div className="article-footer">
            <span className="article-source">{article.source.name}</span>
            <span className="article-date">
              {new Date(article.publishedAt).toLocaleDateString()}
            </span>
          </div>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="read-more-btn"
          >
            Read More →
          </a>
        </div>
      </div>
    );
  }
}

export default LiveNews;
