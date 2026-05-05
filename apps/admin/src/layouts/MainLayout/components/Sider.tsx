import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeOutlined, SettingOutlined, TeamOutlined } from '@ant-design/icons';

const { Sider: AntSider } = Layout;

const menuItems = [
  {
    key: '/dashboard',
    icon: <HomeOutlined />,
    label: '仪表盘',
  },
  {
    key: '/system',
    icon: <SettingOutlined />,
    label: '系统管理',
    children: [
      { key: '/system/user', label: '用户管理' },
      { key: '/system/role', label: '角色管理' },
      { key: '/system/menu', label: '菜单管理' },
      { key: '/system/dict', label: '字典管理' },
    ],
  },
  {
    key: '/org',
    icon: <TeamOutlined />,
    label: '组织架构',
    children: [
      { key: '/org/department', label: '部门管理' },
      { key: '/org/position', label: '岗位管理' },
      { key: '/org/employee', label: '人员管理' },
    ],
  },
];

export default function Sider() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AntSider width={220} theme="light">
      <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #f0f0f0' }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>AFG 管理平台</h2>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={['/system', '/org']}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
      />
    </AntSider>
  );
}