import './App.css';
import ProfileList from './components/ProfileList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Profile Manager</h1>
        <p>Implemented Styled Components and State Management</p>
      </header>
      <main>
        <ProfileList />
      </main>
    </div>
  );
}

export default App;