import LinuxTerminal from "./components/LinuxTerminal";

function App() {
  return (
    <div className="app">
      <LinuxTerminal
        username="rittam"
        hostname="ubuntu"
        height={600}
      />
    </div>
  );
}

export default App;