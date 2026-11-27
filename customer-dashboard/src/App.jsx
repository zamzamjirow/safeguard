
import { useState } from 'react';
import './App.css';
import { loginUser, apiRequest } from './api';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deviceError, setDeviceError] = useState('');
  const [user, setUser] = useState(null);
  const [devices, setDevices] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
const [deviceName, setDeviceName] = useState('');
const [platform, setPlatform] = useState('android');
const [deviceIdentifier, setDeviceIdentifier] = useState('');
const [consentGiven, setConsentGiven] = useState(false);
const [addError, setAddError] = useState('');
const [adding, setAdding] = useState(false);

  async function loadDevices() {
    setDeviceError('');

    try {
      const data = await apiRequest('/devices/my-devices');
      setDevices(data.devices || []);
    } catch (err) {
      setDeviceError(err.message);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await loginUser(email, password);

      localStorage.setItem('safeguardToken', data.token);
      setUser(data.user);

      await loadDevices();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateDeviceStatus(deviceId, status) {
    try {
      await apiRequest(`/devices/${deviceId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });

      await loadDevices();
    } catch (err) {
      setDeviceError(err.message);
    }
  }



async function handleAddDevice(event) {
  event.preventDefault();
  setAddError('');

  if (!consentGiven) {
    setAddError('Please provide consent before registering your device.');
    return;
  }

  setAdding(true);

  try {
    await apiRequest('/devices/register', {
      method: 'POST',
      body: JSON.stringify({
        deviceName,
        platform,
        deviceIdentifier,
        consentGiven: true,
      }),
    });

    setDeviceName('');
    setPlatform('android');
    setDeviceIdentifier('');
    setConsentGiven(false);
    setShowAddForm(false);

    await loadDevices();
  } catch (err) {
    setAddError(err.message);
  } finally {
    setAdding(false);
  }
}


  function handleLogout() {
    localStorage.removeItem('safeguardToken');
    setUser(null);
    setDevices([]);
    setPassword('');
  }

  if (!user) {
    return (
      <div className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <h1>SafeGuard<span>.</span></h1>
          <p>Welcome back. Sign in to protect your devices.</p>

          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <small>SafeGuard Security · Your safety, our priority.</small>
        </form>
      </div>
    );
  }

  const totalDevices = devices.length;
  const activeDevices = devices.filter(
    (device) => device.status === 'active'
  ).length;
  const lostDevices = devices.filter(
    (device) => device.status === 'lost'
  ).length;

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">SafeGuard<span>.</span></h2>

        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#devices">My Devices</a>
          <a href="#security">Security</a>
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
            <p>Welcome back, {user.name}.</p>
          </div>
          <div className="profile">
            {user.name?.charAt(0).toUpperCase()}
          </div>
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
            <h2>{totalDevices}</h2>
            <span>Registered devices</span>
          </div>

          <div className="stat-card">
            <p>Active Devices</p>
            <h2>{activeDevices}</h2>
            <span>Currently active</span>
          </div>

          <div className="stat-card">
            <p>Lost Devices</p>
            <h2>{lostDevices}</h2>
            <span>Reported lost</span>
          </div>
        </section>

        <section className="devices-section" id="devices">
          <div className="section-heading">
            <div>
              <h2>My Devices</h2>
              <p>Devices registered to your account.</p>
            </div>
          </div>

          {deviceError && (
            <p className="error-message">{deviceError}</p>
          )}

          {devices.length === 0 ? (
            <div className="empty-state">
              <p>No devices registered yet.</p>
            </div>
          ) : (
            devices.map((device) => (
              <div className="device-card" key={device._id}>
                <div className="device-icon">📱</div>

                <div className="device-info">
                  <h3>{device.deviceName}</h3>
                  <p>{device.platform}</p>
                </div>

                <span className={`status ${device.status}`}>
                  {device.status}
                </span>

                {device.status === 'lost' ? (
                  <button
                    className="device-action"
                    onClick={() => updateDeviceStatus(device._id, 'active')}
                  >
                    Mark Active
                  </button>
                ) : (
                  <button
                    className="device-action lost-action"
                    onClick={() => updateDeviceStatus(device._id, 'lost')}
                  >
                    Report Lost
                  </button>
                )}
              </div>
            ))
          )}
        </section>

        <section className="security-section" id="security">
          <h2>Security Overview</h2>
          <p>Signed in as {user.email}.</p>
          <p>Your device information is loaded from your SafeGuard account.</p>
        </section>

        <button className="logout-button" onClick={handleLogout}>
          Sign Out
        </button>
      </main>
    </div>
  );
}

export default App;

