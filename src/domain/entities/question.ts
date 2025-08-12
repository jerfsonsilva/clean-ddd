import { Entity } from "@core/entities/entity"
import type { UniqueEntityId } from "@core/entities/unique-entity-id"
import { Slug } from "./value-objects/slug"

interface QuestionProps {
    title: string
    content: string
    bestAnswerId?: UniqueEntityId
    authorId: UniqueEntityId
    slug: Slug
    createdAt: Date
    updatedAt?: Date
}

export class Question extends Entity<QuestionProps> {
    get title() {
        return this.props.title
    }
    get content() {
        return this.props.content
    }
    get bestAnswerId() {
        return this.props.bestAnswerId
    }
    get authorId() {
        return this.props.authorId
    }
    get slug() {
        return this.props.slug
    }
    get createdAt() {
        return this.props.createdAt
    }
    get updatedAt() {
        return this.props.updatedAt
    }
    private touch() {
        this.props.updatedAt = new Date()
    }
    set content(content: string) {
        this.props.content = content
        this.touch()
    }
    get excerpt() {
        return this.props.content.substring(0, 140).trimEnd().concat('...')
    }
    set title(title: string) {
        this.props.title = title
        this.props.slug = Slug.createFromText(title)
        this.touch()
    }

    static create(props: Omit<QuestionProps, 'createdAt' | 'slug'>, id?: UniqueEntityId) {
        const question = new Question({
            ...props,
            createdAt: new Date(),
            slug: Slug.createFromText(props.title)
        }, id);
        return question;
    }
}