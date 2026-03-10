import useFetch from "./useFetch";
function CustomHook() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      <h2>Custom Hook Example</h2>
      {data.map((item) => (
        <p key={item}>
          Title : {item.title} <br />
          ID : {item.id}
        </p>
      ))}
    </div>
  );
}
export default CustomHook;
