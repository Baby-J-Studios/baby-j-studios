import ContactForm from "@/components/contactUs/form";

export default function ContactPage() {
	return (
		<main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14 md:py-20">
			<h1 className="mb-5 text-3xl leading-tight font-bold sm:mb-6 sm:text-4xl">
				Tell Us About Your Project
			</h1>
			<ContactForm />
		</main>
	);
}
