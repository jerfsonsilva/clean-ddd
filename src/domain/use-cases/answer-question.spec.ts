import { expect, test } from 'vitest'
import { AnswerQuestion } from './answer-question'

test('AnswerQuestion Use Case', async () => {
    //it('should create an answer with the provided content', () => {
        const useCase = new AnswerQuestion({
            create: async (answer) => { /* mock implementation */ }
        });
        const input = {
            questionId: '123',
            authorId: '456',
            content: 'This is an answer to the question.'
        };
        const answer = await useCase.execute(input);
        expect(answer).toBeDefined();
        expect(answer.content).toBe(input.content);
    //});
});