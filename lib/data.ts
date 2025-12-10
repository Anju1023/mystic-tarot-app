export type TarotCardData = {
	id: number;
	name: string;
	keyword: string;
	description: string;
	colorGradient: string; // 画像代わりのCSSグラデーション
};

export const tarotDeck: TarotCardData[] = [
	{
		id: 1,
		name: 'The Fool',
		keyword: '始まり・自由',
		description: '新しい冒険の始まりだよ！恐れずに一歩踏み出して！',
		colorGradient:
			'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
	},
	{
		id: 2,
		name: 'The Magician',
		keyword: '創造・可能性',
		description: 'あんじゅちゃんなら何でも作り出せる！才能を発揮する時だよ。',
		colorGradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
	},
	{
		id: 3,
		name: 'The High Priestess',
		keyword: '直感・知恵',
		description: '自分の心の声に耳を傾けて。答えは自分の中にあるよ。',
		colorGradient: 'linear-gradient(to top, #30cfd0 0%, #330867 100%)',
	},
	{
		id: 4,
		name: 'The Star',
		keyword: '希望・ひらめき',
		description: '暗闇に光が差すよ。願いが叶う予感…！✨',
		colorGradient: 'linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%)',
	},
	{
		id: 5,
		name: 'The Sun',
		keyword: '成功・祝福',
		description: 'めっちゃハッピー！エネルギー全開で楽しんで！☀️',
		colorGradient: 'linear-gradient(120deg, #f093fb 0%, #f5576c 100%)',
	},
];
