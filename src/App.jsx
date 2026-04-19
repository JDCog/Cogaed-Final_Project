import './index.css'; 
import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";

function App(){
  return (
    <>
      <div 
        className="min-h-screen text-gray-900 font-mono">
      <header className="flex justify-center py-8 bg-teal-900 text-white">
            <div className="container max-w-6xl mx-auto p-6">
                <h1 className="text-4xl font-bold">My Portfolio</h1>
            </div>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />

      </main>
    </div>
    </>
  )
};
export default App;
