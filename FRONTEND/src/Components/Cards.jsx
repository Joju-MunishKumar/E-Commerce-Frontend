import React, { useEffect, useState } from "react";
import axios from "axios";
import { LucideCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReactPaginate from 'react-paginate';

const Cards = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [itemOffset, setItemOffset] = useState(0); 
  const itemsPerPage = 8; 

  const navigate = useNavigate();

  let ProductFetching = async () => {
    try {
      setLoading(true);
      let response = await axios.get("https://fakestoreapi.com/products");
      setProduct(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  let handlepreview = (id) => {
    navigate(`/product/${id}`);
  };

  const filterProduct = product.filter((item) => {
    return item.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const endOffset = itemOffset + itemsPerPage;
  const currentItems = filterProduct.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(filterProduct.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filterProduct.length;
    setItemOffset(newOffset);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    setItemOffset(0);
  }, [searchQuery]);

  useEffect(() => {
    ProductFetching();
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-screen">
          <LucideCircle className="w-12 h-12 animate-spin text-blue-500" />
        </div>
      ) : (
        <div className="container mx-auto p-4">

          <div className ="flex flex-col align-middle md:justify-around text-center my-3 mb-[5vh] py-3 text-gray-800 bg-amber-400 md:flex-row " >
            <h1 className="text-[3vw] font-bold text-center">
              Discover Our Products
            </h1>
            <div className="flex justify-center items-center space-x-4 ">
              <input
                onChange={(e) => setSearchQuery(e.target.value)}
                type="text"
                placeholder="Search..."
                className="p-1 max-md:w-[50vw] md:w-[30vw] rounded-md bg-gray-700 px-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-1 rounded-md">
                search
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 space-y-9 min-h-[600px]">
            {currentItems.length > 0 ? (
              currentItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
                  onClick={() => handlepreview(item.id)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[200px] w-full object-contain mt-4"
                  />
                  <div className="p-4">
                    <h2 className="text-xl font-semibold mb-2">
                      {item.title.slice(0, 15)}...
                    </h2>
                    <p className="text-gray-600 mb-4">
                      {item.description.slice(0, 70)}...
                    </p>
                    <div className="flex items-center mt-2 mb-4">
                      {[...Array(Math.round(item.rating.rate))].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.565-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.929 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-2 text-gray-600">
                        ({item.rating.count})
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-amber-600">
                        Price : ${item.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-xl text-gray-500 mt-10">
                No products found.
              </div>
            )}
          </div>

          {filterProduct.length > itemsPerPage && (
            <ReactPaginate
              breakLabel="..."
              nextLabel="Next >"
              onPageChange={handlePageClick}
              pageRangeDisplayed={3}
              pageCount={pageCount}
              previousLabel="< Previous"
              renderOnZeroPageCount={null}
              containerClassName="flex justify-center items-center gap-2 mt-8 mb-4"
              pageLinkClassName="px-4 py-2 border rounded hover:bg-gray-100 cursor-pointer"
              previousLinkClassName="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 cursor-pointer font-bold"
              nextLinkClassName="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 cursor-pointer font-bold"
              activeLinkClassName="bg-gray-800 text-white border-gray-800 pointer-events-none"
              disabledLinkClassName="opacity-50 cursor-not-allowed"
            />
          )}
        </div>
      )}
    </>
  );
};

export default Cards;