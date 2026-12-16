import { useSelector, useDispatch } from 'react-redux';
import { Button, Card, Empty } from 'antd';
import { removeSavedQuery, setVideos } from '../RTK/slices/searchSlice';
import { searchVideosRequest } from '../api/youtubeApi';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import SaveQueryModal from '../components/SaveQueryModal';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editingQuery, setEditingQuery] = useState(null);

  const savedQueries = useSelector((state) => state.search.savedQueries);
  const user = useSelector((state) => state.auth.user);

  const handleExecute = async (item) => {
    try {
      const data = await searchVideosRequest(
        item.query,
        item.order,
        item.maxResult,
      );
      dispatch(setVideos({ query: item.query, items: data.items }));
      navigate('/');
    } catch (error) {
      console.log('Ошибка поиска:', error.message);
    }
  };
  const userQueries = savedQueries.filter(
    (item) => item.ownerEmail === user.email,
  );
  return (
    <>
      <h1>Избранное</h1>
      {userQueries.map((item) => (
        <Card key={item.id}>
          <h3>{item.name}</h3>
          <p>Запрос: {item.query}</p>
          <p>Количество видео: {item.maxResult}</p>
          <Button type="primary" onClick={() => handleExecute(item)}>
            Выполнить
          </Button>
          <Button onClick={() => setEditingQuery(item)}>Редактировать</Button>
          <Button onClick={() => dispatch(removeSavedQuery(item.id))}>
            Удалить
          </Button>
        </Card>
      ))}
      {editingQuery && (
        <SaveQueryModal
          isOpen={true}
          onClose={() => setEditingQuery(null)}
          query={editingQuery.query}
          editingQuery={editingQuery}
        />
      )}
      {userQueries.length === 0 && (
        <Empty description="У вас пока нет сохранённых запросов" />
      )}
    </>
  );
};
export default FavoritesPage;
