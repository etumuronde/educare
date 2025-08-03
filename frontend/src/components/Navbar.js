import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Educare</Link></li>
        <li><Link to="/classes">Classes</Link></li>
        <li><Link to="/calendar">Schedules</Link></li>
        <li><Link to="/results">Results</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;