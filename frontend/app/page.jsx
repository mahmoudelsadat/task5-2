'use client';

import React from 'react';
import Link from 'next/link';
import styles from './page.module.scss';

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Intelligent Travel Planning Made Easy
          </h1>
          <p className={styles.subtitle}>
            Powered by advanced AI agents that understand your travel needs and
            orchestrate the perfect trip
          </p>

          <div className={styles.cta}>
            <Link href="/supervisor" className={styles.btnLarge}>
              🤖 Try Supervisor Mode
            </Link>
            <Link href="/manual" className={`${styles.btnLarge} ${styles.secondary}`}>
              💬 Manual Mode
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <h2>How It Works</h2>

          <div className={styles.featureGrid}>
            {/* Supervisor Mode */}
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🤖</div>
              <h3>Supervisor Mode</h3>
              <p>
                Submit your travel request once. Our intelligent supervisor
                agent automatically routes your query to the right specialists
                and synthesizes all responses.
              </p>
              <div className={styles.features_list}>
                <span className={styles.badge}>Auto Routing</span>
                <span className={styles.badge}>Smart Orchestration</span>
                <span className={styles.badge}>Unified Response</span>
              </div>
            </div>

            {/* Manual Mode */}
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💬</div>
              <h3>Manual Mode</h3>
              <p>
                Choose your specialist directly and have focused conversations
                with the agent you need. Perfect for specific travel tasks or
                detailed assistance.
              </p>
              <div className={styles.features_list}>
                <span className={styles.badge}>Direct Control</span>
                <span className={styles.badge}>Specialized Agents</span>
                <span className={styles.badge}>Focused Conversations</span>
              </div>
            </div>

            {/* Agents */}
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>✈️</div>
              <h3>Flight Agent</h3>
              <p>
                Search flights, compare prices and airlines, find the best
                options based on your preferences, budget, and schedule.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🏨</div>
              <h3>Hotel Agent</h3>
              <p>
                Discover hotels, filter by amenities and budget, read reviews,
                and make reservations with confidence.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⭐</div>
              <h3>Reviews Agent</h3>
              <p>
                Get comprehensive reviews of airlines, hotels, and destinations
                to make informed decisions about your trip.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📋</div>
              <h3>Planning Agent</h3>
              <p>
                Analyze your travel needs and create detailed itineraries with
                day-by-day plans and organized workflows.
              </p>
            </div>
          </div>
        </section>

        {/* Agent Specs Section */}
        <section className={styles.specs}>
          <h2>Powered By</h2>
          <div className={styles.specsGrid}>
            <div className={styles.specCard}>
              <h4>🧠 LangChain</h4>
              <p>Enterprise-grade agent orchestration and tool management</p>
            </div>
            <div className={styles.specCard}>
              <h4>🚀 Gemini 2.5 Flash</h4>
              <p>State-of-the-art language model for natural conversations</p>
            </div>
            <div className={styles.specCard}>
              <h4>⚙️ Multi-Agent System</h4>
              <p>Specialized agents working together for optimal results</p>
            </div>
            <div className={styles.specCard}>
              <h4>🌐 Full Stack</h4>
              <p>React/Next.js frontend with Node.js/Express backend</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.finalCta}>
          <h2>Ready to Plan Your Next Adventure?</h2>
          <div className={styles.ctaButtons}>
            <Link href="/supervisor" className={styles.btnPrimary}>
              Start with Supervisor Mode →
            </Link>
            <Link href="/manual" className={styles.btnSecondary}>
              Explore Manual Mode →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
