import { Button } from 'antd';
import { UnorderedListOutlined, AppstoreOutlined } from '@ant-design/icons';

const ViewSwitcher = ({ viewMode, setViewMode }) => {
  return (
    <div>
      <Button
        icon={<UnorderedListOutlined />}
        onClick={() => setViewMode('list')}
        type={viewMode === 'list' ? 'primary' : 'default'}
      />
      <Button
        icon={<AppstoreOutlined />}
        onClick={() => setViewMode('grid')}
        type={viewMode === 'list' ? 'default' : 'primary'}
      />
    </div>
  );
};
export default ViewSwitcher;
