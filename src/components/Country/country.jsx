import React, { useState } from 'react';
import './country.css';
const Country = ({ countr, handleVisitedCountries }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
    handleVisitedCountries(countr);
  };

  return (
    <div className={`country ${visited && 'countryvisited'}`}>
      <h2>Country Name: {countr.name.common}</h2>
      <h3>Official Name: {countr.name.official}</h3>

      <img src={countr.flags.flags.png} alt="flag" />
      <button
        onClick={handleVisited}
        style={{
          border: '2px solid red',
          margin: '20px',
          padding: '15px',
          borderRadius: '20px',
          backgroundColor: '#e6f7ff',
        }}
      >
        {visited ? 'visited' : 'not visited'}
      </button>
    </div>
  );
};

export default Country;
