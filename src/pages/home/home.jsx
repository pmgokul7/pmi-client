import { Avatar, Button } from "reshaped";
import { Icon } from "reshaped";
import { FaPlus } from "react-icons/fa";
import { IoChatbubblesOutline } from "react-icons/io5";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import "./home.css"


export const Home = () => {
  return (
    <div className="home-container">
      <section className="home-header-1" >
        <div className="home-arrow-container">
          <Button size="small" variant="ghost"><FaArrowLeft />
          </Button>
          <Button size="small" variant="ghost"><FaArrowRight />
          </Button>
        </div>
      </section>
      <div className="main-3">
        <section className="home-section-1">
          <div className="top">
            <Avatar squared="true" />
            <Button size="large"><IoChatbubblesOutline /></Button>
            <Button size="large"><IoChatbubblesOutline /></Button>
            <Button size="large"><IoChatbubblesOutline /></Button>
            <Button size="large"><IoChatbubblesOutline /></Button>

          </div>
          <div className="bottom">
            <Button><FaPlus /></Button>
            <Avatar squared="true" />
          </div>
        </section>
        <section className="home-section-2">d</section>
        <section className="home-section-3">d</section>
      </div>

    </div>
  );
}