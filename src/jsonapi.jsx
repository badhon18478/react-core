import { use } from 'react';
import Show from './show';
export default function Friends({ data }) {
  const friend = use(data);
  return (
    <div className="card6">
      <h1>total : {friend.length}</h1>
      {friend.map(frnd => (
        <Show frnd={frnd}></Show>
      ))}
    </div>
  );
}
