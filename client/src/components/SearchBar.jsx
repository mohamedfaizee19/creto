import React from "react";
import styled from "styled-components";
import { SearchRounded } from "@mui/icons-material";

const Container = styled.div`
  width: 100%;
  max-width: 700px;
  border: 1px solid ${({ theme }) => theme.text_secondary + 50};
  border-radius: 12px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Input = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
`;

const SearchBar = ({ search, handleChange }) => {
  return (
    <Container>
      <SearchRounded />
      <Input
        value={search}
        onChange={handleChange}
        placeholder="Search by prompt or author..."
      />
    </Container>
  );
};

export default SearchBar;
