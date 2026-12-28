import { Dialog } from "@base-ui/react/dialog";
import {Phone, X} from "lucide-react";

export function Footer() {
    return (
        <section id="about" className="border-t border-[#e8dff0] bg-[#fbf9fd]">
            <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 px-5 py-10 text-center md:flex-row md:text-left">
                <div>
                    <h2 className="text-xl font-black text-[#30243b]">Are you a local business?</h2>
                    <p className="mt-1 text-sm text-[#786d80]">Join Vikravandi.in and reach customers near you.</p>
                </div>
                <Dialog.Root>
                    <Dialog.Trigger className="rounded-xl bg-[#70439a] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#70439a]/20 transition hover:bg-[#59347e]">
                        Add your business
                    </Dialog.Trigger>
                    <Dialog.Portal>
                        <Dialog.Backdrop className="fixed inset-0 z-[1000] bg-[#20152a]/60 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
                        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[1001] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[#e8dff0] bg-[#fbf9fd] p-6 text-[#30243b] shadow-2xl outline-none sm:p-8">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8052a8]">Grow local</p>
                                    <Dialog.Title className="mt-2 text-2xl font-black">Add your business</Dialog.Title>
                                    <Dialog.Description className="mt-2 text-sm leading-6 text-[#786d80]">
                                        Get in touch to add your business to the Vikravandi directory.
                                    </Dialog.Description>
                                </div>
                                <Dialog.Close aria-label="Close dialog" className="grid size-9 shrink-0 place-items-center rounded-full text-[#786d80] transition hover:bg-[#f0e8f7] hover:text-[#30243b]">
                                    <X className="size-4" />
                                </Dialog.Close>
                            </div>

                            <a
                                href="tel:+918825549745"
                                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#eee8f4] px-4 py-3 font-bold text-[#59347e] transition hover:bg-[#e4d6f0]"
                            >
                                <Phone className="size-4" />
                                +91 8825549745
                            </a>
                        </Dialog.Popup>
                    </Dialog.Portal>
                </Dialog.Root>
            </div>
        </section>
    );
}