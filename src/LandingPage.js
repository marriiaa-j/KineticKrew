import React, { useState, useEffect } from 'react';
import './LandingPage.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CircleCheck } from 'lucide-react';
import heroImage from './kinetickrew-hero.jpeg';
/**
 * @file LandingPage.js
 * @description Frontend landing page for the KineticKrew
 * fitness tracking website. Provides an introduction to
 * the platform, navigation links, sign-in and sign-up
 * options, and information about workouts, features,
 * community, and the website.
 *
 * @author May
 * @date 2026-11-13
 */

/**
 * LandingPage component for the KineticKrew fitness tracking system.
 *
 * Displays the initial page that users see when visiting
 * the website. Includes a navigation bar, hero section,
 * workout information, features, community section,
 * about section, and footer.
 *
 * Uses React Router Link components to navigate users
 * to the sign-in, sign-up, and landing pages.
 * Navigation links also allow users to move between
 * different sections of the landing page.
 *
 * @component
 * @returns {React.JSX.Element} The landing page interface.
 */

function LandingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Controls the logout success banner.
  const [showLogoutBanner, setShowLogoutBanner] = useState(false);

  // Displays the banner after returning from logout.
  useEffect(() => {
    if (location.state?.logoutSuccess) {
      setShowLogoutBanner(true);

      // Clears the logout status to prevent repeated messages.
      navigate(location.pathname, {
        replace: true,
        state: null
      });
    }
  }, [location.state, location.pathname, navigate]);

  // Automatically hides the banner after 5 seconds.
  useEffect(() => {
    if (!showLogoutBanner) return;

    const timer = setTimeout(() => {
      setShowLogoutBanner(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showLogoutBanner]);

  return (
    <div className="landing-page" id="home">

      {/* Logout Success Banner */}
      {showLogoutBanner && (
        <div className="landing-logout-banner" role="status">
          <CircleCheck size={24} />
          <span>You have successfully logged out.</span>
        </div>
      )}

      {/* Navigation bar */}
      <nav className="landing-navibar">

        {/* Website logo and name */}
        <div className="landing-name">
          <Link to="/landingpage">
            <span className="name-kinetic">Kinetic</span>
            <span className="name-krew">Krew</span>
          </Link>
        </div>

        {/* Navigation links */}
        <div className="landing-navi-links">
          <a href="#home">Home</a>
          <a href="#workouts">Workouts</a>
          <a href="#features">Features</a>
          <a href="#community">Community</a>
          <a href="#about">About Us</a>
        </div>

        {/* Sign-in and sign-up buttons */}
        <div className="landing-auth-buttons">
          <Link to="/SignIn" className="landing-signin-button">
            Sign In
          </Link>

          <Link to="/signup" className="landing-signup-button">
            Sign Up
          </Link>
        </div>

      </nav>

        {/* Hero section */}
      <section className="landing-hero">

        <div className="landing-hero-content">
          <h1>
            Your Fitness Journey
            <span> Starts Here.</span>
          </h1>

          <p>
            Achieve your fitness goals with personalized workouts,
            progress tracking, and a community that keeps you motivated.
          </p>

          <Link to="/signup" className="landing-getstarted-button">
            Get Started →
          </Link>
        </div>

        <div className="landing-hero-image">
          <img
            src={heroImage}
            alt="Woman strength training with dumbbells"
          />
        </div>

      </section>

        {/* Workouts section */}
      <section id="workouts" className="landing-section">
        <h2>Explore Workouts</h2>
        <p>
          Discover workouts designed to help you build strength,
          improve endurance, and stay active.
        </p>
      </section>

        {/* Features section */}
      <section id="features" className="landing-section">
        <h2>Our Features</h2>
        <p>
          Track your progress, set fitness goals, and explore
          personalized workout recommendations.
        </p>
      </section>

        {/* Community section */}
      <section id="community" className="landing-section">
        <h2>Join Our Community</h2>
        <p>
          Stay motivated, connect with others, and work toward
          your fitness goals together.
        </p>
      </section>

        {/* About section */}
      <section id="about" className="landing-section">
        <h2>About KineticKrew</h2>
        <p>
          KineticKrew is a fitness tracking platform designed
          to make your fitness journey easier and more enjoyable.
        </p>
      </section>

        {/* Footer */}
      <footer className="landing-footer">
        <p>© 2026 KineticKrew. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default LandingPage;