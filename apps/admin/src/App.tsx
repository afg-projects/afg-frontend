import { BrowserRouter } from 'react-router-dom';
import { Router } from './router';
import { initMicroApps } from './micro-apps/config';

initMicroApps();

function App() {
  return (
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  );
}

export default App;