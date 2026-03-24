// import React from 'react'
// import './Gallery.css'
// import img1 from '../../assets/gallery-1.jpg'

// export const Gallery = () => {
//   return (
//     <div className="gallery">
//         <div className="gallery-item img-fluid">
//             <img src={img1} alt="Gallery Item 1" />
//             <img src={img1} alt="Gallery Item 1" />
//             <img src={img1} alt="Gallery Item 1" />
//             <img src={img1} alt="Gallery Item 1" />            
//         </div>
//         <button className='btn dark-btn'>See More</button>
//     </div>
//   )
// }

import { useState } from "react";
import img1 from '../../assets/gallery-1.jpg'
import './Gallery.css'
 
export const Gallery = () => {
  const images = [
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
    "https://via.placeholder.com/300",
  ];

  const [visibleCount, setVisibleCount] = useState(4);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const showLess = () => {
    setVisibleCount(4);
  };

  return (
    <div className="gallery-section">
      <div className="gallery-grid">
        {images.slice(0, visibleCount).map((img, index) => (
          <img key={index} src={img1} alt="gallery" className="gallery-img" />
        ))}
      </div>

      {visibleCount < images.length && (
        <button onClick={handleShowMore} className="show-more-btn">
          Show More
        </button>
      )}

      {visibleCount > 4 && (
          <button onClick={showLess} className="show-more-btn" >
            Show Less
          </button>
        )}
    </div>
  );
}

