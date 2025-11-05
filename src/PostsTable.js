import React from "react";
import { Table } from "antd";
import WithLoader from "./WithLoader";

function PostsTable({ data }) {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Body", dataIndex: "body", key: "body" }
  ];

  return (
    <>
      <h2>Posts Table</h2>
      <Table dataSource={data} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
    </>
  );
}

export default WithLoader(PostsTable, "https://jsonplaceholder.typicode.com/posts");


