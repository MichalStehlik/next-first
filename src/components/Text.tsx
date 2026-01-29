type TextProps = {
    content: string;
};

export default function Text({content}: TextProps) {
    return (
        <div>
            <h1>Hello, World!</h1>
            <p>{content}</p>
        </div>
    );
}