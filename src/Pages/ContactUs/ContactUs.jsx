import React, { useRef } from "react";
import {
    FaMapMarkerAlt,
    FaBuilding,
    FaWarehouse,
    FaCity,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { GiFactory, GiModernCity } from "react-icons/gi";
import { RiBuilding2Fill } from "react-icons/ri";
import { BsPinMapFill } from "react-icons/bs";
import { HiOfficeBuilding } from "react-icons/hi";
import ContactUsCard from "../../Components/Cards/ContactusCard";
import Contactus from '../../Zustand/ApiGet/ContactusStore';
import { useEffect } from "react";

export default function ContactUs() {

    const {contactusList, loading,error,contactusFetch} = Contactus();

    useEffect(()=>{
contactusFetch()
    },[contactusFetch])

    // console.log(contactusList)

    
    const nameRef = useRef(null);
    const phoneRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);
    const handleCancel = () => {
        if (nameRef.current) nameRef.current.value = "";
        if (phoneRef.current) phoneRef.current.value = "";
        if (emailRef.current) emailRef.current.value = "";
        if (messageRef.current) messageRef.current.value = "";
    };
    // Posting api call
    const formHandler = async (e) => {
        e.preventDefault();
        const name = nameRef.current.value;
        const phone = phoneRef.current.value;
        const email = emailRef.current.value;
        const message = messageRef.current.value;

        const formData = {
            name,
            phone,
            email,
            message,
        };

        try {
            const response = await fetch("https://cervino-ceramix-backend-production.up.railway.app/api/contact-us", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Something went wrong!");
            }

            const result = await response.json();
            console.log("Form submitted successfully:", result);

            // Optionally clear the form
            handleCancel();
            alert("Message sent successfully!");

        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to send message. Please try again.");
        }
    };

    return (
        <div className="flex flex-col gap-12">
            {/* Hero Header */}
            <header className="relative w-full h-[60vh] flex items-center justify-center text-center overflow-hidden">
                <img
                    src="https://res.cloudinary.com/dy6a2ncau/image/upload/v1750052432/contact_us_sjwi5e.jpg"
                    alt="Contact Banner"
                    className="absolute w-full h-full object-bottom-right"
                />
                <div className="absolute inset-0 bg-black/60" />
                <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
                    Contact Us
                </h1>
            </header>

            {/* Contact Info & Form Section */}
            <section className="container mx-auto px-4 py-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 mb-4 gap-10">
                    {/* Contact Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[100vh] overflow-y-auto custom-scroll">
                        {contactusList.map((card, index) => (
                            <ContactUsCard
                                key={index}
                                icon={card.icon}
                                Office={card.Office}
                                add1={card.add1}
                                add2={card.add2}
                            />
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white  shadow-xl border-[1px] border-[var(--var-red-col)] rounded-2xl p-6 lg:p-8">
                        <h2 className="text-3xl font-bold  text-[var(--var-red-col)] mb-3">
                            Get in Touch
                        </h2>
                        <form onSubmit={formHandler} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    ref={nameRef}
                                    placeholder="Full Name"
                                    className="w-full border-[1px] border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[var(--var-red-col)]"
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-gray-700 font-medium mb-1">
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    id="phone"
                                    name="phone"
                                    ref={phoneRef}
                                    placeholder="Your Phone Number"
                                    maxLength={12}
                                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[var(--var-red-col)]"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    ref={emailRef}
                                    id="email"
                                    placeholder="you@example.com"
                                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[var(--var-red-col)]"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-gray-700 font-medium mb-1">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    ref={messageRef}
                                    placeholder="Write your message here..."
                                    rows={4}
                                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[var(--var-red-col)]"
                                ></textarea>
                            </div>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleCancel}
                                    className="px-3 py-1 rounded-md text-white bg-[var(--var-red-col)]">Cancel</button>

                                <input
                                    type="submit"
                                    value="Submit"
                                    className="px-3 py-1 bg-[var(--var-red-col)] text-white rounded-md hover:bg-[var(--var-red-col)]/90 transition-all duration-200 cursor-pointer"
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
