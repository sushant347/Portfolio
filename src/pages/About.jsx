import React from 'react';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <div>
          <h2>About me<span>.</span></h2>
          <p className="education">B.E. in Computer Engineering<br />Himalaya Engineering College<br />Lalitpur, Nepal · Class of 2027 (expected)</p>
        </div>
        <div className="story">
          <p>I’m interested in what happens between a suggestion on screen and the moment someone decides to trust it.</p>
          <p>In LipiAI, that means giving writers a choice when a Nepali word has several possible spellings. In Campus Service Hub, it means letting administrators see a student’s menu before publishing a change.</p>
          <p>I study computer engineering in Nepal and I’m looking for opportunities in full-stack development and applied machine learning.</p>
        </div>
      </div>
    </section>
  );
}
