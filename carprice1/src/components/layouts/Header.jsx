import React from 'react'
import {Link} from 'react-router-dom'
import img from '../assets/image/img1.jpg'
export default function Header() {
  return (
    <div>
        <div className="Header">
            <div className="Header-logo">
                <img src={img} alt=" "/>
            </div>
         <div className="navbar">
            <link to="/">Home</link>
            <link to="/about">About</link>
            <link to="/blog">Blog</link>
            <link to="/contact">Contact</link>
            </div>   
        </div>
    </div>
  )
}
