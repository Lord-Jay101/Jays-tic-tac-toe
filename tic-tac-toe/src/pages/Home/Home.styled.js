import styled from "styled-components";


export const Input = styled.input`
  width: 280px;
  padding: 12px 16px;
  margin: 8px 0;

  border: 2px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;

  background: rgba(0, 0, 0, 0.25);
  color: #fff;

  font-size: 16px;
  outline: none;

  transition: all 0.2s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }

  &:focus {
    border-color: #8437f9;
    box-shadow: 0 0 10px rgba(132, 55, 249, 0.4);
    transform: scale(1.02);
  }
`;