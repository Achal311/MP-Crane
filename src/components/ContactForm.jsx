import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import "react-phone-input-2/lib/style.css";
import CommonButton from "/src/components/CommonButton";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm();

  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [selectedDialCode, setSelectedDialCode] = useState("91"); // default for India

  const sendEmail = async (data) => {
    setLoading(true);
    try {
      await emailjs.send(
        "service_aavkutg", // replace with your EmailJS service ID
        "template_nthsr6a", // replace with your EmailJS template ID
        {
          name: data.name,
          company: data.company,
          phone: data.phone,
          email: data.email,
          message: data.message,
        },
        {
          publicKey: "Muip1T6q7L2huz-Ic", // replace with your EmailJS public key
        }
      );

      setFormStatus({ type: "success", message: "Message sent successfully!" });
      reset({
        name: "",
        company: "",
        phone: selectedDialCode, // use selected country code dynamically
        email: "",
        message: "",
      }); // Clear form on success
    } catch (err) {
      setFormStatus({
        type: "error",
        message:
          err instanceof EmailJSResponseStatus
            ? "Failed to send message. Try again later."
            : "An unexpected error occurred.",
      });
    } finally {
      setLoading(false); // stop loader
    }
  };

  return (
    <div className="flex flex-col px-6 md:px-10 py-10 w-full">
      <div className="pb-5">
        <p className="text-2xl font-semibold">Get In Touch</p>
        <p className="text-lg">
          Expert advice is just a click away. Get in touch with MP Cranes.
        </p>
      </div>

      <form onSubmit={handleSubmit(sendEmail)} className="space-y-4">
        {/* Name & Company */}
        <div className="flex flex-col md:flex-row justify-between gap-5">
          <div className="flex flex-1 flex-col gap-2">
            <label>Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className="h-10 px-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.name && (
              <p className="text-red-600 text-sm">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <label>Company Name</label>
            <input
              {...register("company", { required: "Company name is required" })}
              className="h-10 px-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.company && (
              <p className="text-red-600 text-sm">{errors.company.message}</p>
            )}
          </div>
        </div>

        {/* Phone & Email */}
        <div className="flex flex-col md:flex-row justify-between gap-5">
          <div className="flex flex-1 flex-col gap-2">
            <label>Phone</label>
            <Controller
              name="phone"
              control={control}
              rules={{
                required: "Phone number is required",
                validate: (value) =>
                  value && value.length >= 10 ? true : "Invalid phone number",
              }}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  country={"in"}
                  enableSearch
                  inputStyle={{
                    height: "40px",
                    width: "100%",
                    borderRadius: "0.5rem",
                    border: "1px solid #d1d5db",
                    paddingLeft: "45px", // to accommodate flag
                  }}
                  containerStyle={{ width: "100%" }}
                  onChange={(value, countryData) => {
                    field.onChange(value); // update form value
                    setSelectedDialCode(countryData?.dialCode); // store current country dial code
                  }}
                />
              )}
            />
            {errors.phone && (
              <p className="text-red-600 text-sm">{errors.phone.message}</p>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <label>Email</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              className="h-10 px-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.email && (
              <p className="text-red-600 text-sm">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label>Message</label>
          <textarea
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters",
              },
            })}
            rows={4}
            className="px-3 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
          {errors.message && (
            <p className="text-red-600 text-sm">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="mt-4">
          <button type="submit" className="py-4" disabled={loading}>
            <CommonButton
              buttonText={loading ? "SENDING..." : "SEND MESSAGE"}
              className={`rounded-full w-max h-10 max-[900px]:h-10 max-md:mt-2 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <ArrowUpRightIcon className="text-black stroke-black h-[40%]" />
            </CommonButton>
          </button>

          {/* Feedback message */}
          {formStatus.message && (
            <p
              className={`mt-2 text-sm ${
                formStatus.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {formStatus.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
