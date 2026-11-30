
import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  HeartPulse,
  Footprints,
  Flame,
  Scale,
  PersonStanding,
  Activity,
  Waves,
  Dumbbell,
  Flower2
} from 'lucide-react';
import './DashboardSections.css';

function DashboardSections() {
  // Calendar state
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(null);

  // Dropdown states
  const [statisticsPeriod, setStatisticsPeriod] = useState('week');
  const [graphicsPeriod, setGraphicsPeriod] = useState('lastWeek');
  const [overviewPeriod, setOverviewPeriod] = useState('today');
  const [activityPeriod, setActivityPeriod] = useState('lastWeek');

  // Calendar calculations
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const isCurrentMonth =
    year === today.getFullYear() &&
    month === today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];

  function changeMonth(amount) {
    setCurrentMonth(new Date(year, month + amount, 1));
    setSelectedDate(null);
  }

  // Temporary statistics
  const statistics = [
    { title: 'Heart Rate', value: '72', unit: 'bpm', icon: HeartPulse },
    { title: 'Steps', value: '8,432', unit: 'steps', icon: Footprints },
    { title: 'Calories', value: '420', unit: 'kcal', icon: Flame },
    { title: 'Weight', value: '145', unit: 'lbs', icon: Scale }
  ];

  // Temporary daily progress
  const dailyProgress = [
    { title: 'Activity', current: 492, goal: 600, unit: 'points' },
    { title: 'Steps', current: 1210, goal: 2000, unit: 'steps' },
    { title: 'Sleeping', current: 8, goal: 9, unit: 'hrs' }
  ];

  // Temporary Graphics data
  const graphicsData = {
    lastWeek: [
      { day: 'Mon', steps: 12000, calories: 800 },
      { day: 'Tue', steps: 15500, calories: 950 },
      { day: 'Wed', steps: 12500, calories: 720 },
      { day: 'Thu', steps: 20000, calories: 1100 },
      { day: 'Fri', steps: 14000, calories: 900 },
      { day: 'Sat', steps: 18500, calories: 1200 },
      { day: 'Sun', steps: 11500, calories: 850 }
    ],
    thisWeek: [
      { day: 'Mon', steps: 8500, calories: 600 },
      { day: 'Tue', steps: 12000, calories: 900 },
      { day: 'Wed', steps: 10500, calories: 750 },
      { day: 'Thu', steps: 14000, calories: 1100 },
      { day: 'Fri', steps: 12500, calories: 950 },
      { day: 'Sat', steps: 16000, calories: 1300 },
      { day: 'Sun', steps: 10000, calories: 800 }
    ],
    thisMonth: [
      { day: 'W1', steps: 11000, calories: 700 },
      { day: 'W2', steps: 14500, calories: 1000 },
      { day: 'W3', steps: 17000, calories: 1300 },
      { day: 'W4', steps: 15500, calories: 1150 }
    ]
  };

  const currentGraphicsData = graphicsData[graphicsPeriod];

  // Graphics chart calculations
  const chartWidth = 600;
  const chartHeight = 260;
  const chartLeft = 50;
  const chartRight = 550;
  const chartTop = 30;
  const chartBottom = 220;

  const getX = (index) =>
    chartLeft +
    (index * (chartRight - chartLeft)) /
    Math.max(currentGraphicsData.length - 1, 1);

  const getY = (value, max) =>
    chartBottom -
    (value / max) * (chartBottom - chartTop);

  const getChartPoints = (key, max) =>
    currentGraphicsData
      .map((item, index) =>
        `${getX(index)},${getY(item[key], max)}`
      )
      .join(' ');

  // Temporary Overview data
  const overviewData = {
    today: {
      strength: 25,
      cardio: 40,
      yoga: 50,
      goals: { strength: 40, cardio: 50, yoga: 60 }
    },
    week: {
      strength: 150,
      cardio: 180,
      yoga: 120,
      goals: { strength: 200, cardio: 240, yoga: 180 }
    },
    month: {
      strength: 600,
      cardio: 720,
      yoga: 480,
      goals: { strength: 800, cardio: 960, yoga: 720 }
    }
  };

  const currentOverview = overviewData[overviewPeriod];

  const overviewActivities = [
    {
      name: 'Strength Training',
      minutes: currentOverview.strength,
      goal: currentOverview.goals.strength,
      color: '#9370E8',
      radius: 88
    },
    {
      name: 'Cardio',
      minutes: currentOverview.cardio,
      goal: currentOverview.goals.cardio,
      color: '#BBA7FF',
      radius: 68
    },
    {
      name: 'Yoga',
      minutes: currentOverview.yoga,
      goal: currentOverview.goals.yoga,
      color: '#CDA7FF',
      radius: 48
    }
  ];

  const totalMinutes = overviewActivities.reduce(
    (sum, item) => sum + item.minutes, 0
  );

  const totalGoal = overviewActivities.reduce(
    (sum, item) => sum + item.goal, 0
  );

  const overviewPercentage = totalGoal > 0
    ? Math.round((totalMinutes / totalGoal) * 100)
    : 0;

  // Temporary Activity data
  const activityData = {
    lastWeek: [
      { day: 'Mon', percentage: 50 },
      { day: 'Tue', percentage: 68 },
      { day: 'Wed', percentage: 60 },
      { day: 'Thu', percentage: 90 },
      { day: 'Fri', percentage: 62 },
      { day: 'Sat', percentage: 55 },
      { day: 'Sun', percentage: 45 }
    ],
    thisWeek: [
      { day: 'Mon', percentage: 70 },
      { day: 'Tue', percentage: 85 },
      { day: 'Wed', percentage: 65 },
      { day: 'Thu', percentage: 95 },
      { day: 'Fri', percentage: 75 },
      { day: 'Sat', percentage: 60 },
      { day: 'Sun', percentage: 80 }
    ]
  };

  const currentActivityData = activityData[activityPeriod];

  // Temporary Recommended Activity data
  const recommendedActivities = [
    { name: 'Brisk Walking', duration: '30 min a day', icon: PersonStanding },
    { name: 'Jogging or Running', duration: '1 hour a week', icon: Activity },
    { name: 'Swimming', duration: '90 min a week', icon: Waves },
    { name: 'Yoga Class', duration: '50 min a week', icon: Flower2 },
    { name: 'Strength Training', duration: '3 times a week', icon: Dumbbell }
  ];

  // Temporary Scheduled Workouts data
  const scheduledWorkouts = [
    { name: 'Cardio Medley', date: '16 May', icon: Activity },
    { name: 'Weight Training', date: '18 May', icon: Dumbbell },
    { name: 'Swimming', date: '20 May', icon: Waves },
    { name: 'Yoga Class', date: '22 May', icon: Flower2 }
  ];

  return (
    <div className="dashboard-sections">

      {/* Left Column */}
      <div className="dashboard-column">

        {/* My Schedule */}
        <section className="dashboard-card dashboard-schedule">
          <div className="dashboard-section-header">
            <h2>My Schedule</h2>
            <span>Calendar</span>
          </div>

          <div className="dashboard-calendar-header">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={20} />
            </button>

            <h3>{monthName}</h3>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="dashboard-calendar-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
              (day) => (
                <div
                  className="dashboard-calendar-weekday"
                  key={day}
                >
                  {day}
                </div>
              )
            )}

            {calendarDays.map((day, index) => {
              if (day === null) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="dashboard-calendar-empty"
                    aria-hidden="true"
                  />
                );
              }

              const isToday =
                isCurrentMonth && day === today.getDate();

              const isSelected = day === selectedDate;

              return (
                <button
                  type="button"
                  key={`${year}-${month}-${day}`}
                  className={`dashboard-calendar-day ${
                    isToday ? 'today' : ''
                  } ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(day)}
                  aria-label={`${monthName} ${day}`}
                  aria-pressed={isSelected}
                  aria-current={isToday ? 'date' : undefined}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="dashboard-next-plan">
            <h3>Next Week Plan</h3>
            <p>Monday — Upper Body Workout</p>
            <p>Wednesday — Cardio Training</p>
            <p>Friday — Yoga & Stretching</p>
          </div>
        </section>

        {/* Activity */}
        <section className="dashboard-card dashboard-activity">
          <div className="dashboard-section-header">
            <h2>Activity</h2>

            <div className="dashboard-statistics-filter-wrapper">
              <select
                className="dashboard-statistics-filter"
                value={activityPeriod}
                onChange={(e) => setActivityPeriod(e.target.value)}
                aria-label="Activity time period"
              >
                <option value="lastWeek">Last Week</option>
                <option value="thisWeek">This Week</option>
              </select>

              <ChevronDown
                size={16}
                className="dashboard-statistics-filter-icon"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="dashboard-activity-chart">
            <div className="dashboard-activity-yaxis">
              <span>100</span>
              <span>80</span>
              <span>60</span>
              <span>40</span>
              <span>20</span>
              <span>0</span>
            </div>

            <div className="dashboard-activity-bars">
              {currentActivityData.map((item) => (
                <div
                  className="dashboard-activity-column"
                  key={item.day}
                >
                  <div className="dashboard-activity-bar-track">
                    <div
                      className="dashboard-activity-bar-fill"
                      style={{ height: `${item.percentage}%` }}
                      title={`${item.day}: ${item.percentage}%`}
                      role="progressbar"
                      aria-label={`${item.day} workout completion`}
                      aria-valuenow={item.percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>

                  <span>{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="dashboard-chart-note">
            Sample daily workout completion percentages.
          </p>
        </section>

      </div>

      {/* Middle Column */}
      <div className="dashboard-column">

        {/* Statistics */}
        <section className="dashboard-card dashboard-statistics">
          <div className="dashboard-section-header">
            <h2>Statistics</h2>

            <div className="dashboard-statistics-filter-wrapper">
              <select
                className="dashboard-statistics-filter"
                value={statisticsPeriod}
                onChange={(e) => setStatisticsPeriod(e.target.value)}
                aria-label="Statistics time period"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>

              <ChevronDown
                size={16}
                className="dashboard-statistics-filter-icon"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="dashboard-statistics-grid">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="dashboard-card dashboard-stat-card"
                  key={stat.title}
                >
                  <div className="dashboard-stat-top">
                    <Icon size={22} />
                    <span>{stat.title}</span>
                  </div>

                  <div className="dashboard-stat-value">
                    {stat.value}
                    <span>{stat.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Graphics */}
        <section className="dashboard-card dashboard-graphics">
          <div className="dashboard-section-header">
            <h2>Graphics</h2>

            <div className="dashboard-statistics-filter-wrapper">
              <select
                className="dashboard-statistics-filter"
                value={graphicsPeriod}
                onChange={(e) => setGraphicsPeriod(e.target.value)}
                aria-label="Graphics time period"
              >
                <option value="lastWeek">Last Week</option>
                <option value="thisWeek">This Week</option>
                <option value="thisMonth">This Month</option>
              </select>

              <ChevronDown
                size={16}
                className="dashboard-statistics-filter-icon"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="dashboard-graphics-legend">
            <span>
              <i className="dashboard-legend-dot steps" />
              Steps
            </span>

            <span>
              <i className="dashboard-legend-dot calories" />
              Calories
            </span>
          </div>

          <div className="dashboard-chart-container">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              role="img"
              aria-label="Sample steps and calories trends"
            >
              {[0, 5000, 10000, 15000, 20000].map((value) => {
                const y = getY(value, 20000);

                return (
                  <g key={value}>
                    <line
                      x1={chartLeft}
                      y1={y}
                      x2={chartRight}
                      y2={y}
                      className="dashboard-chart-gridline"
                    />

                    <text
                      x="38"
                      y={y + 4}
                      textAnchor="end"
                      className="dashboard-chart-label"
                    >
                      {value === 0 ? '0' : `${value / 1000}k`}
                    </text>
                  </g>
                );
              })}

              <polyline
                points={getChartPoints('steps', 20000)}
                className="dashboard-chart-line steps"
              />

              <polyline
                points={getChartPoints('calories', 1500)}
                className="dashboard-chart-line calories"
              />

              {currentGraphicsData.map((item, index) => (
                <text
                  key={item.day}
                  x={getX(index)}
                  y="248"
                  textAnchor="middle"
                  className="dashboard-chart-label"
                >
                  {item.day}
                </text>
              ))}
            </svg>
          </div>

          <p className="dashboard-chart-note">
            Sample data. Steps and calories use separate scales.
          </p>
        </section>

        {/* Recommended Activity */}
        <section className="dashboard-card dashboard-recommended">
          <div className="dashboard-section-header">
            <h2>Recommended Activity</h2>
          </div>

          <div className="dashboard-activity-list">
            {recommendedActivities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="dashboard-activity-list-item"
                  key={item.name}
                >
                  <div className="dashboard-activity-list-icon">
                    <Icon size={20} />
                  </div>

                  <div className="dashboard-activity-list-text">
                    <span>{item.name}</span>
                    <small>{item.duration}</small>
                  </div>

                  <ChevronRight size={18} />
                </div>
              );
            })}
          </div>
        </section>

      </div>

      {/* Right Column */}
      <div className="dashboard-column">

        {/* Progress Today */}
        <section className="dashboard-card dashboard-progress-today">
          <div className="dashboard-section-header">
            <h2>Progress Today</h2>
          </div>

          <div className="dashboard-progress-list">
            {dailyProgress.map((item) => {
              const percentage = Math.min(
                Math.max((item.current / item.goal) * 100, 0),
                100
              );

              return (
                <div
                  className="dashboard-progress-item"
                  key={item.title}
                >
                  <div className="dashboard-progress-info">
                    <span>{item.title}</span>
                    <span>
                      {item.current.toLocaleString()} /{' '}
                      {item.goal.toLocaleString()} {item.unit}
                    </span>
                  </div>

                  <div
                    className="dashboard-progress-track"
                    role="progressbar"
                    aria-label={item.title}
                    aria-valuenow={item.current}
                    aria-valuemin={0}
                    aria-valuemax={item.goal}
                  >
                    <div
                      className="dashboard-progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Overview */}
        <section className="dashboard-card dashboard-overview">
          <div className="dashboard-section-header">
            <h2>Overview</h2>

            <div className="dashboard-statistics-filter-wrapper">
              <select
                className="dashboard-statistics-filter"
                value={overviewPeriod}
                onChange={(e) => setOverviewPeriod(e.target.value)}
                aria-label="Overview time period"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>

              <ChevronDown
                size={16}
                className="dashboard-statistics-filter-icon"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="dashboard-overview-chart">
            <svg
              viewBox="0 0 240 240"
              role="img"
              aria-label={`Overall workout progress: ${overviewPercentage}%`}
            >
              {overviewActivities.map((item) => {
                const circumference = 2 * Math.PI * item.radius;

                const percentage = Math.min(
                  Math.max(item.minutes / item.goal, 0),
                  1
                );

                return (
                  <g key={item.name}>
                    <circle
                      cx="120"
                      cy="120"
                      r={item.radius}
                      fill="none"
                      stroke="#514469"
                      strokeWidth="13"
                    />

                    <circle
                      cx="120"
                      cy="120"
                      r={item.radius}
                      fill="none"
                      stroke={item.color}
                      strokeWidth="13"
                      strokeLinecap="round"
                      strokeDasharray={
                        `${circumference * percentage} ${circumference}`
                      }
                      transform="rotate(-90 120 120)"
                    />
                  </g>
                );
              })}

              <text
                x="120"
                y="116"
                textAnchor="middle"
                className="dashboard-overview-percentage"
              >
                {overviewPercentage}%
              </text>

              <text
                x="120"
                y="140"
                textAnchor="middle"
                className="dashboard-overview-total"
              >
                Total
              </text>
            </svg>
          </div>

          <div className="dashboard-overview-legend">
            {overviewActivities.map((item) => (
              <div
                className="dashboard-overview-legend-item"
                key={item.name}
              >
                <div className="dashboard-overview-legend-title">
                  <span
                    className="dashboard-overview-dot"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </div>

                <p>{item.minutes} minutes</p>
              </div>
            ))}
          </div>

          <p className="dashboard-overview-note">
            Sample workout progress toward activity goals.
          </p>
        </section>

        {/* Scheduled Workouts */}
        <section className="dashboard-card dashboard-scheduled">
          <div className="dashboard-section-header">
            <h2>Scheduled</h2>
          </div>

          <div className="dashboard-activity-list">
            {scheduledWorkouts.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="dashboard-activity-list-item"
                  key={item.name}
                >
                  <div className="dashboard-activity-list-icon">
                    <Icon size={20} />
                  </div>

                  <div className="dashboard-activity-list-text">
                    <span>{item.name}</span>
                    <small>{item.date}</small>
                  </div>

                  <ChevronRight size={18} />
                </div>
              );
            })}
          </div>
        </section>

      </div>

    </div>
  );
}

export default DashboardSections;
