import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Sider from './components/Sider';
import styles from './index.less';

const { Content } = Layout;

export default function MainLayout() {
  return (
    <Layout className={styles.layout}>
      <Sider />
      <Layout>
        <Header />
        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}