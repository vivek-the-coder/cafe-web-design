"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export default function ReservePage() {
    return (
        <main className="min-h-screen bg-cream text-primary pt-28 pb-16">
            <Navbar />
            <Container>
                <div className="mx-auto max-w-3xl overflow-hidden rounded-[40px] md:rounded-[56px] bg-cream-soft p-8 md:p-12 lg:p-16 shadow-sm">
                    <div className="mb-10 text-center">
                        <h1 className="font-[family-name:var(--font-sans)] text-[40px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.01em]">
                            Book a Table
                        </h1>
                        <p className="mt-4 text-base text-neutral-700 max-w-xl mx-auto">
                            Join us for freshly brewed coffee and premium pastries. Reserve your spot today.
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-bold tracking-tight">Full Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-bold tracking-tight">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="date" className="text-sm font-bold tracking-tight">Date *</label>
                                <input
                                    type="date"
                                    id="date"
                                    required
                                    className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="time" className="text-sm font-bold tracking-tight">Time *</label>
                                <input
                                    type="time"
                                    id="time"
                                    required
                                    className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="guests" className="text-sm font-bold tracking-tight">Guests *</label>
                                <select
                                    id="guests"
                                    className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white appearance-none"
                                >
                                    <option>1 Person</option>
                                    <option>2 People</option>
                                    <option>3 People</option>
                                    <option>4 People</option>
                                    <option>5 People</option>
                                    <option>6+ People</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="requests" className="text-sm font-bold tracking-tight">Special Requests</label>
                            <textarea
                                id="requests"
                                rows={4}
                                className="w-full rounded-2xl border border-primary/10 bg-white/60 px-5 py-3.5 text-base outline-none transition-colors focus:border-primary/30 focus:bg-white resize-none"
                                placeholder="Any dietary requirements or special occasions?"
                            />
                        </div>

                        <div className="pt-4 flex justify-center">
                            <button
                                type="button"
                                className="inline-flex w-full md:w-auto items-center justify-center rounded-full bg-black px-12 py-4 font-[family-name:var(--font-sans)] text-base font-medium text-white transition-transform hover:scale-105"
                                onClick={(e) => {
                                    e.preventDefault();
                                    alert('Thank you for your reservation request! Our team will contact you shortly to confirm.');
                                }}
                            >
                                Confirm Reservation
                            </button>
                        </div>
                    </form>
                </div>
            </Container>
            <div className="mt-20">
                <Footer />
            </div>
        </main>
    );
}
