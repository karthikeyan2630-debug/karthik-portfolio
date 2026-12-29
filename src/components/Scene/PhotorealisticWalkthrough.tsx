export default function PhotorealisticWalkthrough() {
  return (
    <div
      className="walkthrough-stage"
      style={{
        background: 'radial-gradient(circle at 50% 35%, #2f2116 0%, #17110d 80%)',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        textAlign: 'center',
      }}
      aria-label="Clash of Clans portfolio stage"
    >
      <div
        style={{
          maxWidth: '520px',
          background: 'rgba(37, 27, 20, 0.92)',
          border: '2px solid #75563c',
          borderRadius: '14px',
          padding: '1.75rem',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
        }}
      >
        <h2 className="serif" style={{ fontSize: '1.6rem', color: '#f5c542', marginBottom: '0.5rem' }}>
          Ready for Your Clash of Clans Screenshots
        </h2>
        <p style={{ fontSize: '13px', color: '#cbb99a' }}>
          House theme and visuals have been removed. Upload your Clash of Clans screenshots in the
          chat to build the new village portfolio scenes.
        </p>
      </div>
    </div>
  );
}
