import Carousel from "./components/Carousel";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  const centerAlignDiv = { alignItems: "center", justifySelf: "center" };

  return (
    <ErrorBoundary>
      <Carousel style={centerAlignDiv}>
        <h1 style={centerAlignDiv}>Welcome 🙏</h1>
        <h1 style={centerAlignDiv}>Good Morning 🌅</h1>
        <h1 style={centerAlignDiv}>Good Noon ☀️</h1>
        <h1 style={centerAlignDiv}>Good Evening 🌇</h1>
        <h1 style={centerAlignDiv}>Good Night 🌙</h1>
        <h1 style={centerAlignDiv}>Thank You 🙏</h1>
      </Carousel>
    </ErrorBoundary>
  );
}

export default App;
