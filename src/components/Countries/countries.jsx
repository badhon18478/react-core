import React, { use, useState } from 'react';
import Country from '../Country/country';
import './countries.css';
const Countries = ({ CountriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const handleVisitedCountries = countr => {
    console.log(countr);
    setVisitedCountries([...visitedCountries, countr]);
  };

  const countriesData = use(CountriesPromise);
  const countries = countriesData.countries;
  return (
    <div>
      <h2>Countries List:{countries.length} </h2>
      <h3>Visited Countries:{visitedCountries.length} </h3>
      {visitedCountries.map(cntr => (
        <li key={cntr.cca3.cca3}>{cntr.name.common}</li>
      ))}
      <div className="countries">
        {countries.map(countr => (
          <Country
            key={countr.cca3.cca3}
            countr={countr}
            handleVisitedCountries={handleVisitedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
