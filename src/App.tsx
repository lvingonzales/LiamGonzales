import { Button } from "./components/buttons";
import Carousel from "./components/carousel";
import { Footer, Header } from "./components/layouts";
import { exampleProjects } from "./data";

function App() {
  return (
    <main className="flex flex-col gap-4">
      <Header />

      <div className="flex flex-col justify-center items-center gap-8">
        <div className="flex flex-col gap-4">
          <div className="text-darkred text-center flex flex-col gap-1">
            <h2 className="text-5xl">Liam Gonzales</h2>
            <h3>Software Developer | UI / UX Designer</h3>
          </div>
          <div className="flex justify-center">
            <Button className="bg-darkred text-background">Contact Me</Button>
          </div>
        </div>
        <Carousel
          title="My Designs"
          description="Fully custom mockups, flows and prototypes made using Figma"
          type="design"
          projects={exampleProjects}
        />
      </div>

      <Footer />
    </main>
  );
}

export default App;
