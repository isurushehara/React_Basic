import Navbar from "./components/Navbar";
import Card from "./components/Card";

function App() {
  return (
    <div>
      <Navbar />

      <h1>Technologies</h1>

      <Card title="React" description="Frontend library" />
      <Card title="Node.js" description="Backend runtime" />
      <Card title="MySQL" description="Database" />
    </div>
  );
}

export default App;

