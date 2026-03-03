import Container from '@/components/layout/Container';
import ContactForm from '@/components/contact/ContactForm';
import { contactInfo } from '@/lib/data';

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[72px] bg-gradient-to-br from-break-purple to-[#9c8cc5] pb-[100px]">
        <Container className="pt-20 text-center">
          <div className="section-label text-white/70">Get in Touch</div>
          <h1 className="font-heading font-black text-[52px] text-white mb-5">Contact Us</h1>
          <p className="text-white/85 text-lg max-w-[500px] mx-auto">
            Ada pertanyaan? Kami siap membantu Anda. Hubungi kami melalui form atau informasi di bawah ini.
          </p>
        </Container>
      </section>

      {/* Contact Content */}
      <section className="py-[100px] pt-0">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-12 -mt-[60px] relative z-[2]">
            {/* Info Cards */}
            <div className="flex flex-col gap-5">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="bg-white rounded-[20px] p-7 flex gap-4 items-start shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                >
                  <div className={`w-12 h-12 min-w-[48px] rounded-[14px] flex items-center justify-center text-xl ${info.iconBg} ${info.iconColor}`}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-[15px] mb-1">{info.title}</h4>
                    {info.lines.map((line, i) => (
                      <p key={i} className="text-gray-500 text-sm leading-[1.6]">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Follow Us card */}
              <div className="bg-future-blue rounded-[20px] p-7 text-white">
                <h4 className="font-heading font-bold mb-2">Follow Us</h4>
                <p className="text-sm opacity-80 mb-4">Stay updated with our latest products</p>
                <div className="flex gap-3">
                  {['IG', 'TK', 'FB', 'YT'].map((social) => (
                    <div
                      key={social}
                      className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white/80 text-sm cursor-pointer transition-all hover:bg-white/30"
                    >
                      {social}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
