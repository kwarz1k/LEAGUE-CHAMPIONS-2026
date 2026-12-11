import { Link, Navigate, NavLink, useSearchParams, } from "react-router-dom"
import classes from "../Header/Header.module.scss"
import React, { useState } from "react";
import { Photo } from "../Photo"
export default function Header(){
    return(
        <>
            <header>
                <nav>
                    <img src={Photo.stepa}></img>
                    <ul>
                        <li><a href="">Home</a></li>
                        <li><a href="">Our Menu</a></li>
                        <li><a href="">Gallery</a></li>
                        <li><a href="">About Us</a></li>
                        <li><a href="">More</a></li>
                    </ul>
                </nav>
            </header>
        </>
    )
}