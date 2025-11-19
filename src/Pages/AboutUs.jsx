import React from 'react'
import "../Pages/Css/AboutUs.css"
import logo from "../assets/Clip-Group_2-scaled.jpg"

const AboutUs = () => {
  return (
    <div >
        <div className="about">
            <div className="inner-about">
                <h1 className="para">Real Work. Real Change</h1>
            </div>
        </div>
        <div className="vision">
            <div className="heading"><p>OUR STORY</p></div>
            <div className="content-about">
                <p>Smile Foundation was initiated in 2002 when a group of friends came 
                together with the intention of giving back to the society. They were 
                inspired by the thought and philosophy of Peter Senge, the founder of the 
                Society for Organizational Learning who has propagated that 
                “sustainability, social equality and the environment are now business
                problems…” and corporate leaders can’t expect governments to solve them alone.</p>
                <br/>
                <p>What triggered these thoughts was the liberalisation of the Indian economy in the 1990’s which brought with it immense opportunities. Business revived, and India became not just a market, but also an investment prospect for the developed world. Disposable incomes and early settlements became a living reality for the working middle-class. For the first time in India, professionals could think beyond making a living, and contribute towards the society.</p>
            </div>
        </div>
        <div className="about-logo"><img src={logo} alt=""/></div>
        <div className="vision">
            <div className="heading"><p>VISION</p></div>
            <div className="content-flex">
                <div className="flex-inside">
                    <img src="https://www.smilefoundationindia.org/wp-content/uploads/2022/10/Group_.png.webp" alt=""/>
                    <p>Work as a catalyst in bringing sustainable change in the lives of lesser privileged children and families with a life-cycle approach of development</p>
                </div>
                <div className="flex-inside">
                    <img src="https://www.smilefoundationindia.org/wp-content/uploads/2022/10/Group_2.png.webp" alt=""/>
                    <p>Enable the civil society across the world to engage proactively in the change process through the philosophy of civic driven change</p>
                </div>
                <div className="flex-inside">
                    <img src="https://www.smilefoundationindia.org/wp-content/uploads/2022/10/Group_3.png.webp" alt=""/>
                    <p>Adopt highest standards of governance to emerge as a leading knowledge and technology driven, innovative and scalable development institution</p>
                </div>
            </div>
        </div>
        <div className="vision">
            <div className="heading"><p>MISSION</p></div>
            <div className="mission">
                <img src="https://www.smilefoundationindia.org/wp-content/uploads/2022/10/Group_4.png" alt=""/>
                <p>Smile Foundation is to empower underprivileged children, youth and women through relevant education, innovative healthcare and market-focused livelihood programmes. Smile Foundation is to deploy best possible methodology and technology for achieving ideal SROI (social return on investment), to practice and promote good governance. To link business competitiveness of the corporate with social development initiatives; also to sensitize privileged children, youth and citizens in general to promote Civic Driven Change.</p>
            </div>
        </div>
        <div className="vision">
            <div className="heading"><p>PHILOSOPHY OF CHANGE</p></div>
            <div className="content-about">
                <p>While our focus as a development organisation has been first and foremost to work on the ground for bringing positive change in the lives of the less privileged children and families, we have been making equal efforts to sustain this change, by sensitising and engaging the privileged masses towards their social responsibility. Not remaining restricted to the community, and with the aim of achieving sustainable development in a wider social context, Smile Foundation has adopted the principle of Civic Driven Change, making the civil society an active partner in all its welfare initiatives.</p>
            </div>
        </div>
    </div>
  )
}

export default AboutUs