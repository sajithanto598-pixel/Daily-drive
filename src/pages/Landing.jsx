import Header from "../components/Header";
import Card from "../components/Card";
import Todocontainer from "../components/Todocontainer"
import React from "react";
import { useLocation } from "react-router-dom";

function Landing() {

    const data = useLocation()

    return (
        <div className="bg-black p-16">
            <div className="bg-white p-10 border rounded-md">
                <Header username = {data.state.user}></Header>
                <div className="flex align-center justify-between gap-10 py-8 flex-wrap">
                    <Card bg={"#8272DA"} title={"23"} sub={"Coimbatore"}></Card>
                    <Card bg={"#FD6663"} title={"April"} sub={"12 :00 pm"}></Card>
                    <Card bg={"#FCA201"} title={"Built Using"} sub={"React"}></Card>
                </div>

                <div>
                    <Todocontainer></Todocontainer>
                </div>
            </div>
        </div>

    )
}
export default Landing;