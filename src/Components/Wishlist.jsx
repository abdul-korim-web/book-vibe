
import React, { useContext, useEffect, useState } from 'react';
import { bookContext } from '../context/BookContex';
import { Card, CloseButton, toast } from "@heroui/react";
import { IoLocationOutline } from "react-icons/io5";
import { BsPersonFillCheck } from "react-icons/bs";
import { HiOutlineNewspaper } from "react-icons/hi";
import { useNavigate } from 'react-router-dom';


const Wishlist = ({sortValue, wishBookData}) => {
    const {wishList,setWishList} = useContext(bookContext)
       const [sortWishBooks,setWishReadBooks] = useState(wishList)
       const navigate = useNavigate()
       const handelRemoveBook = async(book) =>{
           try {
               const  filterBookData = await wishList?.filter(readbook=>readbook?.bookId !==book.bookId)
               setWishList(filterBookData)
               setWishReadBooks(filterBookData)
               toast.success(`${book?.bookName} is already exit your wish list`)
           } catch (error) {
               console.log(error?.message);
           }
       }
       const sortData = async()=>{
        console.log(sortValue);
           try {
               console.log(sortValue);
               if (sortValue=="page") {
                   const sort= await [...wishList].sort((a,b)=>a?.totalPages - b?.totalPages)
                   setWishReadBooks(sort)
                   
               } else if (sortValue == "rating"){
                   const sort= await [...wishList].sort((a,b)=>a?.rating - b?.rating)
                   setWishReadBooks(sort)
               } else{
                   setWishReadBooks(wishList)
               }
           } catch (error) {
               console.log(error?.message);
           }
       }
       useEffect(() => {
           
          sortData()
       }, [sortValue]);
       if (!sortWishBooks || sortWishBooks.length === 0) {
     return (
       <div className="flex flex-col items-center justify-center py-20 text-center">
         <img
           src="./images/no-book-found.png"
           alt="no books"
           className="w-[120px] md:w-[160px] opacity-70 mb-4"
         />
         <h2 className="text-xl md:text-2xl font-semibold text-[#131313]">
           No Read Books Found
         </h2>
         <p className="text-sm text-gray-500 mt-2">
           You haven't added any books to your wish list yet.
         </p>
       </div>
     );
   }
    return (
            <div className="  px-4">
              {sortWishBooks?.map((book) => (
                <Card
                  key={book?.bookId}
                  className="w-full flex flex-col md:flex-row gap-5 p-4 mt-6"
                >
                  <div className="w-full md:w-[200px] flex justify-center items-center bg-[#F3F3F3] rounded-2xl p-4">
                    <img
                      className="w-[100px] h-[100px] md:w-[140px] md:h-[140px] object-contain"
                      src={book?.image}
                      alt={book?.bookName}
                    />
                  </div>
        
                  <div className="flex-1 relative">
                    <h2 className="text-[16px] md:text-[20px] font-bold text-[#131313]">
                      {book?.bookName}
                    </h2>
        
                    <p className="text-sm mt-1 text-[#131313]/80">
                      By : <span>{book?.author}</span>
                    </p>
        
                    <div className="flex flex-wrap gap-2 mt-3 items-center">
                      <span className="font-bold text-sm">Tag</span>
                      {book?.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="text-[12px] md:text-[14px] px-3 py-1 bg-[#23BE0A]/5 text-[#23BE0A] rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
        
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mt-3 text-sm">
                      <div className="flex items-center gap-2">
                        <IoLocationOutline />
                        <span>
                          Year: {book?.yearOfPublishing}
                        </span>
                      </div>
        
                      <div className="flex items-center gap-2">
                        <BsPersonFillCheck />
                        <span>Publisher: {book?.publisher}</span>
                      </div>
        
                      <div className="flex items-center gap-2">
                        <HiOutlineNewspaper />
                        <span>Pages: {book?.totalPages}</span>
                      </div>
                    </div>
        
                    <div className="flex flex-wrap gap-2 mt-4 items-center">
                      <span className="text-[12px] md:text-[14px] px-3 py-1 bg-[#328EFF]/15 text-[#328EFF] rounded-full">
                        Category: {book?.category}
                      </span>
        
                      <span className="text-[12px] md:text-[14px] px-3 py-1 bg-[#FFAC33]/15 text-[#FFAC33] rounded-full">
                        Rating: {book?.rating}
                      </span>
        
                      <button onClick={()=>navigate(`/book/${book?.bookId}`)} className="cursor-pointer px-4 py-2 rounded-full text-white bg-[#23BE0A] text-sm md:text-base">
                        View Details
                      </button>
                    </div>
        
                    <CloseButton onClick={()=>handelRemoveBook(book)} className="absolute top-0 right-0" />
                  </div>
                </Card>
              ))}
            </div>
          );
}

export default Wishlist;
