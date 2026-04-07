import { mockGifs } from "./mocks/gif-mocks";

export const GifsApp = () => {
  return (
    <>
      <h1>Gifs App</h1>

      <div className="search-container">
        <input type="text" placeholder="Buscar gifs..." />
        <button>Buscar</button>
      </div>

      <div className="badges">
        <span className="badge">Trending</span>
        <span className="badge">Cats</span>
        <span className="badge">Dogs</span>
        <span className="badge">Memes</span>
        <span className="badge">Anime</span>
      </div>

      <h2>Resultados de la busqueda</h2>

      <div className="gifs-grid">
        {
            // Aquí se mapearían los gifs obtenidos de la API
            mockGifs.map((gif) => (
              <div className="card" key={gif.id}>
                <img src={gif.url} alt={gif.title} />
                <h3>{gif.title}</h3>
                <p>{gif.width} x {gif.height} (1.5mb)</p>
              </div>
            ))
        }
      </div>
    </>
  );
};
