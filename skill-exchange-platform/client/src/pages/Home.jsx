import { useState, useEffect } from "react";
import "./Home.css";

const Home = ({ isLoggedIn }) => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Exchange Skills, Not Money</h1>
          <p>
            Learn new skills from passionate people who want to learn what you
            know. No money needed, just mutual growth.
          </p>
          {!isLoggedIn && (
            <div className="hero-actions">
              <a href="/register" className="btn btn-primary">
                Get Started
              </a>
              <a href="/login" className="btn btn-secondary">
                Sign In
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="features-section">
        <h2>How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">1</div>
            <h3>Create Profile</h3>
            <p>Sign up and tell us about yourself</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">2</div>
            <h3>Add Skills</h3>
            <p>Add skills you can teach and want to learn</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">3</div>
            <h3>Find Matches</h3>
            <p>Discover people with complementary skills</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">4</div>
            <h3>Connect</h3>
            <p>Send requests and start exchanging knowledge</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">5</div>
            <h3>Learn</h3>
            <p>Schedule sessions and learn from each other</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">6</div>
            <h3>Rate & Review</h3>
            <p>Share your experience and help others</p>
          </div>
        </div>
      </section>

      <section className="skills-section">
        <h2>Popular Skills</h2>
        <div className="skills-showcase">
          <div className="skill-showcase-item teaching">
            <h4>Popular to Teach</h4>
            <ul>
              <li>Programming (Python, JavaScript, Java)</li>
              <li>Data Science & Machine Learning</li>
              <li>Web Development</li>
              <li>Digital Marketing</li>
              <li>Photography</li>
            </ul>
          </div>
          <div className="skill-showcase-item learning">
            <h4>Popular to Learn</h4>
            <ul>
              <li>Music & Guitar</li>
              <li>Languages (Spanish, French, Mandarin)</li>
              <li>Design & UX</li>
              <li>Business & Entrepreneurship</li>
              <li>Fitness & Health</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <h2>Success Stories</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p className="testimonial-text">
              "I taught Python and learned Guitar. Best exchange ever!"
            </p>
            <p className="testimonial-author">- Alice M.</p>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">
              "Found an amazing programming mentor who wanted to learn music.
              Win-win!"
            </p>
            <p className="testimonial-author">- Bob K.</p>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">
              "This platform changed how I learn. No pressure, just genuine
              knowledge exchange."
            </p>
            <p className="testimonial-author">- Carol L.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Learning?</h2>
        <p>Join thousands of people exchanging skills and growing together</p>
        {!isLoggedIn && (
          <a href="/register" className="btn btn-primary btn-large">
            Sign Up Now
          </a>
        )}
      </section>
    </div>
  );
};

export default Home;
