import { Facebook, Heart, LucideCircle, Mail, MapPin, Share2, Star, Twitter } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import axios from 'axios';

const Product = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('green');
  const [selectedSize, setSelectedSize] = useState('S');
  


  const { id } = useParams(); 
  
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null); 

  const fetchingById = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      const apiData = response.data;

    
      const enrichedProduct = {
        ...apiData,
        // API single image deta hai, hum usko array bana rahe hain gallery ke liye
        images: [apiData.image, apiData.image, apiData.image, apiData.image], 
        oldPrice: apiData.price + 10, // Fake old price
        reviewCount: apiData.rating.count,
        ratingValue: apiData.rating.rate
      };

      setProduct(enrichedProduct);
    } catch (error) {
      console.log("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const colors = [
  { name: 'green', hex: '#10b981' },
  { name: 'blue', hex: '#3b82f6' },
  { name: 'black', hex: '#000000' },
  { name: 'red', hex: '#ef4444' }
];

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  useEffect(() => {
    if (id) {
        fetchingById();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LucideCircle className="w-12 h-12 animate-spin text-blue-500" />
      </div>
    );
  }

 
  if (!product) {
    return <div className="text-center mt-10">Product Not Found</div>; 
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 bg-white font-sans text-gray-800">
      <div className="flex flex-col md:flex-row gap-8">
        
       
        <div className="w-full md:w-3/5 flex gap-4">
         
          <div className="flex flex-col gap-2 w-20">
            {product.images?.map((img, i) => (
              <img 
                key={i}
                src={img} 
                alt={`Thumbnail ${i}`}
                className={`w-full h-24 object-contain border cursor-pointer hover:opacity-80 p-2 ${selectedImage === i ? 'border-gray-800' : 'border-gray-200'}`}
                onMouseEnter={() => setSelectedImage(i)}
              />
            ))}
          </div>

         
          <div className="relative flex-1 bg-white border border-gray-100 flex items-center justify-center">
             
            <button className="absolute top-4 right-4 z-10 p-1 rounded-full bg-gray-100 hover:bg-gray-200">
                <Heart className="w-6 h-6 text-gray-600" />
            </button>
            
            <img 
              src={product.images[selectedImage]} 
              alt="Main Product" 
              className="w-auto h-96 object-contain max-w-full"
            />
          </div>
        </div>

       
        <div className="w-full md:w-2/5 flex flex-col gap-4">
          
          
          <h1 className="text-2xl font-bold uppercase tracking-wide">{product.title}</h1>

         
          <div className="flex items-center gap-2 text-sm">
            <div className="flex text-red-600">
               
               {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.ratingValue || 0) ? 'fill-current' : 'text-gray-300'}`} />
               ))}
            </div>
            <a href="#" className="underline text-gray-600 hover:text-black">{product.reviewCount} REVIEWS</a>
          </div>

          <div className="flex items-baseline gap-3 text-2xl font-bold text-red-600">
            ${product.price?.toFixed(2)}
            <span className="text-lg text-gray-400 font-normal line-through decoration-1">
              ${product.oldPrice?.toFixed(2)}
            </span>
          </div>

          
          <div className="mt-2">
            <p className="text-sm mb-2 font-medium">Color: <span className="text-gray-500 italic uppercase">{selectedColor}</span></p>
            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full border border-gray-300 shadow-sm focus:outline-none transition-all
                    ${selectedColor === color.name ? 'ring-2 ring-offset-2 ring-gray-800' : ''}`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          
          <div className="mt-2">
            <div className="flex justify-between items-center text-xs mb-2">
               <span className="font-medium">Size:</span>
               <button className="flex items-center gap-1 text-gray-500 hover:underline">
                 <MapPin size={12}/> Size Chart
               </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  disabled={size === 'XXL'}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-10 border text-sm font-medium flex items-center justify-center transition-colors
                    ${size === 'XXL' ? 'bg-gray-100 text-gray-300 cursor-not-allowed relative overflow-hidden' : 'hover:border-black'}
                    ${selectedSize === size && size !== 'XXL' ? 'border-2 border-black font-bold' : 'border-gray-200'}
                  `}
                >
                  {size}
                  {size === 'XXL' && (
                     <div className="absolute w-[140%] h-px bg-gray-300 rotate-45"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          
          <div className="mt-6 space-y-3">
            <button className="w-full bg-red-600 text-white font-bold py-3 hover:bg-red-700 transition uppercase tracking-wide">
              Add to Cart
            </button>
          </div>

          
          <div className="text-sm space-y-4 mt-4">
             <h3 className="font-bold border-b-2 border-black inline-block pb-1">Product Detail</h3>
             <p className="text-gray-600">
                {product.description}
             </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Product;