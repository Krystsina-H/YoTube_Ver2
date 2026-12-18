import { useDispatch, useSelector } from 'react-redux';
import { Button, Form, Input, Alert, Empty } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import { searchVideosRequest } from '../api/youtubeApi';
import { setVideos } from '../RTK/slices/searchSlice';
import { useState, useEffect } from 'react';
import ViewSwitcher from '../components/ViewSwitcher';
import VideoCard from '../components/VideoCard';
import SaveQueryModal from '../components/SaveQueryModal';

const SearchPage = () => {
  const dispatch = useDispatch();
  const videos = useSelector((state) => state.search.items);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState(
    () => localStorage.getItem('viewMode') || 'list',
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState(null);
  const query = useSelector((state) => state.search.query);
  const [title, setTitle] = useState('');

  const [sortDate, seSortDate] = useState('new');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    localStorage.setItem('viewMode', viewMode);
  }, [viewMode]);

  const handleChange = (e) => {
    setTitle(e.target.value);
  };
  console.log(videos);

  const handleSearch = async (values) => {
    const searchQuery = values.query.trim();
    const newHistory = history.filter((item) => item !== searchQuery);
    setHistory([searchQuery, ...newHistory].slice(0, 3));
    setIsLoading(true);
    setError(null);

    try {
      const data = await searchVideosRequest(searchQuery);
      dispatch(setVideos({ query: searchQuery, items: data.items }));
    } catch (error) {
      setError('Не удалось загрузить видео');
      dispatch(
        setVideos({
          query: searchQuery,
          items: [],
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <h1>Поиск видео</h1>
      <Form initialValues={{ query }} onFinish={handleSearch}>
        <Form.Item
          name="query"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введи поисковый запрос',
            },
          ]}
        >
          <Input
            suffix={
              <Button
                type="text"
                htmlType="button"
                icon={<HeartOutlined />}
                onClick={() => setIsModalOpen(true)}
              />
            }
          />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit" loading={isLoading}>
            Найти
          </Button>
        </Form.Item>
      </Form>

      <div>
        <h3>История запроса</h3>
        {history.map((item) => (
          <Button key={item} onClick={() => handleSearch({ query: item })}>
            {item}
          </Button>
        ))}
      </div>

      {error && <Alert type="error" title={error} showIcon />}
      {!isLoading && !error && query && videos.length === 0 && (
        <Empty description="Видео не найдены" />
      )}

      <div>
        <Button onClick={() => seSortDate('new')}>Снаала новые</Button>
        <Button onClick={() => seSortDate('old')}>Снаала старые</Button>
      </div>
      {videos.length > 0 && (
        <ViewSwitcher viewMode={viewMode} setViewMode={setViewMode} />
      )}
      <div className={`videos ${viewMode}`}>
        {videos
          .filter((item) => item.snippet.title.includes(title))
          .sort((a, b) => {
            const newDateA = new Date(a.snippet.publishedAt);
            const newDateB = new Date(b.snippet.publishedAt);
            return sortDate === 'new'
              ? newDateB - newDateA
              : newDateA - newDateB;
          })
          .map((item) => (
            <VideoCard key={item.id.videoId} item={item} />
          ))}
      </div>
      <input value={title} onChange={handleChange} />
      <SaveQueryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        query={query}
      />
    </>
  );
};
export default SearchPage;
