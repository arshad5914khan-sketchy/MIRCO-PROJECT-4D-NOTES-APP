import React, { useState } from 'react'
import './RightTop.css';
const RightTop = () => {
    const [firstname, setfirstname] = useState("")
    const [lastname, setlastname] = useState("")
    const [email, setemail] = useState("")
    const [company, setcompany] = useState("")
    const [phone, setphone] = useState("")

    // Prevents the default page reload and logs the actual form values
    function handleSubmit(e) {
        e.preventDefault()
        console.log({ firstname, lastname, email, company, phone })
    }

    return (
        <div>
            <p>Let's start with the basics</p>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="firstname">First Name</label>
                    <input
                        id="firstname"
                        type="text"
                        placeholder="Enter your first name"
                        value={firstname}
                        onChange={(e) => setfirstname(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="lastname">Last Name</label>
                    <input
                        id="lastname"
                        type="text"
                        placeholder="Enter your last name"
                        value={lastname}
                        onChange={(e) => setlastname(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="company">Company Name</label>
                    <input
                        id="company"
                        type="text"
                        placeholder="Enter the company name"
                        value={company}
                        onChange={(e) => setcompany(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setphone(e.target.value)}
                    />
                </div>
                <button type="submit">Continue</button>
            </form>
        </div>
    )
}

export default RightTop