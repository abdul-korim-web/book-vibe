import React, { createContext, useState } from 'react';
export const bookContext = createContext()

const BookContex = ({children}) => {
    const [readBooks,setReadBooks] = useState([])
    const [wishList,setWishList] = useState([])

    return (
        <bookContext.Provider  value={{readBooks,setReadBooks,wishList,setWishList}}>
            {children}
        </bookContext.Provider>
    );
}

export default BookContex;
