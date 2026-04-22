import Footer from "./components/Footer";
import FormMovie from "./components/FormMovie";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <main className="grow container mx-auto my-4 ">
        <FormMovie></FormMovie>
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
