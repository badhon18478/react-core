export default function Show({ frnd }) {
  return (
    <div>
      <h1>name: {frnd.name}</h1>
      <h1>email: {frnd.email}</h1>
      <h1>phone: {frnd.phone}</h1>
      <h1>website: {frnd.website}</h1>
      <hr />
    </div>
  );
}
