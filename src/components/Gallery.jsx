import { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";
import "./Gallery.css";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(() => {
    return Number(localStorage.getItem("page")) || 1;
  });

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);

      const data = await fetchPhotos(page, 4);
      setPhotos(data);

      setLoading(false);
    };

    loadPhotos();
    localStorage.setItem("page", page);
  }, [page]);

  const nextPage = () => setPage((prev) => prev + 1);

  const prevPage = () =>
    setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="gallery-container">
      <h2>📸 Галерея</h2>

      {loading && <p className="loader">Завантаження...</p>}

      <div className="gallery">
        {photos.map((photo) => (
          <div key={photo.id} className="card">
            <img src={photo.download_url} alt={photo.author} />
            <p>{photo.author}</p>
          </div>
        ))}
      </div>

      <div className="buttons">
        <button onClick={prevPage}>⬅ Назад</button>
        <div className="page">Сторінка: {page}</div>
        <button onClick={nextPage}>Вперед ➡</button>
      </div>
    </div>
  );
};

export default Gallery;