import { useState } from "react";
import "./Admin.scss";
import axios from "axios";
export interface INewtask {
  url: string;
  name: string;
  number: string;
  _id?: number;
  quantity: number;
}
export type IOrder = IResponse;

export interface IResponse {
  success: boolean;
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: INewtask[];
}

export const api_key = import.meta.env.VITE_KEY;

const Admin = () => {
  const [url, setUrl] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<string>("");

  const getTask = async () => {
    let { data } = await axios.get<IResponse>(api_key);
    setProduct(data); 
  };

  const addTask = async (newTask: INewtask) => {
    await axios.post(api_key, newTask);
    await getTask();
  };

  return (
    <div id="admin">
      <div className="container">
        <div className="admin">
          <h1>CREATE PRODUCT</h1>
          <div className="admin--input">
            <input
              type="text"
              placeholder="Product Url"
              onChange={(e) => setUrl(e.target.value)}
              value={url}
            />
            <input
              type="text"
              placeholder="Product Name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <input
              type="number"
              placeholder="Product Price"
              onChange={(e) => setNumber(e.target.value)}
              value={number}
            />
            <button
              onClick={() => addTask({ url: url, name: name, number: number })}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
