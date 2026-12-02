import { createBrowserRouter } from "react-router";
import Home from "./Home";
import Rootlayout from "./Rootlayout";
import About from "./Section/About";
import { Component } from "react";
import Courses from "./Section/Courses";
import Teachers from "./Section/Teachers";
import Results from "./Section/Results";
import Contact from "./Section/Contact";
import Admission from "./Section/admission";


export const router =createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
      { index: true, Component: Home},
    { path: 'about', Component: About},
    {path:'course',Component:Courses},
        {path:'teachers',Component:Teachers},
            {path:'results',Component:Results},
                {path:'contact',Component:Contact},
                {path:'admission',Component:Admission}

    

    ],
  },
]);