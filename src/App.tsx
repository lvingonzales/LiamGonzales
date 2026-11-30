import { Button } from "./components/buttons";
import Carousel from "./components/carousel";
import ContactForm from "./components/contact-form";
import { Footer, Header } from "./components/layouts";
import { exampleProjects } from "./data";

function App() {
  return (
    <main className="flex flex-col gap-8">
      <Header />

      <div className="flex flex-col justify-center items-center gap-8">
        <div className="flex flex-col gap-4">
          <div className="text-darkred text-center flex flex-col gap-1">
            <h2 className="text-5xl">Liam Gonzales</h2>
            <h3>Software Developer | UI / UX Designer</h3>
          </div>
          <div className="flex justify-center">
            <a href="#contact-form">
              <Button className="bg-darkred text-background">Contact Me</Button>
            </a>
          </div>
        </div>
        <Carousel
          id="design"
          title="My Designs"
          description="Fully custom mockups, flows and prototypes made using Figma"
          type="design"
          projects={exampleProjects}
        />
        <Carousel
          id="projects"
          title="My Projects"
          description="Complete custom solutions built, tested, and deployed for clients with quality in mind."
          type="develop"
          projects={exampleProjects}
        />
        <ContactForm />

        <div className="flex justify-end w-full px-8 text-darkred">
          <a href="#root">Back To Top ▲</a>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default App;
