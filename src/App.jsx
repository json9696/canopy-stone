import { Routes, Route } from 'react-router-dom';
import { Effects } from './Effects.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Home } from './components/Home.jsx';
import { Services } from './components/Services.jsx';
import { ServiceDetail } from './components/ServiceDetail.jsx';
import { Work } from './components/Work.jsx';
import { ProjectDetail } from './components/ProjectDetail.jsx';
import { About } from './components/About.jsx';
import { Reviews } from './components/Reviews.jsx';
import { Areas } from './components/Areas.jsx';
import { Contact } from './components/Contact.jsx';

const pages = [
  ['/', Home], ['/services', Services], ['/services/:slug', ServiceDetail], ['/work', Work],
  ['/work/:id', ProjectDetail], ['/about', About], ['/reviews', Reviews], ['/areas', Areas],
  ['/contact', Contact],
];

export default function App() {
  return (
    <div className="app">
      <Effects />
      <Header />
      <main className="app__main">
        <Routes>
          {pages.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
