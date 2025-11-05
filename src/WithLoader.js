import React, { useEffect, useState } from "react";
import { Spin } from "antd";
import axios from "axios";

function WithLoader(WrappedComponent, apiUrl) {
  return function WithLoaderComponent() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);

    useEffect(() => {
      axios.get(apiUrl)
        .then(res => {
          setData(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("API Error:", err);
          setLoading(false);
        });
    }, []);

    if (loading) {
      return (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <Spin size="large"  />
        </div>
      );
    }

    return <WrappedComponent data={data} />;
  };
}

export default WithLoader;

