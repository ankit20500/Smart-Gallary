import { useEffect, useState } from "react";
import { getImages } from "../services/api";

function Gallery() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await getImages();
      setImages(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

if (!images.length || !images[currentIndex]) {
  return <h2>Loading...</h2>;
}
  return (
    <div
      style={{
        background: "#111",
        minHeight: "100vh",
        padding: "20px",
        color: "white",
      }}
    >
      {/* Main Image */}
      <div
        style={{
          height: "60vh",
          width: "100%",
          background: "#000",
          // display: "flex",
          // justifyContent: "center",
          // alignItems: "center",
          overflow: "hidden",
          borderRadius: "10px",
          overflowX:"hidden"
        }}
      >
        <img
          src={`http://localhost:5000${images[currentIndex].imageUrl}`}
          alt="preview"
          style={{
            height:"100%",
            width:"95%",
            objectFit: "fill",
          }}
        />
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={prevImage}>Previous</button>
        <button onClick={nextImage} style={{ marginLeft: "10px" }}>
          Next
        </button>
      </div>

      {/* Image Counter */}
      <p>
        {currentIndex + 1} / {images.length}
      </p>

      {/* Thumbnail Strip */}
      <div
        style={{
          width:"100vw",
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          overflowY: "hidden",
          whiteSpace: "nowrap",
          paddingBottom: "10px",
          maxWidth: "100%",
        }}
      >
        {images.map((img, index) => (
          <img
            key={img._id}
            src={`http://localhost:5000${img.imageUrl}`}
            alt="thumb"
            onClick={() => setCurrentIndex(index)}
            style={{
              width: "120px",
              height: "80px",
              objectFit: "cover",
              cursor: "pointer",
              flexShrink: 0, // 👈 scroll ke liye MUST
              border:
                currentIndex === index
                  ? "3px solid orange"
                  : "2px solid transparent",
              borderRadius: "6px",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;