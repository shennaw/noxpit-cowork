import Image from 'next/image';
import Link from 'next/link';
import Container from './Container';
import { footerColumns } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <Image src="/images/logo-white.png" alt="NOXPIT" height={28} width={180} className="block h-7 w-auto" />
            <p className="text-white/50 text-sm leading-[1.7] mt-4 max-w-[280px]">
              Toko suku cadang motor berkualitas tinggi dengan harga terbaik. Menawarkan pengalaman belanja yang modern dan menyenangkan.
            </p>
            <div className="flex gap-3 mt-5">
              {['IG', 'TK', 'FB', 'YT'].map((social) => (
                <div
                  key={social}
                  className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/50 text-base transition-all cursor-pointer hover:bg-future-blue hover:text-white"
                >
                  {social}
                </div>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-bold text-sm tracking-[1px] uppercase mb-5 text-white">
                {col.title}
              </h4>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-white/50 no-underline text-sm py-1.5 transition-colors hover:text-future-blue"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center text-white/30 text-[13px]">
          <span>&copy; 2026 NOXPIT. All rights reserved.</span>
          <div className="flex gap-6 mt-3 md:mt-0">
            <Link href="#" className="text-white/30 no-underline hover:text-white/60">Terms of Service</Link>
            <Link href="#" className="text-white/30 no-underline hover:text-white/60">Privacy Policy</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
