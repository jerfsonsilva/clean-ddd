export class UniqueEntityId {
    private readonly id: string;

    constructor(value?: string) {
        this.id = value ?? crypto.randomUUID();
    }

    toString(): string {
        return this.id;
    }

    toValue(): string {
        return this.id;
    }
}