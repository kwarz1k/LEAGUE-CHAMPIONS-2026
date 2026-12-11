import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_secc2.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/main')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

    return(
        <>
            <section className={classes.Second}>
                <div className={classes.centr}>
                    <div className={classes.Up}>
                        <p>Discover</p>
                        <h1>Our Specialist Cuisine</h1>
                    </div>
                    <div className={classes.Down}>
                        <div className={classes.zxc1}>
                            <div className={classes.asd}>
                                <img src={Photo.bop}></img>
                                <div className={classes.kop}>
                                    <h1>Middle - East Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.zxc2}>
                            <div className={classes.asd}>
                                <img src={Photo.sox}></img>
                                <div className={classes.kop}>
                                    <h1>Korean Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.zxc2}>
                            <div className={classes.asd}>
                                <img src={Photo.bug}></img>
                                <div className={classes.kop}>
                                    <h1>Western Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.zxc1}>
                            <div className={classes.asd}>
                                <img src={Photo.kic}></img>
                                <div className={classes.kop}>
                                    <h1>Chinese Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}