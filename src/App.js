import React, { useState, useEffect, useCallback } from "react";
import { Input, Select, Pagination, Spin, Empty } from "antd";
import axios from "axios";
import Character from "./Character";
import "./App.css";

const { Option } = Select;
const API_URL = "https://rickandmortyapi.com/api/character";

function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(API_URL, {
        params: { page, status, name },
      });
      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch {
      setCharacters([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, status, name]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  // Reset to page 1 whenever filters change
  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    setPage(1);
  };

  return (
    <div className="app">
      <h1 className="app-title">Rick &amp; Morty Characters</h1>

      <div className="filters">
        <Input
          placeholder="Search by name"
          value={name}
          onChange={handleNameChange}
          allowClear
          className="filter-input"
        />
        <Select
          placeholder="Filter by status"
          value={status || undefined}
          onChange={handleStatusChange}
          allowClear
          className="filter-select"
        >
          <Option value="alive">Alive</Option>
          <Option value="dead">Dead</Option>
          <Option value="unknown">Unknown</Option>
        </Select>
      </div>

      {loading ? (
        <div className="spinner">
          <Spin size="large" />
        </div>
      ) : characters.length === 0 ? (
        <Empty description="No characters found" />
      ) : (
        <>
          <div className="character-list">
            {characters.map((char) => (
              <Character
                key={char.id}
                name={char.name}
                image={char.image}
                status={char.status}
              />
            ))}
          </div>
          <Pagination
            className="pagination"
            current={page}
            total={totalPages * 20}
            pageSize={20}
            onChange={(p) => setPage(p)}
            showSizeChanger={false}
          />
        </>
      )}
    </div>
  );
}

export default App;
