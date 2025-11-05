import React from "react";
import { Table } from "antd";
import WithLoader from "./WithLoader";

function CommentsTable({ data }) {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Comment", dataIndex: "body", key: "body" }
  ];

  return (
    <>
      <h2>Comments Table</h2>
      <Table dataSource={data} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
    </>
  );
}

export default WithLoader(CommentsTable, "https://jsonplaceholder.typicode.com/comments");

