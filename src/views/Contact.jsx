import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import Transition from "../components/Transition";
import ContactForm from "/src/components/ContactForm";
import { contact } from "/src/utils/constants";

const Contact = () => {
  return (
    <div className="pt-14 flex items-center pb-10 px-4">
      <Transition />
      <div className="flex flex-col lg:flex-row w-full screen-max-width bg-grey-300 rounded-3xl overflow-hidden">
        <div className="flex-[3]">
          <ContactForm />
        </div>
        <div className="flex-[2]">
          <div className="px-4 md:px-10 py-10">
            <div className="pb-5">
              <p className="text-2xl font-semibold">Contact Details</p>
            </div>
            <ContactElement className="text-black" icon={contact["mapLogo"]}>
              {contact["address"].map((element, index) => (
                <div key={index}>{element}</div>
              ))}
            </ContactElement>

            <ContactElement className="text-black" icon={contact["gstLogo"]}>
              <div>{contact["gst"]}</div>
            </ContactElement>

            <ContactElement icon={contact["emailLogo"]}>
              {contact["email"].map((element, index) => (
                <div className="text-black" key={index}>
                  {element}
                </div>
              ))}
            </ContactElement>

            <ContactElement className="text-black" icon={contact["mobileLogo"]}>
              <div>{contact["mobile"]}</div>
            </ContactElement>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactElement = ({ icon, children, className }) => {
  return (
    <div className={`${className} flex gap-5 mb-4`}>
      <img draggable="false" className="h-6 w-6" src={icon} alt="" />
      <div>{children}</div>
    </div>
  );
};

export default Contact;
