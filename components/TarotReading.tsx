'use client';

import { useState, useEffect } from 'react';
import { tarotDeck, TarotCardData } from '@/lib/data';
import TarotCard from './TarotCard';
import { motion, AnimatePresence } from 'framer-motion';

export default function TarotReading() {
	const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
	const [shuffledDeck, setShuffledDeck] = useState<TarotCardData[]>([]);

	// 画面が表示された後に一回だけシャッフルを実行する！
	useEffect(() => {
		const deck = [...tarotDeck].sort(() => Math.random() - 0.5).slice(0, 3);
		setShuffledDeck(deck);
	}, []);

	const handleCardClick = (id: number) => {
		if (selectedCardId === null) {
			setSelectedCardId(id);
		}
	};

	const selectedCard = tarotDeck.find((c) => c.id === selectedCardId);

	// シャッフルが終わるまでは何も表示しない（またはローディングを表示）
	if (shuffledDeck.length === 0) {
		return (
			<div className="h-96 w-full flex items-center justify-center text-gold-400">
				Loading...
			</div>
		);
	}

	return (
		<div className="flex flex-col items-center gap-12 w-full max-w-4xl mx-auto p-6">
			{/* カード一覧エリア */}
			<div className="flex flex-wrap justify-center gap-8">
				{shuffledDeck.map((card) => (
					<div
						key={card.id}
						className={
							selectedCardId && selectedCardId !== card.id
								? 'opacity-30 blur-sm transition-all'
								: ''
						}
					>
						<TarotCard
							card={card}
							isFlipped={selectedCardId === card.id}
							onClick={() => handleCardClick(card.id)}
						/>
					</div>
				))}
			</div>

			{/* 結果表示エリア（ガラスモーフィズム） */}
			<AnimatePresence>
				{selectedCard && (
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl text-center shadow-xl"
					>
						<h2 className="text-3xl text-gold-500 font-bold mb-4 font-serif">
							{selectedCard.name}
						</h2>
						<p className="text-xl text-white mb-4">
							「{selectedCard.keyword}」
						</p>
						<p className="text-gold-400 leading-relaxed">
							{selectedCard.description}
						</p>

						<button
							onClick={() => window.location.reload()}
							className="mt-8 px-6 py-2 bg-gold-500 text-midnight-950 font-bold rounded-full hover:bg-gold-400 transition-colors cursor-pointer"
						>
							もう一度占う ↺
						</button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
