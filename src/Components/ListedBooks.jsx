import React, { useContext, useState } from "react";
import { ListBox, Select } from "@heroui/react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadBooks from './ReadBooks';
import { bookContext } from "../context/BookContex";
import ReadBooksSection from "./ReadBooks";
import Wishlist from "./Wishlist";

const ListedBooks = () => {
  const [sortValue, setSortValue] = useState("");
  const {readBooks,wishList} = useContext(bookContext)
  return (
    <div className="md:px-20">
      <div className="flex justify-center mt-10 ">
        <Select className="w-[200px] mb-10" placeholder="sort">
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox >
              <ListBox.Item
                id="florida"
                textValue="page"
                onClick={() => setSortValue("page")}
              >
                sort by page
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item
                id="delaware"
                textValue="rating"
                onClick={() => setSortValue("rating")}
              >
                sort by rating
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <div>
        <Tabs>
          <TabList>
            <Tab>Read Books</Tab>
            <Tab>Wishlist Books</Tab>
          </TabList>

          <TabPanel >
            <ReadBooks readBooksData={readBooks} sortValue={sortValue}/>
          </TabPanel>
          <TabPanel>
            <Wishlist sortValue={sortValue} wishBookData= {wishList}/>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};

export default ListedBooks;
