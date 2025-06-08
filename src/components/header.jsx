import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="top-header">
      <span className="practice-name">practice name</span>
      <input className="search-bar" type="text" placeholder="suchen" />
      <span className="date">Sonntag 17. Mai 2025, 11:16</span>
      <span className="icon user">&#128100;</span>
      <span className="icon settings">&#9881;</span>
    </header>
  );
}