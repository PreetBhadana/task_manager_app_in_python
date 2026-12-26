function HeaderComponent({ name, show, setShow=() => {}, tasks, loading, error }) {

  return (
    <div>
      <h1>
        {name ? `${name}'s` : 'My'} Tasks
      </h1>
      {!loading && !error && (
        <button onClick={() => setShow(!show)}>{show ? "Hide tasks" : "Show tasks"}</button>
      )}
    </div>
  );
}

export default HeaderComponent;