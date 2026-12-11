import { Link, Navigate, NavLink, useSearchParams, } from "react-router-dom"
import classes from "../Footer/Footer.module.scss"
import React, { useState } from "react";
import { Photo } from "../Photo"
export default function Header(){
    return(
        <>
            <footer>
                <div className={classes.centr}>
                    <div className={classes.raz}>
                        <div className={classes.left}>
                            <img src={Photo.Exotic} />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Sed ut perspiciatis unde omnis iste </p>
                            <img src={Photo.SIXmile} />
                        </div>
                        <div className={classes.right}>
                            <div className={classes.rzs}>
                                <h1>Menu</h1>
                                <p>Home</p>
                                <p>Our Menu</p>
                                <p>About Us</p>
                                <p>News</p>
                            </div>
                            <div className={classes.sda}>
                                <h1>Find Us</h1>
                                <p>Manikonda, Hyderabad, </p>
                                <p>Telangana, India, 500089 </p>
                                <p>+91 9515889944</p>
                                <p>design@chasvi.com</p>
                            </div>
                        </div>
                    </div>
                    <div className={classes.polosa}></div>
                    <p>@ Copyright Chasvi Co 2020, All right reserved.</p>
                </div>
            </footer>
        </>
    )
}