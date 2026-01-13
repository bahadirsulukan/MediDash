import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="top-header">
      <span className="practice-name">Practice name</span>
      <input className="search-bar" type="text" placeholder="search" />
      <span className="date">Sunday 17 May 2025, 11:16</span>
      <span className="icon user">&#128100;</span>
      <span className="icon settings">&#9881;</span>
    </header>
  );
}