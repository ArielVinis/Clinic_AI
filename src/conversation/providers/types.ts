export type WhatsappRequestInput = {
	messaging_product: 'whatsapp';
	to: string;
	type: 'template' | 'interactive' | 'text';
	text: {
		preview_url: false;
		body: string;
	}
}

export type WhatsappRequestOutput = {
	messages: {
		id: string;
	}[];
};

export type OpenaiRequestInput = {
	model: 'gpt-4o-mini';
	store: boolean;
	messages: {
		role: 'user' | 'system' | 'assistant';
		content: string;
	}[];
};

export type OpenaiRequestOutput = {
	id: string;
	choices: {
		message: {
			role: 'assistant';
			content: string;
		}
	}[];
};
