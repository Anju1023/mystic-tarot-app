'use client';

import { motion } from 'framer-motion';
import { TarotCardData } from '@/lib/data';

interface TarotCardProps {
	card: TarotCardData;
	isFlipped: boolean;
	onClick: () => void;
}

export default function TarotCard({
	card,
	isFlipped,
	onClick,
}: TarotCardProps) {
	return (
		<div
			className="perspective-1000 w-48 h-72 cursor-pointer"
			onClick={onClick}
		>
			<motion.div
				className="w-full h-full relative preserve-3d"
				animate={{ rotateY: isFlipped ? 180 : 0 }}
				transition={{
					duration: 0.6,
					type: 'spring',
					stiffness: 260,
					damping: 20,
				}}
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
			>
				{/* カードの裏面（模様） */}
				<div className="absolute inset-0 backface-hidden rounded-xl border-2 border-gold-500/30 shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-gradient-to-br from-midnight-900 to-midnight-800 flex items-center justify-center">
					<div className="text-4xl">🔮</div>
				</div>

				{/* カードの表面（結果） */}
				<div
					className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border-2 border-gold-500/50 shadow-[0_0_30px_rgba(255,215,0,0.4)] flex flex-col items-center justify-center p-4 text-center text-midnight-950"
					style={{ background: card.colorGradient }}
				>
					<h3 className="text-xl font-bold mb-2 font-serif">{card.name}</h3>
					<p className="text-sm font-semibold opacity-80">{card.keyword}</p>
				</div>
			</motion.div>
		</div>
	);
}
