import { Modal, Form, Input, Button, Select, InputNumber } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { addSavedQuery, updateSavedQuery } from '../RTK/slices/searchSlice';

const SaveQueryModal = ({ isOpen, onClose, query, editingQuery }) => {
  const dispatch = useDispatch();

  const email = useSelector((state) => state.auth.user.email);
  const handleSave = (values) => {
    const fields = {
      ...values,
      query: values.query.trim(),
      name: values.name.trim(),
    };

    if (editingQuery) {
      const updatedQuery = { ...fields, id: editingQuery.id, ownerEmail: email };
      dispatch(updateSavedQuery(updatedQuery));
    } else {
      const savedQuery = { ...fields, id: crypto.randomUUID(), ownerEmail: email };
      dispatch(addSavedQuery(savedQuery));
    }
    onClose();
  };

  return (
    <Modal
      title={editingQuery ? 'Редактировать запрос' : 'Сохранить запрос'}
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isOpen}
      destroyOnHidden
      onCancel={onClose}
      footer={null}
    >
      <Form
        layout="vertical"
        preserve={false}
        initialValues={
          editingQuery
            ? editingQuery
            : {
                query: query,
                order: 'relevance',
                maxResult: 12,
              }
        }
        onFinish={handleSave}
      >
        <Form.Item
          name="query"
          label="Запрос"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введи запрос',
            },
          ]}
        >
          <Input readOnly={!editingQuery} />
        </Form.Item>
        <Form.Item
          name="name"
          label="Название"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введи название',
            },
          ]}
        >
          <Input placeholder="Укажи название" />
        </Form.Item>
        <Form.Item name="order" label="Сортировать по">
          <Select
            placeholder="Выберите сортировку"
            options={[
              { value: 'date', label: 'По дате публикации' },
              { value: 'rating', label: 'По рейтингу' },
              { value: 'viewCount', label: 'По количеству просмотров' },
              { value: 'relevance', label: 'По соответствию' },
              { value: 'title', label: 'По названию' },
            ]}
          />
        </Form.Item>
        <Form.Item
          name="maxResult"
          label="Максимальное количество"
          rules={[
            {
              required: true,
              type: 'integer',
              min: 0,
              max: 50,
              message: 'Введи целое число от 0 до 50',
            },
          ]}
        >
          <InputNumber min={0} max={50} />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Сохранить
          </Button>
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="button" onClick={onClose}>
            Не сохранять
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default SaveQueryModal;
