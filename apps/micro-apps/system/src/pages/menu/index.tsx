import { Card, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export default function MenuPage() {
  return (
    <Card
      title="菜单管理"
      extra={
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            新增菜单
          </Button>
        </Space>
      }
    >
      <p>菜单管理页面 - 待实现</p>
    </Card>
  );
}