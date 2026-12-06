import {
  House,
  Dumbbell,
  ChartNoAxesColumn,
  Heart,
  Trophy,
  UsersRound,
  Settings,
  CircleHelp,
  Search,
  Bell,
  UserRound,
  LogOut,
  ChevronDown,
  CircleCheck,
  ArrowRight
} from 'lucide-react';

import './App.css';
import './Homepage.css';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardSections from './DashboardSections';

/**
 * @file Homepage.js
 * @description Frontend homepage dashboard for the KineticKrew
 * fitness tracking website. Provides sidebar navigation,
 * a workout search interface, notification display,
 * profile dropdown, logout confirmation, and welcome section.
 *
 * @author May
 * @date 2026-11-13
 */

/**
 * Homepage component for the KineticKrew fitness tracking system.
 *
 * React state variables:
 * - sidebarOpen: Controls sidebar visibility.
 * - profileOpen: Controls profile dropdown visibility.
 * - searchQuery: Stores the user's search input.
 * - searchMessage: Stores the search feedback message.
 * - notificationOpen: Controls notification dropdown visibility.
 * - showLogoutConfirm: Controls logout confirmation popup.
 * - logoutSuccess: Controls successful logout popup.
 * - logoutLoading: Tracks logout request progress.
 * - logoutError: Stores logout error messages.
 *
 * @component
 * @returns {React.JSX.Element} The homepage dashboard interface.
 */

function Homepage() {
  const navigate = useNavigate();

  // Controls whether the sidebar is expanded or collapsed.
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Controls whether the profile dropdown is displayed.
  const [profileOpen, setProfileOpen] = useState(false);

  // Stores the text entered in the search bar.
  const [searchQuery, setSearchQuery] = useState('');

  // Stores the message displayed after a search.
  const [searchMessage, setSearchMessage] = useState('');

  // Controls notification dropdown visibility.
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Controls logout confirmation popup visibility.
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Controls successful logout popup visibility.
  const [logoutSuccess, setLogoutSuccess] = useState(false);

  // Controls logout request progress.
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Stores logout error messages.
  const [logoutError, setLogoutError] = useState('');

  /**
   * Handles the submission of the workout search form.
   *
   * @param {React.FormEvent<HTMLFormElement>} e
   * @returns {void}
   */
  function handleSearch(e) {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      setSearchMessage('');
      return;
    }

    setSearchMessage(`Searching for: ${query}`);
    console.log("Searching for:", query);
  }

  /**
   * Opens the logout confirmation popup.
   */
  function handleLogoutClick() {
    setProfileOpen(false);
    setNotificationOpen(false);
    setLogoutError('');
    setShowLogoutConfirm(true);
  }

  /**
   * Calls the backend logout endpoint.
   *
   * IMPORTANT:
   * Verify the route and HTTP method in server/auth.js.
   * This example assumes POST /auth/logout.
   *
   * The success popup appears only when the backend
   * confirms that logout succeeded.
   */

  /*
  async function handleConfirmLogout() {
    if (logoutLoading) return;

    setLogoutLoading(true);
    setLogoutError('');

    try {
      const response = await fetch(
        'http://localhost:4000/auth/logout',
        {
          method: 'POST',
          credentials: 'include'
        }
      );

      if (!response.ok) {
        throw new Error('Logout request failed');
      }

      setShowLogoutConfirm(false);
      setLogoutSuccess(true);

    } catch (error) {
      console.error('Logout error:', error);

      setLogoutError(
        'Unable to log out. Please try again.'
      );

    } finally {
      setLogoutLoading(false);
    }
  }
  */

  /**
  * Temporary frontend logout preview.
  * TODO: Restore backend logout function before deployment.
  */
  function handleConfirmLogout() {
    setShowLogoutConfirm(false);
    setLogoutError('');
    setLogoutSuccess(true);
  }

  /**
    * Redirects the user to the Landing Page
    * and passes the logout success status.
  */
  function handleReturnToLanding() {
    setLogoutSuccess(false);

    navigate('/landingpage', {
      replace: true,
      state: { logoutSuccess: true }
    });
  }

  return (
    <div className="homepage-dashboard">

      {/* Hamburger button stays visible */}
      <button
        type="button"
        className="homepage-menu-button homepage-fixed-menu"
        onClick={() => {
          setSidebarOpen(!sidebarOpen);
          setProfileOpen(false);
        }}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside
        className={`homepage-sidebar ${
          sidebarOpen ? 'open' : 'closed'
        }`}
      >

        {/* Logo */}
        <div className="homepage-sidebar-header">
          {sidebarOpen && (
            <div className="homepage-logo">
              <span className="homepage-logo-kinetic">
                Kinetic
              </span>
              <span className="homepage-logo-krew">
                Krew
              </span>
            </div>
          )}
        </div>

        {/* Navigation links */}
        <nav className="homepage-sidebar-navi">

          <Link
            to="/homepage"
            className="homepage-navi-link active"
          >
            <House size={22} />
            {sidebarOpen && <span>Dashboard</span>}
          </Link>

          <Link
            to="/workouts"
            className="homepage-navi-link"
          >
            <Dumbbell size={22} />
            {sidebarOpen && <span>Workouts</span>}
          </Link>

          <a
            href="#progress"
            className="homepage-navi-link"
          >
            <ChartNoAxesColumn size={22} />
            {sidebarOpen && <span>My Progress</span>}
          </a>

          <a
            href="#fitness"
            className="homepage-navi-link"
          >
            <Heart size={22} />
            {sidebarOpen && <span>Fitness</span>}
          </a>

          <a
            href="#records"
            className="homepage-navi-link"
          >
            <Trophy size={22} />
            {sidebarOpen && <span>Personal Records</span>}
          </a>

          <a
            href="#community"
            className="homepage-navi-link"
          >
            <UsersRound size={22} />
            {sidebarOpen && <span>Community</span>}
          </a>

        </nav>

        {/* Bottom navigation */}
        <div className="homepage-sidebar-bottom">

          <a
            href="#settings"
            className="homepage-navi-link"
          >
            <Settings size={22} />
            {sidebarOpen && <span>Settings</span>}
          </a>

          <a
            href="#support"
            className="homepage-navi-link"
          >
            <CircleHelp size={22} />
            {sidebarOpen && <span>Support</span>}
          </a>

        </div>

      </aside>

      {/* Main dashboard content */}
      <main className="homepage-main">

        {/* Top Navigation Bar */}
        <header className="homepage-topbar">

          {/* Search Bar */}
          <form
            className="homepage-search"
            onSubmit={handleSearch}
          >

            <input
              type="text"
              placeholder="Search workouts..."
              aria-label="Search workouts"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
            />

            <button
              type="submit"
              className="homepage-search-button"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

          </form>

          {/* Right Side */}
          <div className="homepage-topbar-right">

            {/* Notification Bell */}
            <div className="homepage-notification">

              <button
                type="button"
                className="homepage-notification-button"
                onClick={() => {
                  setNotificationOpen(!notificationOpen);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notificationOpen}
              >
                <Bell size={22} />
              </button>

              {notificationOpen && (
                <div className="homepage-notification-dropdown">

                  <div className="homepage-notification-header">
                    <h3>Notifications</h3>
                    <Bell size={18} />
                  </div>

                  <p>No new notifications yet.</p>

                </div>
              )}

            </div>

            {/* Profile Dropdown */}
            <div className="homepage-profile">

              <button
                type="button"
                className="homepage-profile-button"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationOpen(false);
                }}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
              >
                <UserRound size={24} />
                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="homepage-profile-dropdown">

                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                  >
                    <UserRound size={18} />
                    My Profile
                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                  >
                    <Settings size={18} />
                    Settings
                  </Link>

                  {/* Log Out Option */}
                  <button
                    type="button"
                    className="homepage-logout-option"
                    onClick={handleLogoutClick}
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>

                </div>
              )}

            </div>

          </div>

        </header>

        {/* Welcome Section */}
        <section className="homepage-welcome">
          <h1>Welcome Back! 💪</h1>
          <p>Ready to crush your fitness goals today?</p>
        </section>

        {searchMessage && (
          <p className="homepage-search-message">
            {searchMessage}
          </p>
        )}

        {/* Dashboard Sections */}
        <DashboardSections />

      </main>

      {/* Log Out Confirmation Popup */}
      {showLogoutConfirm && (
        <div className="homepage-logout-overlay">

          <div
            className="homepage-logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="homepage-logout-title"
          >

            <div className="homepage-logout-header">
              <h2 id="homepage-logout-title">
                Confirm Log Out
              </h2>
              <LogOut size={24} />
            </div>

            <p>
              Are you sure you want to log out of KineticKrew?
            </p>

            {logoutError && (
              <p
                className="homepage-logout-error"
                role="alert"
              >
                {logoutError}
              </p>
            )}

            <div className="homepage-logout-actions">

              <button
                type="button"
                className="homepage-logout-cancel"
                disabled={logoutLoading}
                onClick={() => {
                  setShowLogoutConfirm(false);
                  setLogoutError('');
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="homepage-logout-confirm"
                disabled={logoutLoading}
                onClick={handleConfirmLogout}
              >
                {logoutLoading ? 'Logging Out...' : 'Log Out'}
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Successfully Logged Out Popup */}
      {logoutSuccess && (
        <div className="homepage-logout-overlay">

          <div
            className="homepage-logout-modal homepage-logout-success"
            role="dialog"
            aria-modal="true"
            aria-labelledby="homepage-logout-success-title"
          >

            <CircleCheck
              size={48}
              className="homepage-logout-success-icon"
            />

            <h2 id="homepage-logout-success-title">
              Successfully Logged Out!
            </h2>

            <p>
              You have successfully logged out of KineticKrew.
            </p>

            <button
              type="button"
              className="homepage-logout-confirm homepage-landing-button"
              onClick={handleReturnToLanding}
            >
              Go to Landing Page
              <ArrowRight size={18} />
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Homepage;
