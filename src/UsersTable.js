import React from "react";
import { Table } from "antd";
import WithLoader from "./WithLoader";

function UsersTable({ data }) {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "City", dataIndex: ["address", "city"], key: "city" }
  ];

  return (
    <>
      <h2>Users Table</h2>
      <Table dataSource={data} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
    </>
  );
}

export default WithLoader(UsersTable, "https://jsonplaceholder.typicode.com/users");


