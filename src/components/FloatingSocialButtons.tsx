'use client';

import React from 'react';

export const INSTAGRAM_URL = 'https://www.instagram.com/3dcraft_services/';
export const WHATSAPP_URL = 'https://wa.me/21646595833';

export function InstagramIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.32C9.33 7.32 9.07 7.39 8.84 7.64C8.61 7.89 7.97 8.49 7.97 9.72C7.97 10.95 8.87 12.13 9 12.3C9.13 12.47 10.63 14.78 12.92 15.77C13.47 16.01 13.9 16.15 14.23 16.26C14.79 16.44 15.3 16.41 15.7 16.35C16.16 16.28 17.09 15.78 17.29 15.23C17.48 14.68 17.48 14.21 17.42 14.11C17.36 14.01 17.2 13.95 16.94 13.82C16.69 13.7 15.44 13.08 15.21 13C14.98 12.91 14.82 12.87 14.65 13.12C14.49 13.36 14.03 13.9 13.89 14.06C13.75 14.23 13.61 14.25 13.36 14.12C13.1 14 12.28 13.73 11.31 12.87C10.55 12.19 10.04 11.36 9.89 11.11C9.75 10.86 9.87 10.72 10 10.6C10.12 10.48 10.26 10.3 10.39 10.15C10.52 10 10.56 9.89 10.65 9.72C10.73 9.56 10.69 9.41 10.63 9.29C10.57 9.16 10.08 7.97 9.87 7.48C9.67 7 9.47 7.07 9.32 7.06L8.94 7.06C8.75 7.06 8.52 7.14 9.53 7.32Z" />
    </svg>
  );
}

export default function FloatingSocialButtons() {
  return (
    <>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Suivez-nous sur Instagram"
        aria-label="Instagram"
        style={{
          background:
            'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        }}
        className="fixed right-6 bottom-[88px] w-[54px] h-[54px] rounded-full text-white flex items-center justify-center z-50 shadow-[0_6px_20px_rgba(214,36,159,0.4)] hover:scale-110 hover:shadow-[0_8px_28px_rgba(214,36,159,0.65)] transition-all duration-200"
      >
        <InstagramIcon className="w-[26px] h-[26px]" />
      </a>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Commander sur WhatsApp"
        aria-label="WhatsApp"
        className="fixed right-6 bottom-6 w-[54px] h-[54px] rounded-full bg-[#25d366] text-white flex items-center justify-center z-50 shadow-[0_6px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_8px_28px_rgba(37,211,102,0.6)] transition-all duration-200"
      >
        <WhatsAppIcon className="w-[26px] h-[26px]" />
      </a>
    </>
  );
}
