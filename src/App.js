import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Header Component
const Header = ({ title }) => (
  <header className="bg-primary text-white text-center py-4 mb-4 shadow">
    <h1>{title}</h1>
  </header>
);

// Image Carousel Component (Fixed: Image changes properly)
const ImageCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="text-center mb-5">
      <img
        key={currentIndex} // 👈 This line ensures re-render on index change
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        className="img-fluid rounded shadow-sm mb-2"
        style={{
          maxHeight: '400px',
          transition: 'opacity 0.3s ease-in-out',
        }}
      />
      <div>
        <button className="btn btn-outline-secondary mr-2" onClick={prevImage}>
          Previous
        </button>
        <button className="btn btn-outline-secondary" onClick={nextImage}>
          Next
        </button>
      </div>
      <p className="text-muted mt-2">
        Image {currentIndex + 1} of {images.length}
      </p>
    </div>
  );
};

// Image Card Component
const ImageCard = ({ src, title, description }) => {
  const [views, setViews] = useState(0);

  const handleView = () => {
    setViews((prev) => prev + 1);
    window.open(src, '_blank');
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">
        <img src={src} className="card-img-top" alt={title} />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <button className="btn btn-info btn-sm" onClick={handleView}>
            View Full Image
          </button>
          <p className="text-muted mt-2">Views: {views}</p>
        </div>
      </div>
    </div>
  );
};

// Form + Submitted Cards Section
const FormWithCards = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    description: '',
  });
  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, description } = formData;

    if (!name || !email || !description) {
      alert('Please fill in all fields.');
      return;
    }

    setSubmissions((prev) => [...prev, formData]);
    setFormData({ name: '', email: '', description: '' });
  };

  return (
    <div className="container my-5">
      <h3 className="mb-4">Submit Your Information</h3>

      <form
        onSubmit={handleSubmit}
        className="p-4 rounded shadow bg-white mb-5"
        style={{ maxWidth: '600px' }}
      >
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            type="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-success">
          Submit
        </button>
      </form>

      {/* Render submitted cards */}
      <div className="row">
        {submissions.map((entry, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow h-100">
              <div className="card-body">
                <h5 className="card-title">{entry.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">
                  {entry.email}
                </h6>
                <p className="card-text">{entry.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main App
function App() {
  const carouselImages = [
    'https://picsum.photos/id/1018/1000/600/',
    'https://picsum.photos/id/1015/1000/600/',
    'https://picsum.photos/id/1016/1000/600/',
  ];

  return (
    <div>
      <Header title="Photo Gallery App" />
      <div className="container">
        <ImageCarousel images={carouselImages} />
        <div className="row mb-5">
          <ImageCard
            src={carouselImages[0]}
            title="Nature 1"
            description="A beautiful nature view."
          />
          <ImageCard
            src={carouselImages[1]}
            title="Nature 2"
            description="A calm lake in the mountains."
          />
          <ImageCard
            src={carouselImages[2]}
            title="Nature 3"
            description="A scenic mountain sunset."
          />
        </div>
      </div>
      <FormWithCards />
    </div>
  );
}

export default App;
