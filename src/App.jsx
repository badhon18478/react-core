import './App.css';
import { Suspense } from 'react';
import Countries from './components/Countries/Countries';
const user = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  return res.json();
};

function App() {
  const CountriesPromise = user();

  return (
    <>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Countries CountriesPromise={CountriesPromise}></Countries>
      </Suspense>
    </>
  );
}
// function Badhon(props) {
//   return (
//     <div>
//       <h1>hello iam badhon {props.titles}</h1>
//       <h1>hello iam badhon {props.titles}</h1>
//     </div>
//   );
// }
export default App;
