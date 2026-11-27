import { useState } from 'react'
import { motion, MotionConfig } from 'motion/react'
import { Clock, Flame, Instagram, MapPin, Menu, MessageCircle, X } from 'lucide-react'
import {
  ADICIONAIS,
  BATATAS,
  BEBIDAS,
  BURGERS,
  CHICKEN,
  DUPLOS,
  INSTAGRAM_URL,
  MAPS_URL,
  SUCOS,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
  type MenuItem,
} from './menu'

const NAV_LINKS = [
  { label: 'Burgers', href: '#burgers' },
  { label: 'Duplos', href: '#duplos' },
  { label: 'Batata', href: '#batata' },
  { label: 'Bebidas', href: '#bebidas' },
  { label: 'Visita', href: '#visita' },
]

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function MenuRow({ item, index = 0 }: { item: MenuItem; index?: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06, ease: 'easeOut' }}
      className="border-b-[3px] border-[#2B1608] py-5 transition-colors hover:bg-[#FFE9CF]/40"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-[21px] font-extrabold leading-tight">{item.name}</h3>
        <span className="shrink-0 text-[21px] font-extrabold tabular-nums">{item.price}</span>
      </div>
      <p className="mt-1 max-w-[52ch] text-[18px] leading-relaxed text-[#3A1E0B]">{item.desc}</p>
    </motion.li>
  )
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div>
      <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-[3px] border-[#2B1608] bg-[#2B1608]">
        <span className="font-display text-[40px] leading-none text-[#F47A20]">{n}</span>
      </div>
      <h3 className="mt-5 text-[21px] font-extrabold">{title}</h3>
      <p className="mt-2 text-[18px] leading-relaxed text-[#3A1E0B]">{text}</p>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F47A20] text-[#2B1608]">
        {/* Navbar */}
        <header className="sticky top-0 z-40 bg-[#F47A20]">
          <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5">
            <a href="#topo" className="flex items-center gap-3">
              <img
                src="/logo-icon.jpg"
                alt="Logo Viela Burger, hambúrguer em chamas"
                className="h-11 w-11 rounded-xl border-[3px] border-[#2B1608] object-cover shadow-[3px_3px_0_#2B1608]"
              />
              <span className="font-display text-[30px] leading-none text-[#2B1608]">Viela Burger</span>
            </a>
            <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-[16px] font-extrabold text-[#2B1608] hover:underline">
                  {l.label}
                </a>
              ))}
            </nav>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-sticker hidden px-5 py-3 text-[16px] md:inline-flex">
              <MessageCircle size={20} strokeWidth={2.5} />
              Pedir no WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="btn-sticker px-5 py-3 text-[16px] md:hidden"
              aria-label="Abrir menu"
            >
              <Menu size={22} strokeWidth={3} />
              Menu
            </button>
          </div>
        </header>

        {menuOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-[#F47A20] px-6 py-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-3">
                <img
                  src="/logo-icon.jpg"
                  alt="Logo Viela Burger, hambúrguer em chamas"
                  className="h-11 w-11 rounded-xl border-[3px] border-[#2B1608] object-cover shadow-[3px_3px_0_#2B1608]"
                />
                <span className="font-display text-[30px]">Viela Burger</span>
              </span>
              <button type="button" onClick={() => setMenuOpen(false)} className="btn-sticker px-4 py-2" aria-label="Fechar menu">
                <X size={22} strokeWidth={2.5} />
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-6" aria-label="Menu móvel">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-[44px] leading-none text-[#2B1608]"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-sticker mt-auto w-full">
              <MessageCircle size={20} strokeWidth={2.5} />
              Pedir no WhatsApp
            </a>
          </div>
        )}

        {/* Hero */}
        <section id="topo" className="mx-auto max-w-[920px] px-5 pb-16 pt-10 text-center md:pt-16" style={{ minHeight: 'clamp(620px, 86vh, 920px)' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="sticker-label -rotate-4">Burgers assados na brasa</span>
            <h1 className="font-display mt-6 text-[clamp(52px,15vw,84px)] leading-[0.92] md:text-[clamp(60px,8.5vw,118px)]">
              Assado na brasa, suculento até o fim.
            </h1>
            <p className="mx-auto mt-8 max-w-[56ch] text-[18px] leading-relaxed text-[#3A1E0B]">
              Burgers de 160g assados na brasa, pão fresquinho e maionese verde da casa. Peça no balcão ou no WhatsApp e
              adiante seu pedido.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a href="#burgers" className="btn-sticker">
                Ver os burgers
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-sticker btn-dark">
                <MessageCircle size={20} strokeWidth={2.5} />
                Pedir no WhatsApp
              </a>
            </div>
          </motion.div>

          <div className="relative mx-auto mt-10 flex max-w-[760px] items-center justify-center">
            {[
              { src: '/hero-burger.jpg', alt: 'Burger com queijo derretido e bacon', rot: '-6deg', big: false },
              { src: '/hero-burger-fries.jpg', alt: 'Burger duplo com batata frita', rot: '3deg', big: true },
              { src: '/hero-chicken-burger.jpg', alt: 'Burger de frango empanado crocante', rot: '-2deg', big: false },
            ].map((p, i) => (
              <motion.div
                key={p.src}
                className={`sticker-photo-wrap hero-float relative w-[46%] shrink-0 md:w-[34%] ${i === 0 ? '' : 'max-md:-ml-[18%] md:-ml-[8%]'}`}
                style={{ transform: `rotate(${p.rot})`, zIndex: p.big ? 2 : 1, marginTop: p.big ? -12 : 8, animationDelay: `${i * 0.7}s` }}
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + i * 0.08, type: 'spring', stiffness: 260, damping: 18 }}
              >
                <div className="aspect-square overflow-hidden rounded-[20px]">
                  <img src={p.src} alt={p.alt} loading={i === 0 ? 'eager' : 'lazy'} className="sticker-photo" style={{ transform: `rotate(${p.rot})` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Faixa animada */}
        <div className="overflow-hidden border-y-[3px] border-[#2B1608] bg-[#2B1608] py-3" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-8 text-[18px] font-extrabold uppercase tracking-wide text-[#FFE9CF]">
                {['Burgers na brasa', 'Burger 160g', 'Maionese verde da casa', 'Batata especial', 'Combão R$ 32,90', 'Aberto à noite', 'Ponto do jeito que você pedir'].map((t) => (
                  <span key={`${copy}-${t}`} className="flex items-center gap-8">
                    {t} <span className="text-[#F47A20]">•</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Como um burger nasce */}
        <section className="bg-[#FFE9CF] py-[104px]">
          <div className="mx-auto max-w-[1200px] px-5">
            <FadeUp>
              <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Como um burger nasce</h2>
            </FadeUp>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <FadeUp delay={0.05}>
                <Step n="1" title="Na brasa" text="O burger de 160g vai para a brasa até ficar suculento por dentro e com aquela casquinha por fora." />
              </FadeUp>
              <FadeUp delay={0.12}>
                <Step n="2" title="Montado na hora" text="Pão, queijo, bacon e os acompanhamentos entram na hora, com a maionese verde da casa." />
              </FadeUp>
              <FadeUp delay={0.19}>
                <Step n="3" title="Ponto do jeito que você pede" text="Se preferir um ponto da carne diferente, é só pedir. A gente acerta para você." />
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Os burgers */}
        <section id="burgers" className="py-[104px]">
          <div className="mx-auto max-w-[1200px] px-5">
            <FadeUp>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Os burgers</h2>
                <span className="sticker-label rotate-2">Burgers de 160g na brasa</span>
              </div>
              <p className="mt-6 max-w-[62ch] text-[18px] text-[#3A1E0B]">
                Alface, tomate e cebola roxa são por nossa conta. O ponto da carne é do jeito que você pedir.
              </p>
            </FadeUp>
            <ul className="mt-10 grid gap-x-14 md:grid-cols-2">
              {BURGERS.map((b, i) => (
                <MenuRow key={b.name} item={b} index={i} />
              ))}
            </ul>
          </div>
        </section>

        {/* Duplos e frango */}
        <section id="duplos" className="bg-[#FFE9CF] py-[104px]">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 lg:grid-cols-[42%_58%]">
            <FadeUp>
              <div className="relative">
                <div className="sticker-photo-wrap relative z-10 w-[78%] -rotate-3">
                  <div className="aspect-square overflow-hidden rounded-[20px]">
                    <img
                      src="/hero-burger-fries.jpg"
                      alt="Burger duplo com batata frita"
                      loading="lazy"
                      className="sticker-photo"
                    />
                  </div>
                </div>
                <div className="sticker-photo-wrap relative z-20 -mt-[18%] ml-[28%] w-[72%] rotate-2">
                  <div className="aspect-square overflow-hidden rounded-[20px]">
                    <img
                      src="/aneis.jpg"
                      alt="Anéis de cebola empanada da Viela Burger"
                      loading="lazy"
                      className="sticker-photo"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-8 flex items-start gap-3 text-[18px] text-[#3A1E0B]">
                <Flame className="mt-1 shrink-0" size={24} strokeWidth={2.5} />
                Dobrou a fome, dobrou o burger. Dois burgers de 160g, o dobro de queijo e o mesmo capricho na brasa.
              </p>
            </FadeUp>
            <div>
              <FadeUp>
                <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Duplos</h2>
              </FadeUp>
              <ul className="mt-8">
                {DUPLOS.map((d, i) => (
                  <MenuRow key={d.name} item={d} index={i} />
                ))}
              </ul>
              <FadeUp>
                <h3 className="font-display mt-12 text-[36px] leading-none">Frango empanado</h3>
              </FadeUp>
              <ul className="mt-6">
                {CHICKEN.map((c, i) => (
                  <MenuRow key={c.name} item={c} index={i} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Adicionais */}
        <section className="bg-[#2B1608] py-[104px] text-[#FFE9CF]">
          <div className="mx-auto max-w-[1200px] px-5">
            <FadeUp>
              <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none text-[#F47A20]">Adicionais</h2>
              <p className="mt-6 max-w-[62ch] text-[18px] text-[#FFE9CF]">
                Monte do seu jeito. Alface, tomate e cebola roxa são gratuitos.
              </p>
            </FadeUp>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 text-[22px] font-extrabold leading-snug md:text-[32px]">
              {ADICIONAIS.map((a) => (
                <span key={a.name}>
                  {a.name}
                  {'\u00A0'}
                  <span className="text-[16px] font-semibold text-[#FFE9CF]">{a.price}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Combão */}
        <section className="py-[104px] text-center">
          <div className="mx-auto max-w-[920px] px-5">
            <FadeUp>
              <p className="font-display text-[clamp(40px,5.4vw,84px)] leading-[1.02]">Combão de batata 500g mais Guaraná 1 litro.</p>
              <p className="mx-auto mt-8 max-w-[52ch] text-[18px] text-[#3A1E0B]">
                Batata 500g mais Guaraná de 1 litro por R$ 32,90. Para a turma toda ou para a sua fome toda.
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-sticker btn-dark mt-10">
                <MessageCircle size={20} strokeWidth={2.5} />
                Quero o combão
              </a>
            </FadeUp>
          </div>
        </section>

        {/* Batata e combos */}
        <section id="batata" className="bg-[#FFE9CF] py-[104px]">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 md:grid-cols-2">
            <div>
              <FadeUp>
                <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Batata frita</h2>
              </FadeUp>
              <ul className="mt-8">
                {BATATAS.map((b) => (
                  <MenuRow key={b.name} item={b} />
                ))}
              </ul>
            </div>
            <div>
              <FadeUp>
                <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Combos</h2>
              </FadeUp>
              <ul className="mt-8">
                <MenuRow item={{ name: 'Combão', desc: 'Batata 500g mais Guaraná 1 litro.', price: 'R$ 32,90' }} />
                <MenuRow item={{ name: 'Combinho', desc: 'Batata 200g mais um refri lata 350ml.', price: 'R$ 19,90' }} />
                <MenuRow item={{ name: 'Anéis de cebola empanada 200g', desc: 'Porção crocante de anéis de cebola empanada.', price: 'R$ 20,00' }} />
              </ul>
            </div>
          </div>
        </section>

        {/* Bebidas */}
        <section id="bebidas" className="py-[104px]">
          <div className="mx-auto max-w-[1200px] px-5">
            <FadeUp>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h2 className="font-display text-[clamp(40px,5.4vw,84px)] leading-none">Bebidas, sucos e drinks</h2>
                <span className="sticker-label -rotate-2">Para acompanhar</span>
              </div>
            </FadeUp>
            <div className="mt-12 grid gap-12 md:grid-cols-3">
              <div>
                <h3 className="text-[21px] font-extrabold">Bebidas</h3>
                <ul className="mt-4 space-y-3">
                  {BEBIDAS.map((b) => (
                    <li key={b.name} className="flex justify-between gap-4 border-b-[3px] border-[#2B1608] pb-2">
                      <span>{b.name}</span>
                      <span className="font-extrabold tabular-nums">{b.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[21px] font-extrabold">Sucos e cremes, 500ml</h3>
                <p className="mt-2 text-[16px] text-[#3A1E0B]">Dois sabores de polpa em cada copo.</p>
                <ul className="mt-4 space-y-3">
                  {SUCOS.map((s) => (
                    <li key={s.name} className="flex justify-between gap-4 border-b-[3px] border-[#2B1608] pb-2">
                      <span>{s.name}</span>
                      <span className="font-extrabold tabular-nums">
                        {s.suco} / {s.creme}
                      </span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 border-b-[3px] border-[#2B1608] pb-2">
                    <span>Suco misto</span>
                    <span className="font-extrabold tabular-nums">R$ 12,00</span>
                  </li>
                </ul>
                <p className="mt-4 text-[16px] text-[#3A1E0B]">Morango com acerola ou maracujá com morango.</p>
              </div>
              <div>
                <h3 className="text-[21px] font-extrabold">Drinks artesanais, 440ml</h3>
                <p className="mt-2 text-[16px] text-[#3A1E0B]">Maçã verde, morango e maracujá.</p>
                <ul className="mt-4 space-y-3">
                  <li className="flex justify-between gap-4 border-b-[3px] border-[#2B1608] pb-2">
                    <span>Sem álcool</span>
                    <span className="font-extrabold tabular-nums">R$ 12,90</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b-[3px] border-[#2B1608] pb-2">
                    <span>Com gin</span>
                    <span className="font-extrabold tabular-nums">R$ 19,90</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Visita */}
        <section id="visita" className="bg-[#FFE9CF] py-[104px]">
          <div className="mx-auto max-w-[1200px] px-5">
            <FadeUp>
              <span className="sticker-label -rotate-2">Aberto à noite</span>
              <h2 className="font-display mt-6 text-[clamp(40px,5.4vw,84px)] leading-none">Visita</h2>
            </FadeUp>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div>
                <h3 className="flex items-center gap-2 text-[21px] font-extrabold">
                  <MapPin size={22} strokeWidth={2.5} /> Onde estamos
                </h3>
                <p className="mt-3 text-[18px] text-[#3A1E0B]">
                  Viela Burger. Peça no balcão ou adiante seu pedido no WhatsApp.
                </p>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-4 inline-block font-extrabold underline">
                  Ver localização
                </a>
                <p className="mt-4">
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-extrabold underline">
                    <Instagram size={20} strokeWidth={2.5} /> @vielaburger_
                  </a>
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-[21px] font-extrabold">
                  <Clock size={22} strokeWidth={2.5} /> Horário
                </h3>
                <table className="mt-3 w-full text-[18px]">
                  <tbody>
                    <tr className="border-b-[3px] border-[#2B1608]">
                      <td className="py-2 pr-2">Terça a quarta</td>
                      <td className="py-2 text-right font-extrabold tabular-nums">19h às 23h</td>
                    </tr>
                    <tr className="border-b-[3px] border-[#2B1608]">
                      <td className="py-2 pr-2">Sexta a domingo</td>
                      <td className="py-2 text-right font-extrabold tabular-nums">19h às 23h</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2">Segunda e quinta</td>
                      <td className="py-2 text-right font-extrabold">Fechado</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-[21px] font-extrabold">
                  <MessageCircle size={22} strokeWidth={2.5} /> Pedido
                </h3>
                <p className="mt-3 text-[18px] text-[#3A1E0B]">
                  Adiante seu pedido no WhatsApp {WHATSAPP_LABEL} e retire no balcão. O ponto da carne é do jeito que
                  você pedir.
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-sticker mt-6">
                  <MessageCircle size={20} strokeWidth={2.5} />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="overflow-hidden bg-[#2B1608] pb-28 pt-14 text-[#FFE9CF] md:pb-12">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="flex flex-wrap gap-8 pb-10 text-[18px] font-extrabold">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline">
                Instagram
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline">
                WhatsApp
              </a>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="underline">
                Localização
              </a>
              <a href="#burgers" className="underline">
                Cardápio
              </a>
            </div>
          </div>
          <div className="font-display select-none whitespace-nowrap pb-[0.15em] text-center text-[clamp(56px,12vw,160px)] leading-[1.1] text-[#F47A20]" aria-hidden="true">
            Viela Burger
          </div>
        </footer>

        {/* Botão fixo no mobile */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-sticker fixed bottom-4 left-4 right-4 z-40 justify-center md:hidden"
          style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
        >
          <MessageCircle size={20} strokeWidth={2.5} />
          Pedir no WhatsApp
        </a>
      </div>
    </MotionConfig>
  )
}
