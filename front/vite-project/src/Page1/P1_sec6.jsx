import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_secc6.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/YEZZY')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Six}>
      <div className={classes.centr}>
        <p>Combo Offers</p>
        <h1>Best Recommendation Menu</h1>
        <div className={classes.konti}>
          
          <div className={classes.raz}>
            <div className={classes.kont}>
              <div>
                <h1>{data[0]?.text_h3}</h1>
              </div>
            </div>
          </div>

          <div className={classes.dva}>
            <div className={classes.kont}>
              <div>
                <h1>{data[1]?.text_h3}</h1>
              </div>
            </div>
          </div>

          <div className={classes.tri}>
            <div className={classes.kont}>
              <div>
                <h1>{data[2]?.text_h3}</h1>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
);

}