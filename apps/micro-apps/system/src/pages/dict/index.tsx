import { Card, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export default function DictPage() {
  return (
    <Card
      title="字典管理"
      extra={
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            新增字典
          </Button>
        </Space>
      }
    >
      <p>字典管理页面 - 待实现</p>
    </Card>
  );
}