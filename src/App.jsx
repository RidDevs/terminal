import LinuxTerminal from "./components/LinuxTerminal";

function App() {
  return (
    <div className="app">
      <LinuxTerminal
        username="user"
        hostname="linux"
        height={600}
      />
    </div>
  );
}

export default App;