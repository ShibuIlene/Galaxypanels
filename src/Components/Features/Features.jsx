import React from 'react'
import './Features.css'
import feature1 from '../../assets/features_1.jpg'
import durability from '../../assets/durability.png'

export const Features = () => {
    return (
        <div className='features'>
            <div className='feature-part'>
                <div className="feature" >
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable1</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable2</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable3</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable4</h3>

                    </div>
                </div>
            </div>
            
            <div className='feature-part'>
                <div className="feature" >
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable1</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable2</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable3</h3>

                    </div>
                </div>
                <div className="feature">
                    {/* <img src={feature1} alt="" /> */}
                    <img src={durability} alt="" />
                    <div className="caption">
                        <h3>Durable4</h3>

                    </div>
                </div>
            </div>
            
        </div>
    )
}
