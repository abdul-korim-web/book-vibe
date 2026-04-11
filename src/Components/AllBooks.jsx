import React, { use } from "react";
import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";
const fetchBooks = fetch("./data/booksData.json").then((res) => res.json());
const AllBooks = () => {
  const booksData = use(fetchBooks);
  return (
    <div className="mt-10 md:mt-20 px-5 ">
      <h2 className="text-center font-bold text-[30px] md:text-[40px] text-[#131313]">
        Books
      </h2>
      {/* books card */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-fit mx-auto">
        {booksData?.map((item) => (
         <Link to={`/book/${item?.bookId}`}  key={item?.bookId} className=" h-[330px] md:h-[440px] w-full max-w-[180px] md:max-w-[374px] p-2 md:p-6  rounded-2xl border container">
            <div className="bg-[#F3F3F3] h-[150px] md:h-[200px] flex justify-center items-center rounded-2xl">
              {/* book image */}
              <img className="w-[100px] h-[100px] md:w-[150px] md:h-[150px] " src={item?.image} alt={item?.bookName} />
            </div>
            
              {/* book tag */}
              <ul  className="flex space-x-1 mt-2 flex-wrap md:mt-4 ">
              {item?.tags?.map((tag) => (
                  <li key={tag} className="text-[12px] md:text-[16px] p-1 md:p-2 bg-[#23BE0A]/5 text-[#23BE0A] rounded-2xl flex justify-center items-center font-medium"><p>{tag}</p></li>
                ))}
                </ul>

            <h2 className="text-[16px] mt-3 font-bold text-[#131313] md:text-[20px] ">{item?.bookName}</h2>
            <p className="text-sm mt-2 font-medium text-[#131313]/80 ">By : <span>{item?.author}</span></p>
            <hr className="mt-2" />
            <div className="flex justify-between mt-2 items-center ">
                <p className="font-medium text-[16px] text-[#131313] ">Fiction</p>
                <p className="flex  items-center space-x-2 text-[16px] text-[#131313] "> <span>{item?.rating}</span> <CiStar className=" text-xl"/> </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
