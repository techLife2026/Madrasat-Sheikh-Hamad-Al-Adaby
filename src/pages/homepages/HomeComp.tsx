// import React from 'react'

import Hero from "./Hero";
import Card from "./Card";
import ImpactSection from "./ImpactSection";
import Join from "./Join";
import Motto from "./Motto";
import Jion1 from "./Jion1";
import About from "./About";
import Programmes from "./Program";

const HomeComp = () => {
  return (
    <div>
      <Hero />
      <Motto />
      <About/>
      <ImpactSection />
      {/* <Card /> */}
      <Join />
      <Jion1/>
      <Programmes/>
      {/* <MembershipForm/> */}
    </div>
  );
};

export default HomeComp;
