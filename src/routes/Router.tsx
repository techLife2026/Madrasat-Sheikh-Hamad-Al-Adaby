import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import HomeComp from "../pages/homepages/HomeComp";
import MembershipForm from "../pages/homepages/MembershipForm";
import ContactLayout from "../Layout/ContactLayout";
import Contact from "../pages/contactpages/Contact";
import Enrol from "../pages/homepages/Enrol";
import ProgramLayout from "../Layout/ProgramLayout";
import Programmes from "../pages/programpages/Porgram";
import EnrolLayout from "../Layout/EnrolLayout";
import AboutLayout from "../Layout/AboutLayout";
import AboutComp from "../pages/aboutpages/AboutComp";

export const element = createBrowserRouter([
    {
        path:"/",
        element: <HomeLayout/>,
        children:[{
            index: true,
            element: <HomeComp/>
        }]
    },
     {
        path:"/member",
        element: <MembershipForm/>,
    },
     {
        path:"/enrol",
        element: <EnrolLayout/>,
        children: [{
            index: true,
            element: <Enrol/>
        }]
    },
    {
        path:"/contact",
        element: <ContactLayout/>,
        children:[{
            index: true,
            element: <Contact/>
        }]
    },
    {
        path:"/program",
        element: <ProgramLayout/>,
        children:[{
            index: true,
            element: <Programmes/>
        }]
    },
     {
        path:"/about",
        element: <AboutLayout/>,
        children:[{
            index: true,
            element: <AboutComp/>
        }]
    },
])