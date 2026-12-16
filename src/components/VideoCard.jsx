import { Card } from 'antd';

const VideoCard = ({ item }) => {
  return (
    <Card>
      <img
        src={item.snippet.thumbnails.medium.url}
        alt=""
        style={{ width: 240, maxWidth: '100%' }}
      />
      <h3>
        <a
          href={`https://www.youtube.com/watch?v=${item.id.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.snippet.title}
        </a>
      </h3>
      <p>{item.snippet.channelTitle}</p>
    </Card>
  );
};
export default VideoCard;
