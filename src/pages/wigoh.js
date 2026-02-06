import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

function Card({ title, description, to }) {
  return (
    <div
      style={{
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '12px',
        padding: '20px',
        background: 'var(--ifm-background-surface-color)',
        transition: 'all 0.2s ease',
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to={to}>Learn more →</Link>
    </div>
  );
}

export default function WigohPage() {
  return (
    <Layout title="WIGOH" description="WIGOH product documentation">
      <main style={{ padding: '3rem 1rem' }}>
        {/* HERO */}
        <section style={{ maxWidth: '1100px', margin: '0 auto 3rem' }}>
          <h1 style={{ fontSize: '2.5rem' }}>WIGOH Documentation</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--ifm-color-emphasis-700)' }}>
            Everything you need to build, manage, and scale with WIGOH.
          </p>
        </section>

        {/* CARDS */}
        <section
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
          }}
        >
          <Card
            title="Overview"
            description="Understand what WIGOH is and who it’s for."
            to="/docs/wigoh/overview"
          />
          <Card
            title="Buy Product"
            description="Learn how to purchase and activate WIGOH."
            to="/docs/wigoh/buy-product"
          />
          <Card
            title="Dashboard"
            description="Manage your account and settings."
            to="/docs/wigoh/dashboard"
          />
          <Card
            title="Features"
            description="Explore all WIGOH features in detail."
            to="/docs/wigoh/features/feature-1"
          />
        </section>
      </main>
    </Layout>
  );
}
