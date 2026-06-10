import { Header } from '@/components/Header';

export default function TarotLoading() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-3xl px-5 pt-8">
        <div className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
          <div className="border-x border-dashed border-[#d90000]/70 px-4 py-1 sm:px-5">
            <div className="border border-[#d90000] px-4 py-7 sm:px-7">
              <div className="border border-[#d90000] px-4 py-10 text-center sm:px-6">
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Mantle Ark Omikuji</p>
                <h1 className="mt-4 font-serif text-4xl font-black leading-none text-[#d90000] sm:text-6xl">
                  Drawing...
                </h1>
                <p className="mt-4 text-sm font-bold tracking-[0.2em] text-[#9f0000]">AI OMIKUJI</p>
              </div>

              <div className="mt-7 space-y-4 text-[15px] leading-8 sm:text-base">
                <p>Reading public wallet signals and preparing your paper fortune.</p>
                <p>Please wait a moment. The oracle is checking wallet number, omens, and fortune lines.</p>
              </div>

              <div className="mt-7 space-y-3 border-t border-[#d90000]/25 pt-6 text-[15px] leading-8 sm:text-base">
                <p><span className="font-black">[Wish]</span> The answer is being prepared.</p>
                <p><span className="font-black">[Business]</span> SurfAI wallet signals are loading.</p>
                <p><span className="font-black">[Protection]</span> Safety omens are being checked.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
