import React from "react";
import {  Routes, Route, Navigate } from "react-router-dom";
import AppHeader from "./Header/AppHeader";
import Games from "./Games";
import SinglePlayer from "./Oneplayer";
import TwoPlayer from "./Twoplayer";
import UsersTable from "./UsersTable";
import PostsTable from "./PostsTable";
import CommentsTable from "./CommentsTable";
import WithLoader from "./WithLoader"; 
import Todo from "./Todo";

function App() {

  return (
    <>
   
      <AppHeader />

      <div style={{ padding: "20px" }}>
        <Routes>
         
          <Route path="/games" element={<Games />}>
            <Route index element={<Navigate to="singleplayer" />} /> {/* default */}
            <Route path="singleplayer" element={<SinglePlayer />} />
            <Route path="twoplayer" element={<TwoPlayer />} />
          </Route>
          <Route path="/users" element={<UsersTable />} />
          <Route path="/posts" element={<PostsTable />} />
          <Route path="/comments" element={<CommentsTable />} />
          <Route path="/todo" element={<Todo />} />
        </Routes>
        <WithLoader />
        
      </div>
     </>
  );
}

export default App;




