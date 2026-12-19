import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import OurClients from "./components/Clients/OurClients";
import Communities from "./components/Communities/Communities";
import Unlock from "./components/Unloack/Unlock";
import Achievements from "./components/Achievements/Achievements";
import Calender from "./components/Calender/Calender";
import Customers from "./components/Customers/Customers";
import Updates from "./components/Updates/Updates";
import Footer1 from "./components/Footers/Footer1";
import FooterBig from "./components/Footers/FooterBig";

function App() {
  return (
    <div className="app">
      <Header />
      <div className="home">
        <Hero />
        <OurClients />
        <Communities />
      </div>
      <div className="body">
        <Unlock />
        <Achievements/>
        <Calender/>
        <Customers />
        <Updates/>
      </div>
      <div className="footer">
        <Footer1 />
        <FooterBig />
      </div>
    </div>
  );
}

export default App;
