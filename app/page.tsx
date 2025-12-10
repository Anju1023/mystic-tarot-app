import TarotReading from '@/components/TarotReading';

export default function Home() {
	return (
		<main className="flex flex-col items-center justify-center min-h-screen py-12">
			<div className="text-center mb-12">
				<h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600 mb-4 animate-[float_6s_ease-in-out_infinite]">
					Mystic Oracle
				</h1>
				<p className="text-gold-400/80 text-lg tracking-widest">
					あなたの運命を、カードに聞いてみて...
				</p>
			</div>

			<TarotReading />
		</main>
	);
}
