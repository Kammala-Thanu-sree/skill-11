import { useState } from 'react';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'local':
        return <LocalUserList />;
      case 'api':
        return <UserList />;
      case 'fake':
        return <FakePostList />;
      default:
        return (
          <div className="home">
            <h1>React API Integration Dashboard</h1>
            <p>Choose an option to fetch and display data:</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard">
      <nav className="nav-bar">
        <button onClick={() => setCurrentView('local')} className="nav-btn">Local Users</button>
        <button onClick={() => setCurrentView('api')} className="nav-btn">Users API</button>
        <button onClick={() => setCurrentView('fake')} className="nav-btn">Fake API Posts</button>
      </nav>
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
};

export default Dashboard;

