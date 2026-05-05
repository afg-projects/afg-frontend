import { Card, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export default function RolePage() {
  return (
    <Card
      title="角色管理"
      extra={
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            新增角色
          </Button>
        </Space>
      }
    >
      <p>角色管理页面 - 待实现</p>
    </Card>
  );
}