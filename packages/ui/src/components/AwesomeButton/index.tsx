/** @jsxImportSource @emotion/react */
import React from 'react';
import { css } from '@emotion/react';

export interface AwesomeButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
}

export const AwesomeButton: React.FC<AwesomeButtonProps> = ({ onClick, children }) => {
  const buttonStyle = css`
    padding: 0.75rem 1.5rem;
    border-radius: 0.375rem; /* Rounded corners */
    font-weight: 600; /* Semi-bold font */
    color: white; /* White text */
    background-color: #b70000; /* Blue background */
    transition: background-color 0.2s ease-in-out; /* Smooth transition for hover effect */
    cursor: pointer;
    border: none;
    &:hover {
      background-color: theme('colors.blue.700'); /* Darker blue on hover */
    }
    &:focus {
      outline: none; /* Remove default focus outline */
      box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.5); /* Add a focus box shadow */
    }
    &:active {
      background-color: theme('colors.blue.900'); /* Even darker blue when active */
    }
  `;

  return (
    <button css={buttonStyle} onClick={onClick}>
      {children}
    </button>
  );
};
