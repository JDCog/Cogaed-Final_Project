import { useState } from "react";

function AboutMe() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="my-8 font-mono">
     <img src="./public/me.jpg" className="rounded-full w-50 h-50 border-teal-500"></img>
     <h2 className="text-4xl font-bold"> Cogaed, JD Angel G.</h2>
      <h2 className="text-2xl font-bold text-teal-800">About Me</h2>
      <p>I am a college student aspiring to be a professional in the IT field.</p>
      {showMore && <p> Outlook: jgc8734@students.uc-bcf.edu.ph
        </p>}
      <button 
        onClick={() => setShowMore(!showMore)} 
        className="mt-2 px-4 py-2 bg-teal-800 text-white rounded">
        {showMore ? "Close" : "Email"}
      </button>
    </section>

  );
}

export default AboutMe;
