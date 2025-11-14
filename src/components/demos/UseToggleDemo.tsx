import React from 'react';
import { Button, Space, Typography } from 'antd';
import { useToggle } from '../../hooks';

const { Text } = Typography;

export const UseToggleDemo: React.FC = () => {
  const { value, toggle, setTrue, setFalse } = useToggle(false);

  return (
    <Space direction="vertical">
      <Text>当前状态: <Text strong>{value.toString()}</Text></Text>
      <Space>
        <Button onClick={toggle}>切换</Button>
        <Button type="primary" onClick={setTrue}>设为 True</Button>
        <Button danger onClick={setFalse}>设为 False</Button>
      </Space>
    </Space>
  );
};

export default UseToggleDemo;