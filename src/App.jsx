import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

function App() {
  return (
    <main className="app transition-all ease-in">
      <Navbar />
      <Outlet />
    </main>
  )
}

export default App