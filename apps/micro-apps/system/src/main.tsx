import './public-path';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import App from './App';

let root: ReactDOM.Root;

function render(props?: { container?: HTMLElement }) {
  const container = props?.container || document.getElementById('root');
  root = ReactDOM.createRoot(container!);
  root.render(
    <React.StrictMode>
      <ConfigProvider locale={zhCN}>
        <App />
      </ConfigProvider>
    </React.StrictMode>
  );
}

function unmountRoot() {
  root?.unmount();
}

// 独立运行
if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

// qiankun 生命周期
export async function mount(props: any) {
  render(props);
}

export async function unmount() {
  unmountRoot();
}

export async function bootstrap() {}