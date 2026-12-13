import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import AppRoutes from './routes/AppRoutes';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-[#0A0A0A]">
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
