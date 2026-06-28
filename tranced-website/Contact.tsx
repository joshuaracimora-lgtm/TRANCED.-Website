import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Send,
  CheckCircle2,
} from 'lucide-react';

const ContactForm = () => {
  const [state, handleSubmit] = useForm('mredqlww');

  if (state.succeeded) {
    return (
      <div className="border border-white/10 bg-zinc-950 p-16 text-center">
        <CheckCircle2 className="w-12 h-12 text-white mx-auto mb-6" />
        <h3 className="text-2xl font-black uppercase tracking-tight mb-3">
          Transmission Received.
        </h3>
        <p className="text-zinc-500 font-light">
          Our team will respond to your inquiry shortly.
        </p>
      </div>
    );
  }

  return (
    <form className="grid sm:grid-cols-2 gap-12" onSubmit={handleSubmit}>
      <div className="space-y-3">
        <label
          htmlFor="name"
          className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest"
        >
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          className="w-full bg-zinc-950 border border-white/10 px-6 py-5 text-sm focus:outline-none focus:border-white transition-all uppercase placeholder:text-zinc-900"
          placeholder="Required"
        />
        <ValidationError
          field="name"
          prefix="Name"
          errors={state.errors}
          className="text-red-400 text-[10px] font-black tracking-widest uppercase"
        />
      </div>

      <div className="space-y-3">
        <label
          htmlFor="email"
          className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest"
        >
          Comms (Email)
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="w-full bg-zinc-950 border border-white/10 px-6 py-5 text-sm focus:outline-none focus:border-white transition-all uppercase placeholder:text-zinc-900"
          placeholder="Required"
        />
        <ValidationError
          field="email"
          prefix="Email"
          errors={state.errors}
          className="text-red-400 text-[10px] font-black tracking-widest uppercase"
        />
      </div>

      <div className="sm:col-span-2 space-y-3">
        <label
          htmlFor="inquiryType"
          className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest"
        >
          Inquiry Type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          className="w-full bg-zinc-950 border border-white/10 px-6 py-5 text-sm focus:outline-none focus:border-white appearance-none uppercase transition-all cursor-pointer"
        >
          <option className="bg-black">Equipment Rental</option>
          <option className="bg-black">Full Production Services</option>
          <option className="bg-black">Lighting Programming</option>
          <option className="bg-black">AI Engine Consultation</option>
        </select>
      </div>

      <div className="sm:col-span-2 space-y-3">
        <label
          htmlFor="message"
          className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={8}
          required
          className="w-full bg-zinc-950 border border-white/10 px-6 py-5 text-sm focus:outline-none focus:border-white resize-none uppercase transition-all placeholder:text-zinc-900"
          placeholder="Transmission content..."
        />
        <ValidationError
          field="message"
          prefix="Message"
          errors={state.errors}
          className="text-red-400 text-[10px] font-black tracking-widest uppercase"
        />
      </div>

      <ValidationError
        errors={state.errors}
        className="sm:col-span-2 text-red-400 text-[10px] font-black tracking-widest uppercase"
      />

      <div className="sm:col-span-2 flex justify-end">
        <button
          type="submit"
          disabled={state.submitting}
          className="bg-white text-black px-16 py-6 text-[11px] font-black tracking-[0.4em] flex items-center hover:bg-zinc-200 transition-all group uppercase disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state.submitting ? 'TRANSMITTING...' : 'INITIATE BROADCAST'}
          <Send className="ml-4 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </form>
  );
};

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-6 pt-48 pb-20">
        <div className="max-w-4xl space-y-0 mb-32">
          <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase mb-6 block">
            COMM_LINK
          </span>
          <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter uppercase leading-[0.85] mb-5 text-white">
            CONTACT US.
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl font-light leading-relaxed">
            Ready to initiate technical deployment? Connect with our team to
            bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-16 mb-40">
          <div className="space-y-10">
            <h3 className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">
              Location
            </h3>
            <div className="space-y-12">
              <div className="group">
                <div className="text-white font-black text-xs uppercase tracking-wider mb-3 flex items-center">
                  <MapPin className="w-4 h-4 mr-3 text-zinc-600 group-hover:text-white transition-colors" />
                  Headquarters
                </div>
                <div className="text-zinc-500 text-sm font-light leading-relaxed pl-7">
                  Davis, California 95616
                  <br />
                  United States
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <h3 className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">
              Direct Lines
            </h3>
            <div className="space-y-8">
              <div>
                <div className="text-[10px] font-mono text-zinc-800 uppercase mb-3 tracking-widest">
                  Email Frequency
                </div>
                <a
                  href="mailto:trancedproductions@gmail.com"
                  className="text-lg font-bold hover:text-zinc-400 transition-colors flex items-center tracking-tight break-all"
                >
                  <Mail className="w-4 h-4 mr-3 text-zinc-600 shrink-0" />
                  trancedproductions@gmail.com
                </a>
              </div>
              <div>
                <div className="text-[10px] font-mono text-zinc-800 uppercase mb-3 tracking-widest">
                  Phone Frequency
                </div>
                <a
                  href="tel:9253392761"
                  className="text-lg font-bold hover:text-zinc-400 transition-colors flex items-center tracking-tight"
                >
                  <Phone className="w-4 h-4 mr-3 text-zinc-600" />
                  925-339-2761
                </a>
              </div>
            </div>
          </div>

          <div className="p-12 bg-white text-black space-y-8">
            <h3 className="text-[10px] font-black tracking-[0.4em] text-zinc-400 uppercase">
              Join Us
            </h3>
            <p className="text-sm font-black leading-relaxed uppercase tracking-tight">
              We are expanding our technical roster.
            </p>
            <p className="text-xs font-medium leading-relaxed opacity-70">
              Now hiring motivated and qualified individuals ready to push the
              boundaries of live production.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScyxQhCREswP0e1b8ZFgR18vSruunNKMHBdTIeoUgHsqXesBA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between border-b-2 border-black pb-4 text-[11px] font-black tracking-[0.3em] uppercase group"
            >
              Technical Application{' '}
              <ExternalLink className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
            </a>
          </div>
        </div>

        <div className="max-w-5xl border-t border-white/5 pt-32">
          <h2 className="text-5xl font-black tracking-tighter mb-16 uppercase">
            Project Initiation.
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
