import React from 'react';

function Skills(){
    return (
    <section className="my-12 font-mono">
      <h2 className="text-3xl font-semibold text-teal-900">Skills</h2>
      <p className="text-lg mt-4">
        Skills section:
        <ul className="text-lg mt-4 list-disc list-inside text-gray-1000 space-y-2">
            <li>Basic Coding</li>
            <li>Configuring Network</li>
            <li>Database Management</li>
        </ul>
      </p>
    </section>
  );
}


export default Skills;