'use client';
import { Card } from "../ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "../ui/field";
import { Button } from "../ui/button";
import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        message: ""
    });
    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState(""); 
    const [messageError, setMessageError] = useState(""); 
    const [responseMessage, setResponseMessage] = useState("");
    const [pending, setPending] = useState(false);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    function resetForm() {
        setFormData({
            name: "",
            email: "",
            company: "",
            message: ""
        });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!formData.name) {
            setNameError("Name is required");
            return;
        }
        setNameError("");
        if (!formData.email) {
            setEmailError("Email is required");
            return;
        }
        setEmailError("");
        if (!formData.message) {
            setMessageError("Message is required");
            return;
        }
        setMessageError("");
        setPending(true);
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        if (response.ok){
            setResponseMessage("Your message has been sent successfully!");
        } else {
            setResponseMessage("There was an error sending your message. Please try again later.");
        }
        setPending(false);
        if (response.ok) {
            resetForm();
        }
    }
    
    return (
        <Card className="p-4 sm:p-6">
				<form className="flex flex-col gap-5 sm:gap-6" onSubmit={handleSubmit}>
					<FieldGroup>
						<Field>
							<FieldLabel className="text-base sm:text-lg" htmlFor="name">
								Name
							</FieldLabel>
							<input
								className="mt-2 block min-w-0 w-full rounded-md border border-blush-pink px-3 py-3 text-base"
								type="text"
								id="name"
								name="name"
								placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
							/>
                            {nameError && <FieldError className="text-destructive mt-1">{nameError}</FieldError>}
						</Field>
						<Field>
							<FieldLabel className="text-base sm:text-lg" htmlFor="email">
								Email
							</FieldLabel>
							<input
								className="mt-2 block min-w-0 w-full rounded-md border border-blush-pink px-3 py-3 text-base"
								type="email"
								id="email"
								name="email"
								placeholder="john.doe@example.com"
                                value={formData.email}
                                onChange={handleChange}
							/>
                            {emailError && <FieldError className="text-destructive mt-1">{emailError}</FieldError>}
						</Field>
						<Field>
							<FieldLabel className="text-base sm:text-lg" htmlFor="company">
								Company Name <span className='text-siamese-gray'>(Optional)</span>
							</FieldLabel>
							<input
								className="mt-2 block min-w-0 w-full rounded-md border border-blush-pink px-3 py-3 text-base"
								type="text"
								id="company"
								name="company"
								placeholder="Acme Corp"
                                value={formData.company}
                                onChange={handleChange}
							/>
						</Field>
					</FieldGroup>
					
					<FieldGroup>
						<Field>
							<FieldLabel className="text-base sm:text-lg" htmlFor="message">
								Message
							</FieldLabel>
							<textarea
								className="mt-2 block min-h-36 min-w-0 w-full resize-y rounded-md border border-blush-pink px-3 py-3 text-base"
								id="message"
								name="message"
								placeholder="Tell us about your project..."
                                value={formData.message}
                                onChange={handleChange}
								rows={5}
							/>
                            {messageError && <FieldError className="text-destructive mt-1">{messageError}</FieldError>}
						</Field>
					</FieldGroup>
					<Button className="h-11 w-full bg-logo-blue text-base hover:bg-blush-pink sm:w-auto" type="submit" disabled={pending}>
						{pending ? "Submitting..." : "Submit"}
					</Button>
				</form>
                {responseMessage && <p className="mt-4 text-center text-base">{responseMessage}</p>}
			</Card>
    )
}