import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_secc5.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data1, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/textswag')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

    return(
        <>
            <section className={classes.Five}>
                <div className={classes.centr}>
                    <div className={classes.right}>
                        <div className={classes.cee}>
                          {data1.map((item) => (
                            <div key={item.id}>
                              <div className={classes.krut}>
                                <div className={classes.krut1}>
                                    <h1>{item.H1_text}</h1>
                                    <p>{item.P_line}</p>
                                    <span>${item.P_dollar}</span>
                                </div>
                                <p>{item.P_text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                    </div>
                    <div className={classes.left}>
                        <img src={Photo.HSoo}></img>
                    </div>
                </div>
            </section>
        </>
    )
}