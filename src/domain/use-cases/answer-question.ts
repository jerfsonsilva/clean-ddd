import { UniqueEntityId } from "../../core/entities/unique-entity-id"
import { Answer } from "../entities/answer"
import type { AnswerRepository } from "../repositories/answer-repository"

interface AnswerQuestionInput {
    questionId: string
    authorId: string
    content: string
}

export class AnswerQuestion {
    private readonly answerRepository: AnswerRepository

    constructor
        (
            answerRepository: AnswerRepository
        ) {
        this.answerRepository = answerRepository
    }

    async execute({ questionId, authorId, content }: AnswerQuestionInput) {
        const answer = Answer.create({
            content,
            authorId: new UniqueEntityId(authorId),
            questionId: new UniqueEntityId(questionId)
        })
        await this.answerRepository.create(answer)
        return answer
    }
}