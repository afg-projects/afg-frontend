import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { Router } from './router';

function App() {
  const isInQiankun = window.__POWERED_BY_QIANKUN__;

  const RouterComponent = isInQiankun ? MemoryRouter : BrowserRouter;

  return (
    <RouterComponent>
      <Router />
    </RouterComponent>
  );
}

export default App;