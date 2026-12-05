"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaCode,
  FaIdCard,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const navItems = [
  { href: "/", label: "Home", icon: FaHome },
  { href: "/projects", label: "Projects", icon: FaCode },
  { href: "/resume", label: "Resume", icon: FaIdCard },
  { href: "/contact", label: "Contact", icon: FaEnvelope },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile drawer open/closed

  // The sidebar content is written once and used twice:
  // in the desktop sidebar and inside the mobile drawer.
  const content = (
    <>
      {/* Top: profile + nav */}
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <div className="avatar">
            <div className="w-36 rounded-full ring-4 ring-[#2a3244]">
              <Image
                src="/profile_pic.jpeg"
                alt="Profile"
                width={144}
                height={144}
                className="rounded-full"
              />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-200">
            Backend Developer
          </h2>
        </div>

        <ul className="flex w-full flex-col gap-1 px-6">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)} // close the drawer after tapping a link
                  className={`flex items-center gap-4 rounded-lg px-5 py-3 text-lg transition-colors ${
                    isActive
                      ? "bg-[#242c3d] text-blue-400"
                      : "text-gray-300 hover:bg-[#242c3d]/60 hover:text-white"
                  }`}
                >
                  <Icon className="text-xl" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom: socials */}
      <div className="flex justify-center gap-8 text-2xl text-gray-400">
        <a
          href="https://github.com/Saifuddin4007"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/saifuddinkhan/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white"
        >
          <FaLinkedinIn />
        </a>
        <a
          href="https://x.com/Saifuddin_K07"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-white"
        >
          <FaTwitter />
        </a>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar: same as before, only shown from 1024px up */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col justify-between bg-[#1b212e] py-10 lg:flex">
        {content}
      </aside>

      {/* Mobile top bar with the hamburger button */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center bg-base-200 px-3 lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="btn btn-ghost btn-square"
          aria-label="Open menu"
        >
          <FaBars className="text-xl" />
        </button>
      </header>

      {/* Mobile drawer: dark backdrop + sliding panel */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-[60] flex w-72 flex-col justify-between overflow-y-auto bg-[#1b212e] py-10 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          className="btn btn-ghost btn-circle btn-sm absolute right-3 top-3 text-gray-300"
          aria-label="Close menu"
        >
          <FaTimes />
        </button>
        {content}
      </aside>
    </>
  );
}