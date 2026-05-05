import { registerMicroApps, start } from 'qiankun';

export function initMicroApps() {
  const isDev = import.meta.env.DEV;

  const microApps = [
    {
      name: 'system',
      entry: isDev ? '//localhost:5173' : '/micro-apps/system/',
      container: '#micro-app-container',
      activeRule: '/system',
    },
    {
      name: 'org',
      entry: isDev ? '//localhost:5174' : '/micro-apps/org/',
      container: '#micro-app-container',
      activeRule: '/org',
    },
  ];

  registerMicroApps(microApps, {
    beforeLoad: (app) => {
      console.log('Loading micro app:', app.name);
      return Promise.resolve();
    },
    afterMount: (app) => {
      console.log('Mounted micro app:', app.name);
      return Promise.resolve();
    },
  });

  start({
    sandbox: { strictStyleIsolation: true },
  });
}