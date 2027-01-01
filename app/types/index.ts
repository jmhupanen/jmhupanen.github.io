export interface Project {
    id: number;
    title: string;
    description: string;
    image?: string;
    imageClassName?: string;
    link?: string;
    github?: string;
    tags?: string[];
}
