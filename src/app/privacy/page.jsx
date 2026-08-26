export const metadata = {
    title: "Privacy Policy",
    description: "How MediQueue collects, uses, and protects account and booking information.",
};

const sections = [
    {
        title: "Information we collect",
        content: (
            <>
                <p>When you create an account or sign in with Google, MediQueue receives your name, email address, profile image, and the identifiers needed to keep you signed in.</p>
                <p>We also store information you submit when publishing tutor listings or booking sessions, such as subjects, availability, fees, locations, booking dates, and booking status.</p>
            </>
        ),
    },
    {
        title: "How we use information",
        content: (
            <p>We use this information to authenticate your account, display your profile, publish and manage tutor listings, create and manage bookings, prevent misuse, and operate and improve MediQueue.</p>
        ),
    },
    {
        title: "Sharing and service providers",
        content: (
            <p>We do not sell your personal information. Information is processed by service providers that help us run MediQueue, including Google for optional sign-in, MongoDB for data storage, and Vercel for hosting. Public tutor listings are visible to visitors, while account and booking controls require authentication.</p>
        ),
    },
    {
        title: "Cookies and security",
        content: (
            <p>MediQueue uses authentication cookies or tokens to maintain your session. We apply reasonable safeguards and restrict protected operations to signed-in users, but no online service can guarantee absolute security.</p>
        ),
    },
    {
        title: "Retention and your choices",
        content: (
            <p>We retain account, tutor, and booking information while it is needed to provide the service and meet operational requirements. You can edit supported profile and tutor details in the app. To request access to or deletion of your account information, contact us using the address below.</p>
        ),
    },
    {
        title: "Children's privacy",
        content: (
            <p>MediQueue is not directed to children under 13, and we do not knowingly collect personal information from children under 13.</p>
        ),
    },
    {
        title: "Policy updates",
        content: (
            <p>We may update this policy as MediQueue changes. The effective date on this page will be updated when revisions are published.</p>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white px-4 py-16 text-gray-700 dark:bg-[#0d1117] dark:text-gray-300 sm:px-6 lg:px-8">
            <article className="mx-auto max-w-3xl">
                <header className="border-b border-gray-200 pb-8 dark:border-zinc-800">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">MediQueue</p>
                    <h1 className="text-4xl font-black tracking-tight text-gray-950 dark:text-white sm:text-5xl">Privacy Policy</h1>
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">Effective August 26, 2026</p>
                    <p className="mt-6 text-lg leading-8">
                        This policy explains how MediQueue handles information when you use our tutor discovery and booking platform.
                    </p>
                </header>

                <div className="space-y-10 py-10">
                    {sections.map((section) => (
                        <section key={section.title} aria-labelledby={section.title.toLowerCase().replaceAll(" ", "-")}>
                            <h2
                                id={section.title.toLowerCase().replaceAll(" ", "-")}
                                className="mb-3 text-2xl font-bold text-gray-950 dark:text-white"
                            >
                                {section.title}
                            </h2>
                            <div className="space-y-3 leading-7">{section.content}</div>
                        </section>
                    ))}

                    <section aria-labelledby="contact-us" className="rounded-2xl bg-blue-50 p-6 dark:bg-blue-950/30">
                        <h2 id="contact-us" className="mb-3 text-2xl font-bold text-gray-950 dark:text-white">Contact us</h2>
                        <p className="leading-7">
                            For privacy questions or requests, email{" "}
                            <a className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300" href="mailto:mailmeat.shahria@gmail.com">
                                mailmeat.shahria@gmail.com
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </article>
        </div>
    );
}
