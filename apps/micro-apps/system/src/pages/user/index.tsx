import { Card, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export default function UserPage() {
  return (
    <Card
      title="用户管理"
      extra={
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            新增用户
          </Button>
        </Space>
      }
    >
      <p>用户管理页面 - 待实现</p>
    </Card>
  );
}