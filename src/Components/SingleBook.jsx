import { Button, toast } from "@heroui/react";
import React, { use, useContext } from "react";
import { useParams } from "react-router-dom";
import { bookContext } from "../context/BookContex";
const fetchBooks = fetch("/data/booksData.json").then((res) => res.json());
const SingleBook = () => {
  const { id } = useParams();
  const books = use(fetchBooks);
  const book = books?.find((item) => item?.bookId == id);
  if (!book) {
    return <div>Not found</div>;
  }
  const {readBooks,setReadBooks,setWishList,wishList} = useContext(bookContext)
  const handelReadBooks = async(book)=>{
    try {
      const exitBook = await readBooks.find(readBook=>readBook?.bookId == book?.bookId)
      if (exitBook) {
        return toast?.danger(`${book?.bookName} is already exit your read list`)
      }
      setReadBooks([...readBooks,book])
      toast?.success(`${book?.bookName} successfuly added your read list`)
      
    } catch (error) {
      console.log(error?.message || error);
    }
  }
  const handelWishList = async(book)=>{
    try {
      const exitBook = await wishList.find(readBook=>readBook?.bookId == book?.bookId)
      if (exitBook) {
        return toast?.danger(`${book?.bookName} is already exit your wish list`)
      }
      setWishList([...readBooks,book])
      toast?.success(`${book?.bookName} successfuly added your wish list`)
      
    } catch (error) {
      console.log(error?.message || error);
    }
  }
  return (
    <div className="flex flex-col p-5 md:p-10 mt-5 md:mt-10 md:flex-row md:justify-between md:items-center space-x-[100px] ">
      <div className="bg-[#F3F3F3] h-[300px] md:h-[650px]  flex justify-center items-center rounded-2xl md:w-[40%]">
        {/* book image */}
        <img
          className="w-[70%] md:w-[400px] md:h-[500px] h-[80%] md:w-[150px] md:h-[150px] rounded-2xl md:hover:transition-all md:hover:duration-300 md:hover:w-[450px] md:hover:h-[550px] "
          src={book?.image}
          alt=""
        />
      </div>
      
      <div className="mt-10 md:w-[60%]">
        {/* book details */}
        <h2 className="font-bold text-[30px] italic text-[#131313] font-mono ">
          {book?.bookName}
        </h2>
        <h2 className="text-[18px] mt-1 italic font-medium text-[#131313] ">
          {book?.author}
        </h2>
        <hr className="text-[#131313]/15 mt-3 " />
        <p className="mt-3 text-[#131313]80 text-[20px] font-medium ">
          Fiction
        </p>
        <hr className="text-[#131313]/15 mt-3 " />
        <p className="text-[#131313]  text-[16px] mt-3 ">
          <span className="font-bold">review : </span> {book?.review}{" "}
        </p>
        <ul className="flex space-x-5 flex-wrap mt-5 items-center  ">
          {/* book tag */}
          <li className="italic font-bold text-[#131313] ">tag </li>
          {book?.tags?.map((tag) => (
            <li
              key={tag}
              className="text-[12px] md:text-[16px] py-[7px] px-[16px]  bg-[#23BE0A]/5 text-[#23BE0A] italic rounded-[30px] flex justify-center items-center font-bold"
            >
              <p>{tag}</p>
            </li>
          ))}
        </ul>
        <hr className="text-[#131313]/15 mt-5 " />
        <div className="flex flex-col space-y-[12px] w-[200px] mt-5">
          <div className="flex  justify-between items-center">
            <p className="text-[#131313]/70 italic ">Number of Pages:</p>
            <p className="font-semibold text-[#131313]">{book?.totalPages}</p>
          </div>
          <div className="flex  justify-between items-center">
            <p className="text-[#131313]/70 italic ">Publisher</p>
            <p className="font-semibold text-[#131313]">{book?.publisher}</p>
          </div>
          <div className="flex  justify-between items-center">
            <p className="text-[#131313]/70 italic ">Year of Publishing:</p>
            <p className="font-semibold text-[#131313]">
              {book?.yearOfPublishing}
            </p>
          </div>
          <div className="flex  justify-between items-center">
            <p className="text-[#131313]/70 italic ">Rating</p>
            <p className="font-semibold text-[#131313]">{book?.rating}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 md:space-x-5 mt-5 md:mt-10">
          <Button onClick={()=>handelReadBooks(book)} className="p-[22px]  rounded-[8px] text-black bg-transparent border border-[#131313]/30 font-semibold text-[18px]  ">
           Read
          </Button>
          <Button onClick={()=>handelWishList(book)} className="p-[22px]  rounded-[8px] text-white bg-[#50B1C9] font-semibold text-[18px]  italic ">
            Wishlist
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SingleBook;
