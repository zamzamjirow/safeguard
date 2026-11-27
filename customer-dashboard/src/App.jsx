
import './App.css';

function App() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">SafeGuard<span>.</span></h2>

        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#devices">My Devices</a>
          <a href="#security">Security</a>
          <a href="#account">My Account</a>
        </nav>

        <div className="sidebar-bottom">
          <p>SafeGuard Security</p>
          <small>Your safety, our priority.</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back to SafeGuard.</p>
          </div>
          <div className="profile">SG</div>
        </header>

        <section className="welcome-card" id="overview">
          <div>
            <p className="eyebrow">YOUR SECURITY SPACE</p>
            <h1>Your devices. Your control.</h1>
            <p>Manage your registered devices and monitor their security status.</p>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Total Devices</p>
            <h2>1</h2>
            <span>Registered devices</span>
          </div>

          <div className="stat-card">
            <p>Active Devices</p>
            <h2>1</h2>
            <span>Currently active</span>
          </div>

          <div className="stat-card">
            <p>Lost Devices</p>
            <h2>0</h2>
            <span>Reported lost</span>
          </div>
        </section>

        <section className="devices-section" id="devices">
          <div className="section-heading">
            <div>
              <h2>My Devices</h2>
              <p>Devices registered to your account.</p>
            </div>
            <button type="button">+ Add Device</button>
          </div>

          <div className="device-card">
            <div className="device-icon">📱</div>
            <div className="device-info">
              <h3>My Android Phone</h3>
              <p>Android device</p>
            </div>
            <span className="status">Active</span>
          </div>
        </section>

        <section className="security-section" id="security">
          <h2>Security Overview</h2>
          <p>Your SafeGuard account is ready. Keep your account credentials private.</p>
        </section>

        <footer id="account">
          SafeGuard © 2026. Protecting what matters.
        </footer>
      </main>
    </div>
  );
}

export default App;
