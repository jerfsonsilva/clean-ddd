export class Slug {
    public value: string;

    constructor(value: string) {
        this.value = value
    }

    /**
     * Creates a Slug instance from a text string.  
     * The text is normalized to lowercase and special characters are removed.
     * @param text The text to create the slug from.
     * @return A Slug instance with the normalized value.
     */

    static createFromText(text: string): Slug {
        const slugValue = text.normalize('NFKD').toLowerCase().trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w-]+/g, '')
            .replace(/_/g, '-')
            .replace(/-$/g, '');

        return new Slug(slugValue);
    }


}