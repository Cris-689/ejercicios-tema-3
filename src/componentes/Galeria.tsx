import 'bootstrap/dist/css/bootstrap.min.css';


import img1 from '../assets/images/1.png';
import img2 from '../assets/images/2.png';
import img3 from '../assets/images/3.png';

const galleryImages = [
  { id: 1, src: img1, alt: 'Imagen 1 de la galería' },
  { id: 2, src: img2, alt: 'Imagen 2 de la galería' },
  { id: 3, src: img3, alt: 'Imagen 3 de la galería' },
];


const Galeria: React.FC = () => {
  return (
    <div className="gallery-container">
      {galleryImages.map((image) => (
        <div key={image.id} className="gallery-item">
          <img 
            src={image.src} 
            alt={image.alt} 
            className="gallery-image"
          />
        </div>
      ))}
    </div>
  );
};

export default Galeria;