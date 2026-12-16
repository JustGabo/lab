import AlbumCardExperience from './components/album-card-experience';
import { albums } from './albums-data';
import './style.css';

const AlbumCardPage = () => {
  return <AlbumCardExperience albums={albums} />;
};

export default AlbumCardPage;
