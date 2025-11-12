import React from 'react';
import { Phone, Clock, MapPin, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className='min-h-screen bg-slate-50 text-slate-900'>
      <header className='bg-white sticky top-0 border-b border-slate-200'>
        <div className='max-w-6xl mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-xl font-bold'>一般社団法人 道</h1>
          <nav className='space-x-6 text-sm'>
            <a href='#about' className='hover:text-sky-700'>法人概要</a>
            <a href='#offices' className='hover:text-sky-700'>事業所一覧</a>
            <a href='#contact' className='hover:text-sky-700'>お問い合わせ</a>
          </nav>
        </div>
      </header>
      <main className='max-w-6xl mx-auto px-4 py-10'>
        <section id='about' className='py-10'>
          <h2 className='text-2xl font-bold mb-4'>法人概要</h2>
          <p>三重県伊賀市鍛冶屋720番地</p>
          <p>電話: 080-6138-1652</p>
          <p>受付時間: 10:00〜17:00</p>
          <p>メール: michi.88880000@gmail.com</p>
        </section>
        <section id='offices' className='py-10'>
          <h2 className='text-2xl font-bold mb-4'>事業所一覧</h2>
          <ul className='space-y-2'>
            <li>みちソーシャルキャンプ 鍛冶屋（三重県伊賀市鍛冶屋720番地）</li>
            <li>みちソーシャルキャンプ 中川ハイツ（三重県伊賀市長田2643-1）</li>
            <li>みちソーシャルワークス 名張（三重県名張市桔梗が丘5-3-4）</li>
          </ul>
        </section>
        <section id='contact' className='py-10'>
          <h2 className='text-2xl font-bold mb-4'>お問い合わせ</h2>
          <p><Phone className='inline w-4 h-4'/> 080-6138-1652</p>
          <p><Mail className='inline w-4 h-4'/> michi.88880000@gmail.com</p>
          <p><Clock className='inline w-4 h-4'/> 受付 10:00〜17:00</p>
          <p><MapPin className='inline w-4 h-4'/> 三重県伊賀市鍛冶屋720番地</p>
        </section>
      </main>
      <footer className='text-center py-4 border-t border-slate-200 text-sm text-slate-500'>
        © {new Date().getFullYear()} 一般社団法人 道
      </footer>
    </div>
  );
}