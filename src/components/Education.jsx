import React from 'react';

function Education(){
    return (
    <section className="my-12 font-mono">
      <h2 className="text-3xl font-semibold text-teal-900">Education</h2>
      <p className="text-lg mt-4">
        Where I've studied and currently studying.
      </p>
      <ul className="text-lg mt-4 list-disc list-inside text-gray-1000 space-y-2">
        <li>Primary School: <p>Elpidio R. Quirino Elementary school</p></li>
        <li>Junior High School: <p>Irisan National Highschool</p></li>
        <li>Senior High School: <p>Baguio City National Science Highschool </p></li>
        <li>College: <p>University of the Cordilleras</p></li>
        </ul>
    </section>
  );
}


export default Education;